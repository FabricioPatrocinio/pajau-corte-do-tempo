#!/usr/bin/env python3
"""Espada do Pajau: sai da prancha do usuário, endireitada, afinada e escurecida.

python3 ferramentas/gerar_espada.py   lê assets/personagens/pajau3/referencia.png; grava assets/gerados/espada.png e jogo/js/espada-dados.js
Textura deitada: 4 pontos por unidade no comprimento, 8 na largura. A fita vermelha sai: o pano dela é amarrado pelo jogo.
"""
import base64, io
from pathlib import Path
from PIL import Image
RAIZ = Path(__file__).resolve().parent.parent
P = Image.open(RAIZ/'assets/personagens/pajau3/referencia.png').convert('RGB').load()
U0, U1, VM, EU, EV = -26, 112, 6, 4, 8
# x: (costas, fio) medidos na prancha; a curva é desfeita coluna a coluna
BORDA = [(786, 611, 628), (900, 612, 631), (976, 613, 631), (1100, 613, 627), (1235, 610, 619), (1300, 606, 613), (1340, 603, 604)]
def mede(x):
    for a, b in zip(BORDA, BORDA[1:]):
        if x <= b[0]: k = (x-a[0])/(b[0]-a[0]); return a[1]+(b[1]-a[1])*k, a[2]+(b[2]-a[2])*k
    return BORDA[-1][1:]
def cor(x, y): return P[max(0, round(x)), round(y)]
def clareia(c, m=1.): return tuple(min(255, int(255*(v/255)**.66*m)) for v in c)
def ponto(u, v):
    if u >= 3:                                              # lâmina: reta, 2,3 de largura, ponta de 15 com o fio subindo até as costas
        larg = 2.5-.5*u/U1; r = max(0, (u-(U1-15))/15); fio = -larg/2+larg*(1-r**1.7); w = (v+larg/2)/larg
        if v < -larg/2 or v > fio: return None
        x = 790+(u-3)/(U1-3)*548; a, b = mede(x); w = w*larg/(fio+larg/2); c = clareia(cor(x, a+1+(b-a-2)*w))
        corpo = w < .62 and r < .9; m = .42 if corpo else .95; l = sum(c)/3
        return (int(l*m*.92), int(l*m*.9), min(255, int(l*m*1.12)+6))
    if 0 <= u < 1.7 and abs(v) <= 5: return clareia(cor(766+u/1.7*9, 616+v*5.4), 1.1)       # guarda
    if 1.7 <= u < 3 and abs(v) <= 1.5: return clareia(cor(777+(u-1.7)/1.3*9, 616+v*5), 1.05)     # colar
    if -25 <= u < 0 and abs(v) <= 1.55-(.5 if u < -24.4 else 0):
        x = 620+(u+25)/25*143
        if 650 < x < 676: x += 27                           # sem a fita
        return clareia(cor(x, 610+(x-625)*.035+v*4.6), 1.12)
    return None
w, h = (U1-U0)*EU, VM*2*EV; im = Image.new('RGBA', (w, h)); o = im.load()
for X in range(w):
    for Y in range(h):
        c = ponto(U0+(X+.5)/EU, -VM+(Y+.5)/EV)
        if c: o[X, Y] = c+(255,)
b = io.BytesIO(); im.save(b, 'PNG', optimize=True); (RAIZ/'assets/gerados/espada.png').write_bytes(b.getvalue())
(RAIZ/'jogo/js/espada-dados.js').write_text("// Gerado por ferramentas/gerar_espada.py. Não edite à mão.\n'use strict';\nconst ESP={u0:%d,vm:%d,eu:%d,ev:%d,w:%d,h:%d,src:'data:image/png;base64,%s'};\n" % (U0, VM, EU, EV, w, h, base64.b64encode(b.getvalue()).decode())); print(w, h, len(b.getvalue())//1024, 'KB')
