#!/usr/bin/env python3
"""Desenha o Pajau do zero: esqueleto com cinemática inversa, pintado pixel a pixel (arte própria do projeto).

É chamado por gerar_sprites.py. Para criar uma animação: adicione poses em ANIMS e a linha em LINHAS (jogo/js/efeitos.js).
Coordenadas: (0,0) é o chão entre os pés, x para a frente (direita), y negativo para cima. Altura: ~52 px.
Nos quadros com 'braco': False o braço da espada é desenhado pelo jogo, seguindo a lâmina.
"""
import math
from PIL import Image

CW, CH, PE = 100, 72, 70
def h(s): return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), 255)
# tons: sombra, base, meia-luz, fio de lua
PALETO = [h(c) for c in ('12131d', '20222f', '343848', '727a9c')]
PALETO_F = [h(c) for c in ('0e0f17', '171922', '222532', '3a3f55')]
CALCA = [h(c) for c in ('101119', '1b1d28', '2b2e3d', '596080')]
CALCA_F = [h(c) for c in ('0c0d13', '13141c', '1c1e29', '2d3040')]
SAPATO = [h(c) for c in ('07070b', '0e0f15', '1c1d27', '8d93ad')]
PELE, PELE_S = h('e6bd9b'), h('a9745c')
CAMISA, CAMISA_S = h('eef1fa'), h('a9b1cc')
GRAVATA, GRAVATA_S = h('b3202f'), h('6c1020')
FAIXA, FAIXA_S = h('e0283f'), h('8f1433')
CABECA = [
    '.w.wwwww....',
    '..whhwhhww..',
    'wwhhwhhhhww.',
    '.hhwhhwhhhhw',
    'whhhhwhhhhhw',
    '.lhhhhhhlshw',
    'llhhhlhk@ksh',
    '.llhhlsssss.',
    '..llhlssso..',
    '..l.lssss...',
    '.....sss....',
]
COR = {'h': h('b9c8e4'), 'w': h('f6f8ff'), 'l': h('7f93bd'), 's': PELE, 'o': h('8d5548'), 'k': h('c79a7c'), '@': h('7fe0ff')}
CONTORNO = h('06070f')

def ik(a, b, l1, l2, lado):
    dx, dy = b[0]-a[0], b[1]-a[1]; d = max(.01, min(math.hypot(dx, dy), l1+l2-.05)); ang = math.atan2(dy, dx)
    c = max(-1, min(1, (l1*l1+d*d-l2*l2)/(2*l1*d))); m = ang + lado*math.acos(c)
    return (a[0]+math.cos(m)*l1, a[1]+math.sin(m)*l1), (a[0]+math.cos(ang)*d, a[1]+math.sin(ang)*d)

class Tela:
    def __init__(s): s.p = {}
    def px(s, x, y, c): s.p[(round(x), round(y))] = c
    def membro(s, a, b, ra, rb, tons):
        """Cápsula afinada; a luz vem de cima e da frente."""
        dx, dy = b[0]-a[0], b[1]-a[1]; L2 = dx*dx+dy*dy or .01; R = max(ra, rb)+1
        nx, ny = -dy/math.sqrt(L2), dx/math.sqrt(L2)
        if nx*.8 - ny*.6 < 0: nx, ny = -nx, -ny
        for y in range(math.floor(min(a[1], b[1])-R), math.ceil(max(a[1], b[1])+R)+1):
            for x in range(math.floor(min(a[0], b[0])-R), math.ceil(max(a[0], b[0])+R)+1):
                t = max(0, min(1, ((x-a[0])*dx+(y-a[1])*dy)/L2)); r = ra+(rb-ra)*t
                ox, oy = x-a[0]-dx*t, y-a[1]-dy*t
                if math.hypot(ox, oy) > r: continue
                k = (ox*nx+oy*ny)/max(r, .5); s.px(x, y, tons[3] if k > .62 else tons[2] if k > .05 else tons[1] if k > -.55 else tons[0])
    def poligono(s, pts, cor):
        ys = [p[1] for p in pts]
        for y in range(math.floor(min(ys)), math.ceil(max(ys))+1):
            xs = []
            for (x0, y0), (x1, y1) in zip(pts, pts[1:]+pts[:1]):
                if (y0 <= y) != (y1 <= y): xs.append(x0+(y-y0)*(x1-x0)/(y1-y0))
            xs.sort()
            for a, b in zip(xs[::2], xs[1::2]):
                for x in range(math.ceil(a-.5), math.floor(b+.5)+1): s.px(x, y, cor(x, y, (x-a)/max(1, b-a)))

def desenha(P, espada=True):
    T = Tela(); hip = P['hip']; ln = P.get('inc', .05); cab = P.get('cab', 0)
    ux, uy = math.sin(ln), -math.cos(ln); fx, fy = math.cos(ln), math.sin(ln)      # eixo do tronco e frente do peito
    q = lambda alt, fr: (hip[0]+ux*alt+fx*fr, hip[1]+uy*alt+fy*fr)
    ombro_l, ombro_p = q(16.5, 3.2), q(16.5, -2.6)
    # braço de trás
    m2 = P.get('mao2', (hip[0]-3, hip[1]+2)); cot, mao = ik(ombro_l, m2, 9.5, 9.5, 1)
    T.membro(ombro_l, cot, 2.3, 2.0, PALETO_F); T.membro(cot, mao, 2.0, 1.6, PALETO_F); T.px(*mao, CAMISA_S); T.membro(mao, (mao[0]+.8, mao[1]+1.4), 1.3, 1.2, [PELE_S]*4)
    # abas do paletó, atrás
    for k, (da, tons) in enumerate(((.16, PALETO_F), (-.12, PALETO))):
        a = P.get('aba', 1.75)+da; b = q(3, -2.5); w = P.get('onda', 0)
        for i in range(15):
            t = i/14; ang = a+math.sin(t*3+w+k)*.22; L = t*15; cx, cy = b[0]+math.cos(ang)*L, b[1]+math.sin(ang)*L; lar = 3.2+t*1.6
            for j in range(-5, 6):
                if abs(j) <= lar and not (t > .86 and (j+k) % 3 == 0): T.px(cx-math.sin(ang)*j*.9, cy+math.cos(ang)*j*.9, tons[2] if j < -lar+1.4 else tons[1] if j < 1 else tons[0])
    # pernas: [pé de trás, pé da frente]
    for pe, des, tons in ((P['pes'][1 if P.get('troca') else 0], 1.6, CALCA_F), (P['pes'][0 if P.get('troca') else 1], -1.0, CALCA)):
        quadril = (hip[0]+des, hip[1]); torn = (pe[0]-1, pe[1]-3.2); jo, torn = ik(quadril, torn, 11.8, 11.8, -1)
        T.membro(quadril, jo, 3.5, 2.8, tons); T.membro(jo, torn, 2.8, 2.1, tons)
        g = pe[2] if len(pe) > 2 else 0; bico = (torn[0]+5.2*math.cos(g), torn[1]+2+5.2*math.sin(g)); T.membro((torn[0]-.6, torn[1]+1.7), bico, 1.7, 1.2, SAPATO)
    # bainha: sai do quadril para trás
    if espada and P.get('bainha', True):
        s0 = q(1.5, 3.5); an = P.get('an_b', 2.72); c, s = math.cos(an), math.sin(an)
        for i in range(-1, 37):
            cv = math.sin(max(0, i)/36*math.pi)*-1.6; x, y = s0[0]+c*i, s0[1]+s*i+cv
            T.px(x, y+1, h('0c1226')); T.px(x, y, h('1d2a50')); T.px(x, y-1, h('6f8cc8') if i % 12 else h('d8b468'))
        for d in (-1, 0, 1): T.px(s0[0]+c*36, s0[1]+s*36+d, h('d8b468'))
        for i in range(7): T.px(s0[0]+c*9+math.sin(i*.8+P.get('onda', 0))*1.2, s0[1]+s*9+1+i, FAIXA if i % 3 else FAIXA_S)     # fita vermelha
        if P.get('cabo', True):
            for i in range(1, 11): T.px(s0[0]-c*i, s0[1]-s*i, h('d8b468') if i in (1, 10) else h('2a1a2e') if i % 2 else h('8f1433')); T.px(s0[0]-c*i, s0[1]-s*i-1, h('e0283f') if i % 2 else h('4a2438'))
            for d in (-3, -2, -1, 0, 1, 2): T.px(s0[0]-c*1.2-s*d, s0[1]-s*1.2+c*d, h('f0cf7c'))
    # tronco: ombros largos, cintura marcada, saia curta do paletó
    def tecido(x, y, t): return PALETO[3] if t > .9 else PALETO[2] if t > .52 else PALETO[1] if t > .16 else PALETO[0]
    T.poligono([q(18.6, -3.6), q(18.8, 3.2), q(16.5, 5.6), q(9, 4.8), q(5, 3.9), q(-3.4, 5.4), q(-4, -4.8), q(5, -3.7), q(11, -4.7), q(16.5, -5.4)], tecido)
    # camisa, lapela e gravata (que voa com o movimento)
    for i in range(10):
        a = 18-i; l = 3.0-i*.3
        for j in range(6):
            o = 5.2-j*.8
            if 5.2-o <= l: T.px(*q(a, o-.7), CAMISA if j < 3 else CAMISA_S)
        T.px(*q(a, 4.5-l-.9), PALETO[3] if i % 3 else PALETO[2])
    vg = P.get('gravata', 0)
    for i in range(11):
        x, y = q(16.8-i, 3.5+i*.05); k = max(0, i-4); T.px(x-vg*k*.9, y-abs(vg)*k*.5, GRAVATA if i % 4 else GRAVATA_S)
        if i > 6: T.px(x-vg*k*.9-1, y-abs(vg)*k*.5, GRAVATA_S)
    T.px(*q(6.5, 3.6), h('c9b27a')); T.px(*q(3.8, 3.4), h('c9b27a'))
    # cabeça
    cx, cy = q(19.5, .6); cx += cab*1.5; T.membro(q(17.5, .4), (cx, cy-1), 1.9, 1.8, [PELE_S]*4)
    olho = (round(cx)+3, round(cy)-5+round(abs(cab)*1.2)); oy = olho[1]-6; ox = olho[0]-8
    for j, r in enumerate(CABECA):
        for i, c in enumerate(r):
            if c != '.': T.px(ox+i, oy+j, COR[c])
    if espada:      # a faixa vermelha que veio com a espada, enrolada no pescoço
        for i in range(-3, 5): T.px(cx+i*.9+.5, cy+1.2+abs(i-1)*-.15, FAIXA if i > -2 else FAIXA_S); T.px(cx+i*.9, cy+2.2, FAIXA_S if i % 3 == 0 else FAIXA)
        vb = P.get('aba', 1.75)
        for i in range(17):
            a = vb+.55+math.sin(i*.45+P.get('onda', 0))*.35; bx, by = cx-3.5+math.cos(a)*i*.95, cy+2+math.sin(a)*i*.85
            for d in range(3 if i < 13 else 2): T.px(bx, by+d, FAIXA_S if d == 2 or i % 7 == 6 else FAIXA)
    # braço da espada
    m1 = P.get('mao', (hip[0]+5, hip[1]+1))
    if P.get('braco', True):
        cot, mao = ik(ombro_p, m1, 9.5, 9.5, P.get('cot', 1)); T.membro(ombro_p, cot, 2.8, 2.3, PALETO); T.membro(cot, mao, 2.3, 1.8, PALETO)
        d = math.atan2(mao[1]-cot[1], mao[0]-cot[0]); T.membro((mao[0]+math.cos(d)*.4, mao[1]+math.sin(d)*.4), (mao[0]+math.cos(d)*.8, mao[1]+math.sin(d)*.8), 1.6, 1.6, [CAMISA_S, CAMISA, CAMISA, CAMISA])
        T.membro((mao[0]+math.cos(d)*2, mao[1]+math.sin(d)*2), (mao[0]+math.cos(d)*2.8, mao[1]+math.sin(d)*2.8), 1.5, 1.3, [PELE_S, PELE, PELE, PELE]); m1 = mao
    img = Image.new('RGBA', (CW, CH)); p = img.load()
    for (x, y) in T.p:
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            X, Y = x+dx+CW//2, y+dy+PE-1
            if 0 <= X < CW and 0 <= Y < CH: p[X, Y] = CONTORNO
    for (x, y), c in T.p.items():
        X, Y = x+CW//2, y+PE-1
        if 0 <= X < CW and 0 <= Y < CH: p[X, Y] = c
    r = lambda v: [round(v[0]), round(v[1])]
    return img, {'c': r(olho), 'm': r(m1), 'o': r(ombro_p)}

S = math.sin; TAU = math.tau
def parado(i):
    b = S(i/8*TAU)*.6
    return dict(hip=(0, -25+b*.5), inc=.05, pes=[(-6, 0), (7, 0)], mao=(5, -27+b), mao2=(-5, -23+b), onda=i/8*TAU, aba=1.8+b*.06)
def corrida(i):
    f = i/8*TAU; a = lambda p: (math.cos(p)*12, -max(0, -S(p))*9, -.5*max(0, -S(p)))
    return dict(hip=(0, -24.5-abs(S(f))*1.6), inc=.42, cab=.2, pes=[a(f+math.pi), a(f)], mao=(6, -25), mao2=(8*S(f)+3, -30+3*S(f)), onda=f*2, aba=2.75+S(f*2)*.12, an_b=3.0, gravata=.9)
BOTE = dict(hip=(1, -19.5), inc=.34, pes=[(-15, 0), (13, 0)], aba=2.7, gravata=.8, braco=False, cabo=False, an_b=2.95, mao2=(-9, -27))
ANIMS = [
    ('Idle', [parado(i) for i in range(8)]),
    ('Run', [corrida(i) for i in range(8)]),
    ('Jump', [dict(hip=(0, -27), inc=.12, pes=[(-7, -6, .6), (5, -11, .2)], mao=(6, -27), mao2=(-9, -32), aba=1.5+.1*i, onda=i*2, gravata=.2) for i in range(2)]),
    ('Fall', [dict(hip=(0, -27), inc=.06, pes=[(-8, -8, .5), (6, -3, .1)], mao=(9, -34), mao2=(-11, -36), aba=3.5+.15*i, onda=i*2, gravata=-.9, an_b=3.3) for i in range(2)]),
    ('Attack1', [dict(hip=(-1, -22+i*.4), inc=.3, cab=.1, pes=[(-10, 0), (10, 0)], mao=(7, -24), mao2=(-1, -21), aba=1.9, onda=i) for i in range(3)]
        + [dict(hip=(0, -21), inc=.26, pes=[(-11, 0), (11, 0)], mao=(13, -27), mao2=(-3, -21), aba=2.1, cabo=False)]
        + [dict(BOTE, onda=1, mao=(17, -33)), dict(BOTE, hip=(0, -21), onda=2.4, aba=2.3, mao=(16, -30))]),
    ('Attack2', [dict(hip=(-2, -24), inc=-.1, pes=[(-11, 0), (9, 0)], mao=(-11, -50+i), mao2=(7, -33), cot=-1, aba=1.9, onda=i, cabo=False) for i in range(4)]
        + [dict(BOTE, inc=.5, onda=3, mao=(18, -24)), dict(BOTE, inc=.44, hip=(0, -20), aba=2.3, onda=4, mao=(17, -22))]),
    ('Take Hit', [dict(hip=(-2-i*.5, -24), inc=-.3+i*.05, cab=-.4, pes=[(-10, 0), (7, 0)], mao=(9, -36), mao2=(5, -38), aba=1.1, onda=i, gravata=-.8) for i in range(4)]),
    ('Death', [dict(hip=(-2, -23), inc=-.2, cab=-.4, pes=[(-8, 0), (8, 0)], mao=(5, -33), mao2=(6, -30)),
               dict(hip=(-2, -15), inc=.25, cab=.4, pes=[(-13, 0), (7, 0)], mao=(5, -24), mao2=(7, -17)),
               dict(hip=(-3, -12), inc=.6, cab=.5, pes=[(-18, 0), (4, 0)], mao=(13, -6), mao2=(10, -3), aba=2.0),
               dict(hip=(-5, -9), inc=1.05, cab=.5, pes=[(-24, 0), (-8, 0)], mao=(16, -2), mao2=(13, -2), aba=2.4, an_b=3.0),
               dict(hip=(-6, -5), inc=1.42, pes=[(-27, -1), (-24, 0)], mao=(20, -2), mao2=(14, -2), aba=2.9, an_b=3.1),
               dict(hip=(-6, -4.5), inc=1.48, pes=[(-27, -1), (-25, 0)], mao=(21, -2), mao2=(15, -2), aba=3.0, an_b=3.12)]),
    # de joelhos, mão na cabeça: a dor de não lembrar
    ('Ajoelha', [dict(hip=(-2, -14+S(i*1.57)*.6), inc=.34+S(i*1.57)*.04, cab=.6, pes=[(-14, 0), (7, 0)], mao=(9, -35), cot=1, mao2=(7, -14), aba=1.7, onda=i) for i in range(4)]),
]

def gera(saida):
    dados = {}
    for nome, esp in (('pajau', True), ('pajau-sem', False)):
        folha = Image.new('RGBA', (CW*8, CH*len(ANIMS)))
        for l, (anim, poses) in enumerate(ANIMS):
            dados[anim] = []
            for i, P in enumerate(poses):
                im, d = desenha(P, esp); folha.paste(im, (i*CW, l*CH)); dados[anim].append(d)
        folha.save(saida / f'{nome}.png', optimize=True)
    return dados
