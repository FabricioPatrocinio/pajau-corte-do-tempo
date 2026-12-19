#!/usr/bin/env python3
"""Valida e monta frames desenhados em uma folha de sprites e prancha de revisão.

Uso:
  python3 ferramentas/animacao/monta_folha.py <pasta-frames-ou-gif> <pasta-saida> --fps 8

Cada PNG é um quadro completo, com o mesmo tamanho e fundo transparente.
O script não redesenha, interpola, redimensiona nem deforma os quadros.
"""
import argparse
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFont


def ordem_natural(caminho):
    return [int(p) if p.isdigit() else p.lower() for p in re.split(r"(\d+)", caminho.name)]


def carrega(origem, fps):
    if origem.is_file() and origem.suffix.lower() == ".gif":
        gif = Image.open(origem)
        arquivos, imagens, tempos = [], [], []
        for i in range(gif.n_frames):
            gif.seek(i)
            arquivos.append(Path(f"{origem.stem}-{i + 1:03}.png"))
            imagens.append(gif.convert("RGBA").copy())
            tempos.append(gif.info.get("duration", 125))
    elif origem.is_dir():
        arquivos = sorted(origem.glob("*.png"), key=ordem_natural)
        imagens = [Image.open(p).convert("RGBA") for p in arquivos]
        tempos = []
    else:
        raise ValueError("A entrada deve ser uma pasta de PNGs ou um arquivo GIF.")
    if len(arquivos) < 2:
        raise ValueError("Coloque ao menos dois quadros PNG ou use um GIF animado.")
    if fps:
        tempos = [1000 / fps] * len(imagens)
    elif not tempos:
        tempos = [125] * len(imagens)
    tamanhos = {im.size for im in imagens}
    if len(tamanhos) != 1:
        lista = ", ".join(f"{p.name}={im.width}x{im.height}" for p, im in zip(arquivos, imagens))
        raise ValueError("Todos os quadros devem ter o mesmo tamanho: " + lista)
    return arquivos, imagens, tempos


def analisa(arquivos, imagens):
    relatorio = []
    duplicados = []
    base = imagens[0].size[1]
    fundos = []
    visiveis = []
    for imagem in imagens:
        fundo = Image.new("RGBA", imagem.size, (81, 68, 59, 255))
        visiveis.append(Image.alpha_composite(fundo, imagem).convert("RGB"))
    for i, (arquivo, imagem) in enumerate(zip(arquivos, imagens)):
        caixa = imagem.getchannel("A").getbbox()
        if caixa is None:
            relatorio.append(f"ERRO {arquivo.name}: quadro vazio.")
            continue
        if caixa[3] >= base:
            relatorio.append(f"REVISAR {arquivo.name}: arte encosta na borda inferior; confira se o sapato ou pé foi cortado.")
        if i:
            dif = ImageChops.difference(visiveis[i], visiveis[i - 1])
            if dif.getbbox() is None:
                duplicados.append(arquivo.name)
            alterados = sum(sum(dif.getchannel(c).histogram()[1:]) for c in range(3))
            total = imagem.width * imagem.height * 3
            relatorio.append(f"{arquivo.name}: {alterados / total * 100:.2f}% dos canais visíveis mudam vs. anterior" + (" (idêntico)" if dif.getbbox() is None else ""))
        alpha = imagem.getchannel("A")
        transparentes = alpha.histogram()[0]
        fundos.append(100 * transparentes / (imagem.width * imagem.height))
    sem_fundo = [arquivo.name for arquivo, pct in zip(arquivos, fundos) if pct < 1]
    if sem_fundo:
        relatorio.append("REVISAR fundo, quase sem transparência: " + ", ".join(sem_fundo))
    if duplicados:
        relatorio.append("REVISAR quadros repetidos: " + ", ".join(duplicados))
    variacao = [im.getchannel("A").getbbox()[3] for im in imagens if im.getchannel("A").getbbox()]
    if variacao and max(variacao) - min(variacao) > 3:
        relatorio.append(f"REVISAR pés/altura: a borda inferior da silhueta varia {max(variacao) - min(variacao)} px entre quadros.")
    relatorio.insert(0, f"{len(imagens)} quadros · {imagens[0].width}x{imagens[0].height} px · {sum(fundos) / len(fundos):.1f}% transparente em média")
    return relatorio


def monta_contato(arquivos, imagens, destino):
    colunas, escala, legenda = 4, 2, 18
    largura, altura = imagens[0].size
    cel_w, cel_h = largura * escala, altura * escala + legenda
    linhas = (len(imagens) + colunas - 1) // colunas
    folha = Image.new("RGB", (colunas * cel_w, linhas * cel_h), (49, 43, 49))
    desenho = ImageDraw.Draw(folha)
    fonte = ImageFont.load_default()
    for i, (arquivo, imagem) in enumerate(zip(arquivos, imagens)):
        x, y = (i % colunas) * cel_w, (i // colunas) * cel_h
        preview = imagem.resize((cel_w, altura * escala), Image.Resampling.NEAREST)
        fundo = Image.new("RGBA", preview.size, (49, 43, 49, 255))
        folha.paste(Image.alpha_composite(fundo, preview).convert("RGB"), (x, y))
        desenho.text((x + 4, y + altura * escala + 2), arquivo.stem, font=fonte, fill=(238, 224, 207))
    folha.save(destino)


def monta_folha(arquivos, imagens, tempos, destino):
    largura, altura = imagens[0].size
    folha = Image.new("RGBA", (largura * len(imagens), altura), (0, 0, 0, 0))
    frames = []
    for i, (arquivo, imagem) in enumerate(zip(arquivos, imagens)):
        folha.alpha_composite(imagem, (i * largura, 0))
        frames.append({"filename": arquivo.name, "frame": {"x": i * largura, "y": 0, "w": largura, "h": altura}, "duration": round(tempos[i])})
    folha.save(destino)
    return frames


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("frames", type=Path, help="pasta com quadros PNG ou um GIF animado")
    p.add_argument("saida", type=Path, help="pasta para a folha, contato e relatório")
    p.add_argument("--fps", type=float, help="substitui o tempo do GIF; para pastas PNG, padrão: 8")
    p.add_argument("--uma-vez", action="store_true", help="marca a animação como não repetida")
    p.add_argument("--pivo-x", type=float, default=0.5, help="pivô horizontal normalizado")
    p.add_argument("--pivo-y", type=float, default=1.0, help="pivô vertical normalizado; 1 = linha do chão")
    args = p.parse_args()
    if not args.frames.exists():
        p.error(f"entrada não encontrada: {args.frames}")
    if args.fps is not None and args.fps <= 0:
        p.error("--fps precisa ser maior que zero")
    args.saida.mkdir(parents=True, exist_ok=True)
    try:
        arquivos, imagens, tempos = carrega(args.frames, args.fps)
    except (OSError, ValueError) as erro:
        print("ERRO:", erro, file=sys.stderr)
        return 1
    avisos = analisa(arquivos, imagens)
    folhas = monta_folha(arquivos, imagens, tempos, args.saida / "spritesheet.png")
    monta_contato(arquivos, imagens, args.saida / "contato.png")
    meta = {
        "image": "spritesheet.png",
        "frameWidth": imagens[0].width,
        "frameHeight": imagens[0].height,
        "fps": round(1000 / (sum(tempos) / len(tempos)), 3),
        "loop": not args.uma_vez,
        "pivot": {"x": args.pivo_x, "y": args.pivo_y},
        "frames": folhas,
    }
    (args.saida / "animacao.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (args.saida / "revisao.txt").write_text("\n".join(avisos) + "\n", encoding="utf-8")
    print("\n".join(avisos))
    print("Saídas:", args.saida / "contato.png", args.saida / "spritesheet.png", args.saida / "animacao.json", sep="\n  ")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
