#!/usr/bin/env python3
"""Transforma o pack CC0 no lobo sombra e chama os desenhos próprios (Pajau e cangaceiro).

Uso: python3 ferramentas/gerar_sprites.py      (precisa de Pillow)
Saída: assets/gerados/*.png e jogo/js/sprites-dados.js (âncoras de cabeça e mão por quadro).
Nunca edite os arquivos gerados à mão: mude aqui e rode de novo.
"""
import json
import desenhar_pajau
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
LOBO = RAIZ / 'assets/inimigos/shadow-monster/Monster'
SAIDA = RAIZ / 'assets/gerados'
SAIDA.mkdir(exist_ok=True)

def h(s, a=255): return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), a)

def media(pts): return [round(sum(p[0] for p in pts)/len(pts)), round(sum(p[1] for p in pts)/len(pts))]

# Pajau e cangaceiro são desenhados do zero; do pack vem só o lobo
dados = {'pajau': desenhar_pajau.gera(SAIDA),
         'cangaceiro': desenhar_pajau.gera_cangaceiro(SAIDA)}

# ---------- Lobo sombra ----------
LW, LH, ESC = 120, 68, .58
LA = [('Run', 10), ('Attack', 13), ('Barking', 9)]
folha = Image.new('RGBA', (LW*13, LH*3)); olhos = {}
for linha, (anim, n) in enumerate(LA):
    olhos[anim] = []
    for i in range(n):
        src = Image.open(LOBO / anim / f'{anim}.{i:04}.png').convert('RGBA')
        # olho = pixel claro na região da cabeça
        cand = [(x, y) for y in range(40, 80) for x in range(140, 200) if src.getpixel((x, y))[3] > 200 and src.getpixel((x, y))[0] > 110]
        ox, oy = media(cand) if cand else (168, 59)
        a = src.getchannel('A').resize((round(200*ESC), round(112*ESC)), Image.LANCZOS)
        g = src.convert('L').resize(a.size, Image.BILINEAR)
        q = Image.new('RGBA', (LW, LH)); px = q.load(); dx, dy = (LW - a.width)//2, LH - a.height
        cheio = {(x+dx, y+dy) for y in range(a.height) for x in range(a.width) if a.getpixel((x, y)) > 105}
        esq, dirt = min(x for x, _ in cheio), max(x for x, _ in cheio)
        for x, y in cheio:
            longe = g.getpixel((x-dx, y-dy)) < 14
            topo, topo2 = (x, y-1) not in cheio, (x, y-2) not in cheio
            px[x, y] = h('060409') if longe else h('54478a') if topo and x % 3 else h('1c1430') if topo2 or topo else h('0c0814') if (x*7+y*3) % 13 else h('150e22')
        corpo0, corpo1 = esq+round((dirt-esq)*.36), esq+round((dirt-esq)*.72)
        for x in range(corpo0, corpo1):              # costelas e espinhos: bicho seco, com o osso furando o couro
            col = sorted(y for y in range(LH) if (x, y) in cheio)
            if not col: continue
            t = col[0]; n = len([y for y in col if y < t+22])
            if x % 5 == 0:
                for k in range(3, min(13, n-2)): px[min(LW-1, x-(k-6)**2//14), t+k] = h('8d84a8') if k < 7 else h('4d4468')
            if x % 6 == 2:
                for k in range(1, 5+(x*7) % 4):
                    if t-k >= 0: px[max(0, x-k//2), t-k] = h('b9b0cc') if k > 3 else h('2a2040')
        ex, ey = round(ox*ESC)+dx, round(oy*ESC)+dy
        for p in ((ex, ey), (ex-1, ey)): px[p] = h('f0d8ff')
        for k in range(5):                           # dentes na ponta do focinho
            xs = ex+4+k*3; ys = [y for y in range(ey, min(LH, ey+16)) if (xs, y) in cheio] if xs < LW else []
            if ys: px[xs, ys[-1]] = h('e6def4'); px[xs, min(LH-1, ys[-1]+1)] = h('b9b0cc')
        folha.paste(q, (i*LW, linha*LH))
        olhos[anim].append([ex - LW//2, ey - LH])
folha.save(SAIDA / 'lobo.png', optimize=True)
dados['lobo'] = olhos

with open(RAIZ / 'jogo/js/sprites-dados.js', 'w') as f:
    f.write('// GERADO por ferramentas/gerar_sprites.py — não editar à mão.\n// c = olho/cabeça e m = mão/punho, em pixels relativos ao pé, olhando para a direita.\n')
    f.write('const SPR=' + json.dumps(dados, separators=(',', ':')) + ';\n')
print('ok:', *(p.name for p in sorted(SAIDA.iterdir())))
