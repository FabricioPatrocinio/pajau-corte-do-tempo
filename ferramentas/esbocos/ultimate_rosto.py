#!/usr/bin/env python3
"""Esboço de enquadramento para a ultimate, usando o retrato aprovado sem redesenhá-lo."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageOps

RAIZ = Path(__file__).resolve().parents[2]
REF = RAIZ / "assets/personagens/pajau3/referencia.png"
FUNDO = RAIZ / "docs/conceitos/ultimate-corte-fino.png"
SAIDA = Path(__file__).with_name("ultimate-rosto.png")
SEQUENCIA = Path(__file__).with_name("ultimate-sequencia.png")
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
    gerar_sequencia(ref)
    print(SAIDA)


def gerar_sequencia(ref):
    """Dois quadros: concentração no rosto e o golpe atravessado por raios."""
    w, h = 640, 720
    placa = Image.new("RGB", (w * 2, h), (5, 4, 9))

    rosto = ref.crop((1100, 55, 1410, 460)).resize((w, h), Image.Resampling.LANCZOS)
    rosto = ImageEnhance.Brightness(rosto).enhance(.72)
    rosto = ImageEnhance.Contrast(rosto).enhance(1.15)
    placa.paste(rosto, (0, 0))
    escuro = Image.new("RGBA", (w, h), (5, 4, 10, 95))
    placa.paste(Image.alpha_composite(placa.crop((0, 0, w, h)).convert("RGBA"), escuro).convert("RGB"), (0, 0))

    fundo = Image.open(FUNDO).convert("RGB").resize((w, h), Image.Resampling.LANCZOS)
    fundo = ImageOps.grayscale(fundo)
    fundo = ImageOps.colorize(fundo, black="#08070c", white="#51465b").convert("RGB")
    fundo = ImageEnhance.Brightness(fundo).enhance(.52)
    placa.paste(fundo, (w, 0))

    # O clarão acompanha o corte diagonal do conceito, com ramificações curtas.
    raios = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(raios)
    linha = [(0, 425), (110, 401), (180, 388), (255, 352), (340, 322), (430, 280), (520, 247), (639, 210)]
    for delta, cor, largura in [(7, (102, 67, 255, 60), 25), (0, (238, 223, 255, 245), 5), (-4, (255, 248, 255, 255), 2)]:
        d.line([(x, y + delta) for x, y in linha], fill=cor, width=largura, joint="curve")
    for x, y in [(160, 390), (285, 340), (410, 289), (520, 250)]:
        d.line((x, y, x + 22, y - 42, x + 10, y - 46, x + 39, y - 95), fill=(210, 198, 255, 225), width=3)
        d.line((x + 4, y + 3, x - 23, y + 28, x - 14, y + 31, x - 42, y + 62), fill=(146, 111, 255, 190), width=2)
    placa.paste(Image.alpha_composite(placa.crop((w, 0, w * 2, h)).convert("RGBA"), raios).convert("RGB"), (w, 0))

    # Moldura central deixa claro que são dois tempos da mesma ultimate.
    d = ImageDraw.Draw(placa)
    d.rectangle((w - 2, 0, w + 1, h), fill=(215, 203, 240))
    d.line((38, 596, w - 38, 596), fill=(220, 211, 238), width=1)
    texto_pixel(placa, "SILÊNCIO.", w / 2, 636, escala=4)
    SEQUENCIA.parent.mkdir(parents=True, exist_ok=True)
    placa.save(SEQUENCIA)


if __name__ == "__main__":
    principal()
