#!/usr/bin/env python3
"""Transforma os packs CC0 nos sprites do jogo (Pajau, cangaceiro sombra e lobo sombra).

Uso: python3 ferramentas/gerar_sprites.py      (precisa de Pillow)
Saída: assets/gerados/*.png e jogo/js/sprites-dados.js (âncoras de cabeça e mão por quadro).
Nunca edite os arquivos gerados à mão: mude aqui e rode de novo.
"""
import json
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
HERO = RAIZ / 'assets/personagens/martial-hero'
LOBO = RAIZ / 'assets/inimigos/shadow-monster/Monster'
SAIDA = RAIZ / 'assets/gerados'
SAIDA.mkdir(exist_ok=True)

def h(s, a=255): return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), a)

# ---------- Martial Hero ----------
CEL, X0, Y0, CW, CH = 200, 50, 52, 100, 72      # recorte útil de cada célula; pé em y=122
ANIMS = [('Idle', 8), ('Run', 8), ('Jump', 2), ('Fall', 2), ('Attack1', 6), ('Attack2', 6), ('Take Hit', 4), ('Death', 6)]
LAMINA = {h('ffffff'), h('dadada'), h('c1c1c1')}
CHAPEU = {h('452432'), h('3c1e2b'), h('341a25'), h('4f2a3a')}
PUNHO = {h('331685'), h('432792')}
OLHO = h('ff0000')

PAL_PAJAU = {
    # terno preto de enterro; o lado da lua puxa para o azul para destacar do fundo
    'beacb3': '6a7090', '97828a': '3f4459', '97828b': '3f4459', '8a767e': '3f4459',
    '331a19': '14151f', '4d2d2c': '232533',
    '5c3747': '474c64', '4f2a3a': '323648', '452432': '282b3a', '3c1e2b': '1f212d', '341a25': '14151f',
    'ce2038': 'e0283f', '8a0b41': '8f1433',                                           # cachecol
    '9e7688': 'e2b48e', '7c5969': 'b98468', '745663': '9a6a56', '9a7686': 'd9a883',   # pele
    '442b61': '1b2746', '5f4181': '6d83b0',                                           # bainha
    '331685': 'd8b468', '432792': 'a97f3c', 'ff0000': '8fe0ff', 'ffffff': 'f4f7ff', 'dadada': 'cfd8ea', 'c1c1c1': '9fb0cf'}
# antes da espada não há faixa vermelha: ela vem com a espada
PAL_TERNO = {**PAL_PAJAU, 'ce2038': '474c64', '8a0b41': '282b3a'}
PAL_SOMBRA = {
    'beacb3': '2a2140', '97828a': '1c162d', '97828b': '1c162d', '8a767e': '1c162d',
    '331a19': '0b0913', '4d2d2c': '15101f',
    '5c3747': '231b36', '4f2a3a': '191327', '452432': '130f1e', '3c1e2b': '0e0b17', '341a25': '0b0912',
    'ce2038': '5c2a6e', '8a0b41': '3a1b4c',
    '9e7688': '2a2140', '7c5969': '1c162d', '745663': '15101f', '9a7686': '2a2140',
    '442b61': '0e0b17', '5f4181': '3b3158',
    '331685': '6b5a9c', '432792': '4b3d72', 'ff0000': 'e2b8ff', 'ffffff': 'b9a4e8', 'dadada': '8f7cc0', 'c1c1c1': '6b5a9c'}

# Cabeças desenhadas pixel a pixel, olhando para a direita. '@' marca o olho (âncora).
CABECA_PAJAU = [
    '...wwwww...',
    '..wwhhhhw..',
    '.whhwhhhhw.',
    '.hhwhhwhhh.',
    'hhhhhwhsss.',
    'hhhhhlss@s.',
    'hlhhhlssss.',
    '.llhhlsso..',
    '..llhlss...',
]
CABECA_CANGACO = [   # chapéu de couro em meia-lua com a estrela
    '.....bbbbbb.....',
    '..bbbbccccbbbb..',
    '.bbcccceecccbbb.',
    'bbccccceeccccccb',
    'b..bbbbbbbbbb..b',
    '....kkkkkkk.....',
    '....kkkkk@k.....',
    '....kkkkkkk.....',
    '.....kkkkk......',
]
COR = {'h': h('b9c8e4'), 'w': h('f3f6ff'), 'l': h('7f93bd'), 's': h('e2b48e'), '@': h('8fe0ff'), 'o': h('a8705a'),
       'b': h('4b3d72'), 'c': h('1c162d'), 'e': h('a88be0'), 'k': h('0b0912')}

def olho_de(img):
    pts = [(x, y) for y in range(CH) for x in range(CW) if img.getpixel((x, y)) == OLHO]
    return (max(p[0] for p in pts), min(p[1] for p in pts)) if pts else None

def componente_chapeu(img, olho):
    """Maior mancha com as cores do chapéu que começa no topo do sprite."""
    px = img.load(); limite = olho[1] + 4 if olho else CH   # abaixo disso já é ombro
    for y in range(CH):
        for x in range(CW):
            if px[x, y] in CHAPEU:
                pilha, visto = [(x, y)], set()
                while pilha:
                    p = pilha.pop()
                    if p in visto or not (0 <= p[0] < CW and 0 <= p[1] < min(CH, limite)) or px[p] not in CHAPEU: continue
                    visto.add(p); pilha += [(p[0]+dx, p[1]+dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1)]
                if len(visto) > 60: return visto
    return set()

def carrega(nome, n):
    folha = Image.open(HERO / f'{nome}.png').convert('RGBA')
    return [folha.crop((i*CEL+X0, Y0, i*CEL+X0+CW, Y0+CH)) for i in range(n)]

def limpa_golpe(anim, i, q, quadros):
    """Tira o borrão branco embutido e reconstrói o corpo que ele cobria."""
    if not anim.startswith('Attack'): return q
    q = q.copy(); px = q.load()
    branco = [(x, y) for y in range(CH) for x in range(CW) if px[x, y] in LAMINA]
    base = None
    if anim == 'Attack2' and i >= 4: base = quadros[3]
    for x, y in branco:
        px[x, y] = (0, 0, 0, 0)
        if base and 30 < x < 82 and y > 36:
            c = base.getpixel((x, y - 1 if y > 50 else y - 3))
            if c[3] and c not in LAMINA and c not in (h('ce2038'), h('8a0b41')): px[x, y] = c
    return q

def media(pts): return [round(sum(p[0] for p in pts)/len(pts)), round(sum(p[1] for p in pts)/len(pts))]

def monta(nome, pal, cabeca, contorno, apaga=(), camisa=False):
    pal = {h(a): h(b) for a, b in pal.items()}
    ax = next((r.index('@'), j) for j, r in enumerate(cabeca) if '@' in r)
    folha = Image.new('RGBA', (CW*8, CH*len(ANIMS))); dados = {}
    for linha, (anim, n) in enumerate(ANIMS):
        quadros = carrega(anim, n); dados[anim] = []
        for i, q in enumerate(quadros):
            olho = olho_de(q); chapeu = componente_chapeu(q, olho)
            if not olho and chapeu:
                cx, cy = media(list(chapeu)); olho = (cx + 2, cy + 5)
            q = limpa_golpe(anim, i, q, quadros); px = q.load()
            punho = [(x, y) for y in range(CH) for x in range(CW) if px[x, y] in PUNHO]
            for p in chapeu: px[p] = (0, 0, 0, 0)
            for y in range(CH):
                for x in range(CW):
                    if px[x, y] in apaga: px[x, y] = (0, 0, 0, 0)
            for y in range(CH):
                for x in range(CW):
                    if px[x, y][3]: px[x, y] = pal.get(px[x, y], px[x, y])
            if olho:
                ox, oy = olho[0] - ax[0], olho[1] - ax[1] + 1
                for j, r in enumerate(cabeca):
                    for k, c in enumerate(r):
                        if c != '.' and 0 <= ox+k < CW and 0 <= oy+j < CH: px[ox+k, oy+j] = COR[c]
            if camisa and olho and anim != 'Death':
                # peito da camisa e gravata, só por cima do tecido do terno
                tecido = {h(v) for v in ('6a7090', '3f4459', '474c64', '323648', '282b3a', 'e0283f', '8f1433')}
                dx = -5 if anim.startswith('Attack') and (i >= 4 or anim == 'Attack2') else -1 if anim == 'Run' else -2
                for j, larg in enumerate((5, 5, 4, 3, 3, 2, 1)):
                    for k in range(larg):
                        v = (olho[0]+dx-larg//2+k, olho[1]+6+j)
                        if 0 <= v[0] < CW and 0 <= v[1] < CH and px[v] in tecido:
                            px[v] = h('a01f33') if k == larg//2 and j > 0 else h('e9edf7')
            # contorno escuro de 1 px: separa a silhueta do fundo sem depender de brilho
            cheio = {(x, y) for y in range(CH) for x in range(CW) if px[x, y][3]}
            for x, y in cheio:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    v = (x+dx, y+dy)
                    if v not in cheio and 0 <= v[0] < CW and 0 <= v[1] < CH: px[v] = contorno
            folha.paste(q, (i*CW, linha*CH))
            # âncoras relativas ao pé (centro da célula, linha do chão)
            rel = lambda p: [p[0] - CW//2, p[1] - (122 - Y0)]
            dados[anim].append({'c': rel(olho) if olho else [0, -44], 'm': rel(media(punho)) if punho else [4, -22]})
    folha.save(SAIDA / f'{nome}.png', optimize=True)
    return dados

dados = {'pajau': monta('pajau', PAL_PAJAU, CABECA_PAJAU, h('0a0c1c'), camisa=True),
         'cangaceiro': monta('cangaceiro', PAL_SOMBRA, CABECA_CANGACO, h('4a3a72'))}

# antes de achar a espada: mesmo corpo, sem bainha nem punho (usa as âncoras do 'pajau')
monta('pajau-sem', PAL_TERNO, CABECA_PAJAU, h('0a0c1c'), {h('442b61'), h('5f4181'), *PUNHO}, camisa=True)

# ---------- Lobo sombra ----------
LW, LH, ESC = 112, 64, .52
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
        for x, y in cheio:
            longe = g.getpixel((x-dx, y-dy)) < 14
            topo, topo2 = (x, y-1) not in cheio, (x, y-2) not in cheio
            px[x, y] = h('0a0812') if longe else h('8672c4') if topo else h('3a2f5c') if topo2 else h('15101f') if (x*7+y*3) % 11 else h('221a33')
        ex, ey = round(ox*ESC)+dx, round(oy*ESC)+dy
        for p in ((ex, ey), (ex-1, ey)): px[p] = h('f0d8ff')
        folha.paste(q, (i*LW, linha*LH))
        olhos[anim].append([ex - LW//2, ey - LH])
folha.save(SAIDA / 'lobo.png', optimize=True)
dados['lobo'] = olhos

with open(RAIZ / 'jogo/js/sprites-dados.js', 'w') as f:
    f.write('// GERADO por ferramentas/gerar_sprites.py — não editar à mão.\n// c = olho/cabeça e m = mão/punho, em pixels relativos ao pé, olhando para a direita.\n')
    f.write('const SPR=' + json.dumps(dados, separators=(',', ':')) + ';\n')
print('ok:', *(p.name for p in sorted(SAIDA.iterdir())))
