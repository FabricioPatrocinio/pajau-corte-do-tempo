#!/usr/bin/env python3
"""Esboço de enquadramento para a ultimate, usando o retrato aprovado sem redesenhá-lo."""
from pathlib import Path
from math import hypot

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

RAIZ = Path(__file__).resolve().parents[2]
REF = RAIZ / "assets/personagens/pajau3/referencia.png"
FUNDO = RAIZ / "docs/conceitos/ultimate-corte-fino.png"
SAIDA = Path(__file__).with_name("ultimate-rosto.png")
SEQUENCIA = Path(__file__).with_name("ultimate-sequencia.png")
LINHA_BASE = Path(__file__).with_name("corte-raio-base.png")
TAM = (1280, 720)

GLIFOS = {
    "S": "011100010001110", "I": "111010010010111", "L": "100100100100111",
    "E": "111100110100111", "N": "110101101101101", "C": "011100100100011",
    "O": "010101101101010", ".": "000000000000010",
}


def texto_pixel(im, texto, centro, y, escala=6):
    d = ImageDraw.Draw(im)
    largura = (len(texto) * 4 - 1) * escala
    x0 = round(centro - largura / 2)
    x = x0
    for c in texto:
        base = "E" if c == "Ê" else c
        glifo = GLIFOS[base]
        for i, pixel in enumerate(glifo):
            if pixel == "1":
                px, py = x + (i % 3) * escala, y + (i // 3) * escala
                d.rectangle((px, py, px + escala - 1, py + escala - 1), fill=(8, 7, 12))
                d.rectangle((px - 1, py - 1, px + escala - 2, py + escala - 2), fill=(236, 231, 244))
        if c == "Ê":
            ax, ay = x, y - escala * 2
            d.rectangle((ax, ay, ax + 2 * escala - 1, ay + escala - 1), fill=(8, 7, 12))
            d.rectangle((ax - 1, ay - 1, ax + 2 * escala - 2, ay + escala - 2), fill=(236, 231, 244))
        x += 4 * escala


def gerar_linha_corte(tamanho, inicio, fim):
    """Gera uma camada alfa reaproveitável: corte limpo com poucos raios controlados."""
    w, h = tamanho
    escala = 2
    pequeno = (w // escala, h // escala)
    p0 = (inicio[0] / escala, inicio[1] / escala)
    p1 = (fim[0] / escala, fim[1] / escala)
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    comprimento = hypot(dx, dy) or 1
    normal = (-dy / comprimento, dx / comprimento)
    tangente = (dx / comprimento, dy / comprimento)
    curva = [0, 1, -2, 1, 0, 2, -1, 1, -2, 1, 0]
    caminho = []
    for i, desvio in enumerate(curva):
        t = i / (len(curva) - 1)
        caminho.append((round(p0[0] + dx * t + normal[0] * desvio),
                        round(p0[1] + dy * t + normal[1] * desvio)))
    base = Image.new("RGBA", pequeno, (0, 0, 0, 0))
    # A névoa larga fica desfocada; os três contornos nítidos mantêm o corte legível.
    aura = Image.new("RGBA", pequeno, (0, 0, 0, 0))
    ImageDraw.Draw(aura).line(caminho, fill=(123, 74, 255, 125), width=15, joint="curve")
    base = Image.alpha_composite(base, aura.filter(ImageFilter.GaussianBlur(5)))
    d = ImageDraw.Draw(base)
    d.line(caminho, fill=(15, 8, 34, 245), width=10, joint="curve")
    d.line(caminho, fill=(131, 87, 255, 245), width=7, joint="curve")
    d.line(caminho, fill=(225, 211, 255, 255), width=3, joint="curve")
    d.line(caminho, fill=(255, 255, 255, 255), width=1, joint="curve")

    # Quatro ramificações assimétricas, em pontos diferentes e com pontas finas.
    def ponto(t, lado=0):
        return (round(p0[0] + dx * t + normal[0] * lado),
                round(p0[1] + dy * t + normal[1] * lado))

    for t, lado in [(0.19, -1), (0.38, 1), (0.64, -1), (0.82, 1)]:
        raiz = ponto(t)
        meio = ponto(t + .022, lado * 7)
        cotovelo = ponto(t + .044, lado * 7)
        ponta = ponto(t + .078, lado * 17)
        pts = [raiz, meio, cotovelo, ponta]
        d.line(pts, fill=(145, 106, 255, 225), width=3, joint="curve")
        d.line(pts[1:3], fill=(242, 232, 255, 230), width=1)

    # Pequeno pico de energia no centro do corte, sem flare circular genérico.
    cx, cy = ponto(.5)
    d.polygon([(cx - 3, cy), (cx - 1, cy - 4), (cx + 1, cy - 1),
               (cx + 5, cy - 2), (cx + 2, cy + 1), (cx + 3, cy + 4),
               (cx, cy + 2), (cx - 3, cy + 4)], fill=(245, 236, 255, 235))
    efeito = base.resize((w, h), Image.Resampling.NEAREST)
    return efeito


def principal():
    base = Image.open(FUNDO).convert("RGB").resize(TAM, Image.Resampling.LANCZOS)
    base = ImageOps.grayscale(base)
    base = ImageOps.colorize(base, black="#08070c", white="#494454").convert("RGB")
    base = ImageEnhance.Brightness(base).enhance(.56)

    ref = Image.open(REF).convert("RGB")
    retrato = ref.crop((1100, 55, 1410, 460)).resize((550, 720), Image.Resampling.LANCZOS)
    retrato = ImageEnhance.Brightness(retrato).enhance(.78)
    retrato = ImageEnhance.Contrast(retrato).enhance(1.12)
    base.paste(retrato, (0, 0))

    faixa = Image.new("RGBA", TAM, (0, 0, 0, 0))
    px = faixa.load()
    for y in range(570, TAM[1]):
        a = round(205 * (y - 570) / (TAM[1] - 570))
        for x in range(TAM[0]):
            px[x, y] = (4, 4, 8, a)
    base = Image.alpha_composite(base.convert("RGBA"), faixa)
    d = ImageDraw.Draw(base)
    d.line((90, 596, 1190, 596), fill=(191, 184, 211, 95), width=1)
    texto_pixel(base, "SILÊNCIO.", TAM[0] / 2, 636)
    base.convert("RGB").save(SAIDA)
    gerar_sequencia(ref)
    print(SAIDA)


def gerar_sequencia(ref):
    """Close em cima/esquerda e gameplay embaixo/direita, separados pelo corte."""
    w, h = TAM
    fundo = Image.open(FUNDO).convert("RGB").resize(TAM, Image.Resampling.LANCZOS)
    fundo = ImageOps.grayscale(fundo)
    fundo = ImageOps.colorize(fundo, black="#08070c", white="#51465b").convert("RGB")
    fundo = ImageEnhance.Brightness(fundo).enhance(.62)
    placa = fundo.convert("RGBA")

    # O retrato ocupa o lado superior da diagonal; a cena continua visível abaixo.
    rosto = ref.crop((1100, 55, 1410, 460)).resize((920, 1200), Image.Resampling.LANCZOS)
    rosto = ImageEnhance.Brightness(rosto).enhance(.80)
    rosto = ImageEnhance.Contrast(rosto).enhance(1.12)
    camada_rosto = Image.new("RGBA", TAM, (5, 4, 9, 255))
    camada_rosto.paste(rosto, (-45, -170))
    mascara = Image.new("L", TAM, 0)
    ImageDraw.Draw(mascara).polygon([(0, 0), (920, 0), (200, 720), (0, 720)], fill=255)
    placa.paste(camada_rosto, (0, 0), mascara)

    # Corte removível: o mesmo overlay pode ser reposicionado e reaproveitado.
    raio = gerar_linha_corte(TAM, (200, 720), (920, 0))
    raio.save(LINHA_BASE)
    placa = Image.alpha_composite(placa, raio)

    d = ImageDraw.Draw(placa)
    # A legenda fica discreta sobre a parte de jogo, no rodapé.
    d.rectangle((790, 637, 1190, 688), fill=(4, 4, 8, 180))
    texto_pixel(placa, "SILÊNCIO.", 990, 652, escala=4)
    SEQUENCIA.parent.mkdir(parents=True, exist_ok=True)
    placa.save(SEQUENCIA)


if __name__ == "__main__":
    principal()
