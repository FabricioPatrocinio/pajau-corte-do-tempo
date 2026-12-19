#!/usr/bin/env python3
"""Prepara uma pose limpa da prancha e a comparação do teste OpenBone.

Uso: python3 ferramentas/esbocos/pajau-rig-openbone/prepara_prototipo.py
"""
import json
import subprocess
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parents[3]
PASTA = Path(__file__).resolve().parent
ATIVOS = PASTA / "assets"
FUNDO = (81, 68, 59, 255)


def limpa_recorte():
    import sys

    sys.path.insert(0, str(RAIZ / "ferramentas"))
    import gerar_pajau3 as g

    recorte, _ = g.EM_PE
    alpha = recorte.getchannel("A")
    recorte = recorte.crop(alpha.getbbox())
    alpha = recorte.getchannel("A")
    largura, altura = recorte.size
    dados = alpha.load()
    visto = bytearray(largura * altura)
    grupos = []
    for y in range(altura):
        for x in range(largura):
            inicio = y * largura + x
            if not dados[x, y] or visto[inicio]:
                continue
            grupo = [inicio]
            visto[inicio] = 1
            for atual in grupo:
                px, py = atual % largura, atual // largura
                for nx, ny in ((px + 1, py), (px - 1, py), (px, py + 1), (px, py - 1)):
                    if 0 <= nx < largura and 0 <= ny < altura:
                        i = ny * largura + nx
                        if dados[nx, ny] and not visto[i]:
                            visto[i] = 1
                            grupo.append(i)
            grupos.append(grupo)
    principal = max(grupos, key=len)
    mascara = Image.new("L", recorte.size)
    px = mascara.load()
    for i in principal:
        px[i % largura, i // largura] = 255
    alpha = ImageChops.multiply(alpha, mascara)
    recorte.putalpha(alpha)
    recorte.save(ATIVOS / "pajau-em-pe.png")


def retangulos_idle():
    codigo = (
        "const fs=require('fs');const s=fs.readFileSync('jogo/js/pajau2-dados.js','utf8');"
        "const p=new Function(s+';return PJ2')();"
        "console.log(JSON.stringify(p.a.Idle.q.map(f=>f.r)))"
    )
    saida = subprocess.check_output(["node", "-e", codigo], cwd=RAIZ, text=True)
    return json.loads(saida)


def fonte():
    for caminho in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf",
    ):
        if Path(caminho).exists():
            return ImageFont.truetype(caminho, 12)
    return ImageFont.load_default()


def monta_comparacao():
    atlas = Image.open(RAIZ / "assets/gerados/pajau2.png").convert("RGBA")
    x, y, w, h, *_ = retangulos_idle()[0]
    atual = atlas.crop((x, y, x + w, y + h)).resize((118, 224), Image.Resampling.NEAREST)

    anim = Image.open(PASTA / "parado-cansado.gif")
    anim.seek(min(7, anim.n_frames - 1))
    teste = anim.convert("RGBA")
    fundo = Image.new("RGBA", teste.size, FUNDO)
    diferenca = ImageChops.difference(teste, fundo).convert("RGB").convert("L")
    mascara = diferenca.point(lambda v: 255 if v > 12 else 0)
    caixa = mascara.getbbox()
    teste = teste.crop(caixa).resize((118, 224), Image.Resampling.NEAREST)

    rotulos = ("PRANCHA", "JOGO ATUAL", "TESTE OPENBONE")
    painel_w, painel_h = 190, 270
    folha = Image.new("RGBA", (painel_w * 3, painel_h), FUNDO)
    draw = ImageDraw.Draw(folha)
    f = fonte()
    for i, imagem in enumerate((Image.open(ATIVOS / "pajau-em-pe.png").convert("RGBA"), atual, teste)):
        ox = painel_w * i
        draw.text((ox + painel_w // 2, 16), rotulos[i], font=f, fill=(239, 225, 205, 255), anchor="mm")
        draw.line((ox + 18, 256, ox + painel_w - 18, 256), fill=(153, 127, 107, 255), width=1)
        folha.alpha_composite(imagem, (ox + (painel_w - imagem.width) // 2, 32))
    folha.convert("RGB").save(PASTA / "comparacao.png")


if __name__ == "__main__":
    limpa_recorte()
    monta_comparacao()
    print("Pose limpa e comparação salvas em", PASTA)
