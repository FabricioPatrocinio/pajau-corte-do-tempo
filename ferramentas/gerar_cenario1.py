#!/usr/bin/env python3
"""Cenário do capítulo 1: pack CC0 do cemitério, com a paleta fria do jogo e o dobro de pontos.
Lê assets/terceiros/gothicvania-cemiterio; grava jogo/js/cenario1-dados.js. Uso: python3 ferramentas/gerar_cenario1.py"""
import base64, io, json
from pathlib import Path
from PIL import Image
RAIZ = Path(__file__).resolve().parent.parent; D = RAIZ/'assets/terceiros/gothicvania-cemiterio'
OSSO = [(0, (7, 5, 12)), (40, (24, 18, 32)), (80, (62, 48, 70)), (120, (112, 96, 116)), (175, (190, 174, 184)), (255, (236, 226, 226))]      # pedra, osso e madeira
MATO = [(0, (6, 8, 13)), (50, (20, 30, 36)), (95, (46, 66, 66)), (140, (92, 116, 104)), (200, (158, 176, 150)), (255, (206, 214, 188))]
LONGE = [(0, (14, 11, 28)), (20, (19, 15, 36)), (45, (44, 36, 70)), (80, (82, 68, 112)), (140, (140, 118, 164)), (255, (210, 190, 220))]
def rampa(R, l):
    for (a, p), (b, q) in zip(R, R[1:]):
        if l <= b: t = (l-a)/(b-a); return tuple(round(p[i]+(q[i]-p[i])*t) for i in range(3))
    return R[-1][1]
def pinta(im, longe=False):
    im = im.convert('RGBA'); p = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = p[x, y]
            if a < 128: p[x, y] = (0, 0, 0, 0); continue
            l = .34*r+.5*g+.16*b; l = min(255, l*1.35); p[x, y] = rampa(LONGE if longe else MATO if g > r*1.05 and g >= b else OSSO, l)+(255,)
    return im
def dobra(im):
    """Scale2x: o dobro de pontos sem virar bloco"""
    w, h = im.size; s = im.load(); o = Image.new('RGBA', (w*2, h*2)); d = o.load(); P = lambda x, y: s[min(w-1, max(0, x)), min(h-1, max(0, y))]
    for y in range(h):
        for x in range(w):
            p, A, B, C, E = s[x, y], P(x, y-1), P(x+1, y), P(x-1, y), P(x, y+1); d[x*2, y*2] = A if C == A and C != E and A != B else p; d[x*2+1, y*2] = B if A == B and A != C and B != E else p; d[x*2, y*2+1] = C if E == C and E != B and C != A else p; d[x*2+1, y*2+1] = E if B == E and B != A and E != C else p
    return o
t = Image.open(D/'tileset.png').convert('RGBA')
P = {'montes': pinta(Image.open(D/'mountains.png'), True), 'colinas': pinta(Image.open(D/'graveyard.png'), True), 'chao': pinta(t.crop((64, 48, 128, 96))), 'coluna': pinta(t.crop((224, 48, 256, 144)))}
for n, f in (('arv1', 'tree-1'), ('arv2', 'tree-2'), ('arv3', 'tree-3'), ('vulto', 'statue'), ('moita', 'bush-large'), ('tufo', 'bush-small'), ('lapa', 'stone-1'), ('cruz', 'stone-2'), ('lapb', 'stone-3'), ('lapc', 'stone-4')): i = pinta(Image.open(D/(f+'.png'))); P[n] = i.crop(i.getbbox())
x = y = h = 0; pos = {}; W = 1400
for n, i in sorted(P.items(), key=lambda k: -k[1].height):
    i = P[n] = dobra(i)
    if x+i.width > W: x = 0; y += h; h = 0
    pos[n] = [x, y, i.width, i.height]; x += i.width; h = max(h, i.height)
A = Image.new('RGBA', (W, y+h))
for n, (a, b, _, _) in pos.items(): A.paste(P[n], (a, b))
b = io.BytesIO(); A.quantize(160, method=Image.Quantize.FASTOCTREE, dither=0).save(b, 'PNG', optimize=True)
(RAIZ/'jogo/js/cenario1-dados.js').write_text("// Gerado por ferramentas/gerar_cenario1.py. Arte: Gothicvania Cemetery, de Luis Zuno (CC0).\n'use strict';\nconst CN1={p:%s,src:'data:image/png;base64,%s'};\n" % (json.dumps(pos, separators=(',', ':')), base64.b64encode(b.getvalue()).decode()))
A.save('/tmp/claude-1000/s/072168978693/scratchpad/m.png') if False else None; print(A.size, len(b.getvalue())//1024, 'KB', pos['chao'])
