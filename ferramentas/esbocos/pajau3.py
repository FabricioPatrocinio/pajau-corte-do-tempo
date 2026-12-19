#!/usr/bin/env python3
"""Esboço parado do Pajau novo (issue 13): ombros caídos, cabelo curto preto e branco. Não faz parte do jogo.

python3 ferramentas/esbocos/pajau3.py <pasta>   gera a.png e b.png (100x72, pés em y=69, olhando para a direita)
Cada peça vira uma máscara; a luz sai da distância até a borda, como um relevo. É isso que dá volume ao pano.
"""
import math, sys
from pathlib import Path
from PIL import Image
CW, CH, CX, PE = 100, 72, 50, 69
h = lambda s: (int(s[:2], 16), int(s[2:4], 16), int(s[4:6], 16), 255)
PANO = [h(c) for c in ('07070b', '0e0f16', '191b26', '2a2e3e', '474e66', '7d88a6')]
LONGE = [h(c) for c in ('050508', '08090e', '0e1018', '161924', '222738', '343b52')]
PELE = [h(c) for c in ('2b2430', '4d434f', '756972', '9d9096', 'c4b8b8', 'ddd4d2')]
COURO = [h(c) for c in ('050507', '0a0a0e', '14151c', '242733', '4b5268', '98a3bd')]
CAMISA = [h(c) for c in ('2f2f3b', '4b4c5a', '6f7080', '9496a4', 'b7b9c4', 'd6d8e0')]
FERRO = [h(c) for c in ('07080d', '10131e', '1c2133', '343c58', '66718f', 'a9b5d0')]
TERRA = [h('2a1d1c'), h('43302a'), h('5e4638')]
TRAPO = [h('3a0710'), h('74101d'), h('a8182c'), h('d43045')]
p = {}
def px(x, y, c): p[(round(x), round(y))] = c
def dentro(pts, x, y):
    r = False
    for (a, b), (c, d) in zip(pts, pts[1:]+pts[:1]):
        if (b > y) != (d > y) and x < a+(y-b)*(c-a)/(d-b): r = not r
    return r
def borda(pts, x, y):
    m = (99, 0, 0)
    for (a, b), (c, d) in zip(pts, pts[1:]+pts[:1]):
        L = (c-a)**2+(d-b)**2 or .01; t = max(0, min(1, ((x-a)*(c-a)+(y-b)*(d-b))/L)); X, Y = x-a-(c-a)*t, y-b-(d-b)*t; D = math.hypot(X, Y)
        if D < m[0]: m = (D, X, Y)
    return m
def peca(pts, tons, dobras=(), raio=2.6, base=0.):
    """dobras: (x0, y0, x1, y1, força): vinco do pano; positivo acende de um lado e apaga do outro."""
    xs, ys = [a for a, _ in pts], [b for _, b in pts]
    for y in range(math.floor(min(ys)), math.ceil(max(ys))+1):
        for x in range(math.floor(min(xs)), math.ceil(max(xs))+1):
            if not dentro(pts, x+.01, y+.01): continue
            D, X, Y = borda(pts, x, y); k = max(0, 1-D/raio); n = D or 1
            v = 1.55+base+k*(-X/n*1.1+Y/n*1.35)
            for a, b, c, d, f in dobras:
                L = math.hypot(c-a, d-b); ux, uy = (c-a)/L, (d-b)/L; t = (x-a)*ux+(y-b)*uy; q = (x-a)*-uy+(y-b)*ux
                if -.5 <= t <= L+.5 and abs(q) < 1.7: v += f*(1 if q < 0 else -1)*(1-abs(q)/1.9)*(.5+.5*math.sin(math.pi*min(1, max(0, t/L))))
            px(x, y, tons[max(0, min(5, round(v)))])
def traco(a, b, c, f=1):
    n = max(abs(b[0]-a[0]), abs(b[1]-a[1])); n = int(n)+1
    for i in range(n+1): px(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n, c)
CAB = {'0': h('06070b'), '1': h('10121a'), '2': h('222635'), '3': h('434b64'), '4': h('76819d'),
       'a': h('6f7890'), 'b': h('a9b2c6'), 'c': h('dde2ec'), 'd': h('fbfcff'),
       'q': PELE[0], 'Q': PELE[1], 'p': PELE[2], 's': PELE[3], 'S': PELE[4], 'T': PELE[5], '@': h('9fe4ff'), '*': h('4a8fb4')}
CABECAS = {
 # A: preto, curto e falhado; a mecha da frente perdeu a cor e cai sobre a testa
 'a': ['....3..3...',
       '..323234b..',
       '.2121223cb.',
       '.11101122dc',
       '.2101qq1Qcd',
       '.010qqQq@Qc',
       '..00QQpspS.',
       '...0qQQpsT.',
       '...qqqQps..',
       '....qqqQ...',
       '....qq.....'],
 # B: branco por cima, curto e caído para a frente; lados e nuca raspados, pretos
 'b': ['....b..c...',
       '..acbcdbc..',
       '.abbcbccdc.',
       '.1aab1acbcd',
       '.2121qq1Qbc',
       '.010qqQq@Qb',
       '..00QQpspS.',
       '...0qQQpsT.',
       '...qqqQps..',
       '....qqqQ...',
       '....qq.....'],
}
def figura(op):
    p.clear()
    s0, an = (3, -24), 2.6; c, s = math.cos(an), math.sin(an)                 # bainha baixa, quase arrastando
    for i in range(0, 46):
        x, y = s0[0]+c*i, s0[1]+s*i-math.sin(i/45*math.pi)*2
        px(x, y+1, FERRO[0]); px(x, y, FERRO[2]); px(x, y-1, FERRO[5] if i > 43 or i in (9, 10) else FERRO[4] if i % 13 > 2 else FERRO[3])
    # braço de longe: ombro largo à frente do peito, a mão segura a boca da bainha
    peca([(3.6, -41), (6.8, -40.4), (8.6, -37.6), (8, -33), (6.6, -29.4), (4, -30), (3, -35)], LONGE, raio=2.2, base=.35); peca([(4.4, -31), (7, -30.4), (5.4, -24.4), (3, -25)], LONGE, raio=1.8, base=.2)
    # pernas finas, joelhos cedendo
    peca([(-.6, -25), (3, -24.6), (7.2, -14), (6, -3.4), (3.2, -3.4), (3.6, -13), (.4, -19)], LONGE, [(2, -20, 6, -15, .8), (3.6, -8, 6, -5.4, .7)])
    peca([(3, -4), (6, -4), (7.4, -2), (10.4, -1), (10.6, .6), (2.8, .6)], LONGE, base=.5); px(9, -1, LONGE[5])
    peca([(-4.4, -25), (1.4, -25), (2.2, -18), (1, -12.2), (-3.6, -3), (-7.4, -3), (-3.8, -12), (-4.8, -19)], PANO, [(-3.6, -21, 1, -16, 1.3), (-3.4, -13.4, 0, -12, 1.2), (-6, -8, -2.6, -5.6, 1.2)], raio=2.1, base=.1)
    for x, y, t in ((6, -14, 3), (6, -13, 3), (5, -13, 2), (5, -12, 1)): px(x, y, PELE[t])                 # joelho rasgado
    peca([(-7.2, -4), (-3.6, -4), (-2, -2), (1.4, -1), (1.8, .6), (-7.6, .6)], COURO, base=.4); px(-1, -2, COURO[5]); px(0, -1, COURO[4])
    for x, n in ((-8, 2), (-6, 1), (-4, 2)):
        for k in range(n): px(x, -4+k, PANO[3])
    # paletó: ombros largos e caídos, costas fortes que afinam até a cintura, barra comida em tiras
    peca([(-5.4, -35), (-4.4, -38.6), (-1.2, -42), (3, -43), (6.6, -40), (7, -36), (5, -31), (2.6, -27), (2.8, -22), (1.8, -17.6), (.7, -21), (-.7, -15.4), (-2, -20.2), (-3.8, -13.8), (-4.8, -19), (-6.8, -15.6), (-5.8, -21), (-4, -26), (-5, -30.6)], PANO,
         [(-3, -35, 3, -29, 1.2), (-3.6, -27.6, 2, -26.6, 1.1), (-4.8, -23, -1.4, -18, 1), (.6, -25, 1.8, -20, .9), (2, -37, 5.6, -34.6, .9)], raio=2.8, base=.1)
    for x, y, t in ((4, -41, 4), (5, -40, 4), (4, -40, 3), (3, -41, 2), (4, -39, 3), (5, -39, 4), (3, -39, 2), (3, -38, 4), (4, -38, 4), (4, -37, 3), (3, -37, 3), (3, -36, 3), (3, -35, 2), (2, -35, 2)): px(x, y, CAMISA[t])
    px(4, -39, PELE[4]); px(4, -38, PELE[3]); px(3, -37, PELE[2]); px(3, -38, PELE[4]); traco((1, -42), (2, -34), PANO[4]); px(2, -33, PANO[5])
    for x, y, t in ((-4, -36, 1), (-3, -37, 0), (-3, -28, 1), (-2, -23, 2), (-4, -20, 1), (0, -20, 1), (-4, -18, 2)): px(x, y, TERRA[t])
    peca([(.4, -43), (2, -46), (5.2, -46), (5.4, -43), (3.4, -41)], PELE, base=-.9)                           # pescoço
    traco((-1.6, -42), (1.4, -42), PANO[4])                                                                  # gola
    X0, Y0 = 0, -53
    for j, l in enumerate(CABECAS[op]):
        for i, k in enumerate(l):
            if k != '.': px(X0+i, Y0+j, CAB[k])
    # ombro de perto: redondo e pesado, caindo do pescoço; braço comprido e seco, a mão passa do meio da coxa
    braco = [(-5.8, -34.6), (-5.2, -37.4), (-3.2, -39.2), (-.8, -38.2), (.5, -35.4), (.3, -32), (-.9, -28), (-1.2, -26.6), (-4.4, -26.6), (-4.9, -30)]
    ante = [(-4.5, -27.6), (-1.1, -27.6), (-.4, -23), (-.9, -18.4), (-3, -18.4), (-3.9, -23)]
    for pts in (braco, ante):                                                # sombra do braço no corpo: é ela que separa os dois
        for y in range(-40, -17):
            for x in range(-8, 4):
                if dentro(pts, x-.9, y-.2) and (x, y) in p: p[(x, y)] = PANO[0]
    peca(braco, PANO, [(-4.6, -31.4, .2, -33, 1)], raio=3, base=.55)
    peca(ante, PANO, [(-3.8, -24.6, -.6, -23.4, 1)], raio=1.8, base=.35)
    px(-3, -18, PANO[1]); px(-2, -18, CAMISA[3]); px(-1, -18, CAMISA[4]); px(-3, -17, PANO[2])              # punho rasgado
    for x, y, t in ((-2, -17, 2), (-1, -17, 4), (-2, -16, 2), (-1, -16, 4), (0, -16, 3), (-2, -15, 1), (-1, -15, 3), (0, -15, 4), (-1, -14, 2), (0, -14, 3), (-1, -13, 1), (0, -13, 2)): px(x, y, PELE[t])
    for i in range(1, 12): px(s0[0]-c*i, s0[1]-s*i, h('6a5866') if i % 2 else h('1c151f')); px(s0[0]-c*i, s0[1]-s*i+1, h('0d0a10'))
    for d in (-2, -1, 0, 1, 2): px(s0[0]-s*d, s0[1]+c*d, h('8d8a94') if abs(d) < 2 else h('55525e'))
    for x, y, t in ((3, -25, 3), (4, -25, 3), (3, -24, 2), (2, -24, 1)): px(x, y, PELE[t])
    # fio de lua: a borda virada para cima e para a frente acende
    for (x, y), cr in list(p.items()):
        for T in (PANO, LONGE):
            if cr in T[:4] and (x+1, y) not in p and (x, y-1) in p: p[(x, y)] = T[4 if T is PANO else 3]
            if cr in T[:4] and (x, y-1) not in p: p[(x, y)] = T[5 if T is PANO and y < -30 else 4]
    for i in range(15):                                                     # o pano dela, preso na bainha
        x, y = -7-i*.6+math.sin(i*.75)*1., -18.5+i*1.02
        for k in range(3 if i < 10 else 2): px(x+k, y, TRAPO[[1, 2, 3][k] if i not in (6, 7, 8) else [0, 0, 1][k]])
    im = Image.new('RGBA', (CW, CH)); q = im.load()
    for (x, y), cr in p.items():
        if 0 <= x+CX < CW and 0 <= y+PE < CH: q[x+CX, y+PE] = cr
    return im
if __name__ == '__main__':
    S = Path(sys.argv[1]); S.mkdir(parents=True, exist_ok=True); fs = [figura(o) for o in 'ab']
    for o, f in zip('ab', fs): f.save(S/f'{o}.png')
    z = Image.new('RGBA', (200, 72), (62, 60, 88, 255))
    for i, f in enumerate(fs): z.alpha_composite(f, (i*100, 0))
    z.resize((1400, 504), 0).save(S/'z.png')
