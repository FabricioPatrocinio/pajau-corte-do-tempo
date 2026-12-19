#!/usr/bin/env python3
"""Retrato do Pajau para o close do R: recorte da prancha, sem redesenhar. Grava jogo/js/rosto-dados.js"""
import base64, io
from pathlib import Path
from PIL import Image, ImageEnhance
RAIZ = Path(__file__).resolve().parent.parent
im = Image.open(RAIZ/'assets/personagens/pajau3/referencia.png').convert('RGB').crop((1066, 55, 1410, 460))
im = ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(.92)).enhance(1.12).quantize(128, dither=0)
b = io.BytesIO(); im.save(b, 'PNG', optimize=True)
(RAIZ/'jogo/js/rosto-dados.js').write_text("// Gerado por ferramentas/gerar_rosto.py. Não edite à mão.\n'use strict';\nconst RST={w:%d,h:%d,olho:[204,134],src:'data:image/png;base64,%s'};\n" % (*im.size, base64.b64encode(b.getvalue()).decode())); print(im.size, len(b.getvalue())//1024, 'KB')
