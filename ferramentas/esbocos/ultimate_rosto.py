#!/usr/bin/env python3
"""Esboço de enquadramento para a ultimate, usando o retrato aprovado sem redesenhá-lo."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageOps

RAIZ = Path(__file__).resolve().parents[2]
REF = RAIZ / "assets/personagens/pajau3/referencia.png"
FUNDO = RAIZ / "docs/conceitos/ultimate-corte-fino.png"
SAIDA = Path(__file__).with_name("ultimate-rosto.png")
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
    print(SAIDA)


if __name__ == "__main__":
    principal()
