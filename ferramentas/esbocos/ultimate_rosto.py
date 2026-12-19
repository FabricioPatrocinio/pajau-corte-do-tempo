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

    # Linha de 45 graus no centro, com um raio branco e ramificações violeta.
    raios = Image.new("RGBA", TAM, (0, 0, 0, 0))
    d = ImageDraw.Draw(raios)
    linha = [(200, 720), (276, 630), (330, 600), (388, 522), (451, 475), (520, 390),
             (585, 358), (650, 276), (714, 238), (790, 135), (850, 95), (920, 0)]
    for cor, largura in [((102, 67, 255, 75), 34), ((196, 166, 255, 245), 9), ((255, 250, 255, 255), 3)]:
        d.line(linha, fill=cor, width=largura, joint="curve")
    for x, y in [(330, 600), (451, 475), (585, 358), (714, 238), (850, 95)]:
        d.line((x, y, x + 36, y - 15, x + 20, y - 43, x + 62, y - 87), fill=(221, 207, 255, 235), width=4)
        d.line((x - 4, y + 4, x - 40, y + 20, x - 22, y + 48, x - 70, y + 78), fill=(144, 104, 255, 210), width=3)
    placa = Image.alpha_composite(placa, raios)

    d = ImageDraw.Draw(placa)
    d.line((200, 720, 920, 0), fill=(255, 248, 255, 255), width=2)
    # A legenda fica discreta sobre a parte de jogo, no rodapé.
    d.rectangle((790, 637, 1190, 688), fill=(4, 4, 8, 180))
    texto_pixel(placa, "SILÊNCIO.", 990, 652, escala=4)
    SEQUENCIA.parent.mkdir(parents=True, exist_ok=True)
    placa.save(SEQUENCIA)


if __name__ == "__main__":
    principal()
