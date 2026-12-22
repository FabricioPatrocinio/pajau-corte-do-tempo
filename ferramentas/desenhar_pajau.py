#!/usr/bin/env python3
"""Desenha o Pajau e o cangaceiro do zero: esqueleto com cinemática inversa, pintado pixel a pixel (arte própria do projeto).

É chamado por gerar_sprites.py. Para criar uma animação: adicione poses em ANIMS e a linha em LINHAS (jogo/js/efeitos.js).
Coordenadas: (0,0) é o chão entre os pés, x para a frente (direita), y negativo para cima. Altura: ~52 px.
Nos quadros com 'braco': False o braço da espada é desenhado pelo jogo, seguindo a lâmina.
"""
import math
import poses_espada
from PIL import Image

CW, CH, PE = 100, 72, 70
def h(s): return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), 255)
# tons: sombra, base, meia-luz, fio de lua
PRETO = [h(c) for c in ('08080c', '0f0f16', '1b1d28', '59617f')]
FUNDO = [h(c) for c in ('050508', '09090e', '10111a', '232738')]
SAPATO = [h(c) for c in ('050507', '0b0b10', '171821', '8d96b0')]
PELE = [h(c) for c in ('3a3140', '6f6370', 'a0949c', 'cfc5c6')]          # cinza e seca: três semanas enterrado
TERRA = [h(c) for c in ('2a1d1c', '43302a', '5e4638')]                       # terra que não saiu do pano
CAMISA, CAMISA_S = h('c9ccd8'), h('6c7085')
CABECA = [       # cabeça pequena (1/7 da altura); cabelo liso para trás, mecha sobre o olho, queixo marcado
    '...3444...',
    '.2344555..',
    '2334454555',
    '233444s45.',
    '23343q5@s.',
    '22343qq5S.',      # olho fundo
    '2233.pSqS.',      # maçã do rosto saltada, bochecha vazia
    '1223.qpqs.',
    '.123..qs..',
]
COR = {'1': h('4c5570'), '2': h('76819c'), '3': h('a5b0c6'), '4': h('cfd7e6'), '5': h('f1f4fa'), 's': PELE[2], 'S': PELE[3], 'p': PELE[1], 'q': PELE[0], '@': h('9fe4ff')}
BAINHA = 45      # mesmo comprimento da lâmina (LAMINA, em jogo/js/efeitos.js)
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

    def poli(s, pts, tons, fio=True):
        """Forma em ângulo com um fio de luz na borda da frente. É o que faz o Pajau parecer adulto: nada de contorno nem de ponta redonda."""
        ys = [p[1] for p in pts]
        for y in range(math.floor(min(ys)), math.ceil(max(ys))+1):
            xs = sorted(x0+(y+.01-y0)*(x1-x0)/(y1-y0) for (x0, y0), (x1, y1) in zip(pts, pts[1:]+pts[:1]) if (y0 <= y+.01) != (y1 <= y+.01))
            for a, b in zip(xs[::2], xs[1::2]):
                A, B = math.ceil(a-.5), math.floor(b+.5)
                for x in range(A, B+1):
                    t = (x-A)/max(1, B-A); s.p[(x, y)] = tons[3] if fio and x == B and B-A > 1 else tons[2] if t > .7 else tons[1] if t > .3 else tons[0]
    def osso(s, a, b, la, lb, tons, fio=True):
        d = math.hypot(b[0]-a[0], b[1]-a[1]) or 1; n = (-(b[1]-a[1])/d, (b[0]-a[0])/d)
        s.poli([(a[0]+n[0]*la, a[1]+n[1]*la), (b[0]+n[0]*lb, b[1]+n[1]*lb), (b[0]-n[0]*lb, b[1]-n[1]*lb), (a[0]-n[0]*la, a[1]-n[1]*la)], tons, fio)
    def linha(s, a, b, c):
        n = int(max(abs(b[0]-a[0]), abs(b[1]-a[1])))+1
        for i in range(n+1): s.px(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n, c)

def desenha(P, espada=True):
    """Novo Pajau (docs/14-conceito-pajau.md): magro, terno preto justo, sem capa. Conceito aprovado pelo usuário."""
    T = Tela(); hip = P['hip'][0], P['hip'][1]*1.07; ln = P.get('inc', .05); cab = P.get('cab', 0)
    ux, uy = math.sin(ln), -math.cos(ln); fx, fy = math.cos(ln), math.sin(ln)      # eixo do tronco e frente do peito
    q = lambda alt, fr: (hip[0]+ux*alt+fx*fr, hip[1]+uy*alt+fy*fr)
    pt = P.get('peito', 0)                                                    # respiração: enche o peito e levanta os ombros
    gi = P.get('gira', 0); ombro_l, ombro_p = q(16+pt*.7, 2-gi), q(16.4+pt*.7, -2+gi)      # gira: o ombro de perto vai à frente, o de longe recua
    s0 = q(1.5, 3.2); an = P.get('an_b', 2.72); c, s = math.cos(an), math.sin(an)
    if espada and P.get('bainha', True):                                      # bainha: sai do quadril para trás
        pts = [(round(s0[0]+c*i), round(s0[1]+s*i-math.sin(max(0, i)/BAINHA*math.pi)*1.6)) for i in range(-1, BAINHA+1)]
        for x, y in pts: T.px(x, y+1, h('08080e')); T.px(x, y, h('151a2a'))
        for i, (x, y) in enumerate(pts): T.px(x, y-1, h('222940') if i % 14 == 13 else h('66718f') if i < BAINHA-1 else h('9aa6c4'))
    cot, mao = ik(ombro_l, (s0[0]+c*2, s0[1]+s*2) if P.get('segura') else P.get('mao2', (hip[0]-3, hip[1]+2)), 9.2, 9.2, 1)      # segura = mão na boca da bainha; braço de trás
    T.osso(ombro_l, cot, 1.5, 1.2, FUNDO); T.osso(cot, mao, 1.2, .9, FUNDO); T.px(*mao, CAMISA_S)
    for dx, dy in ((1, 0), (1, 1), (2, 1)): T.px(mao[0]+dx, mao[1]+dy, PELE[1])
    for pe, des, tons in ((P['pes'][1 if P.get('troca') else 0], 1, FUNDO), (P['pes'][0 if P.get('troca') else 1], -.8, PRETO)):
        qd = (hip[0]+des+P.get('bacia', 0)*(1 if tons is PRETO else -1), hip[1]); jo, to = ik(qd, (pe[0]-1, pe[1]-2.5), 12.8, 12.8, -1); g = pe[2] if len(pe) > 2 else 0
        T.osso(qd, jo, 2.2, 1.5, tons); T.osso(jo, to, 1.5, 1.1, tons); e = lambda a, b, t, o=0: (a[0]+(b[0]-a[0])*t+o, a[1]+(b[1]-a[1])*t)
        if tons is PRETO:                                                     # joelho rasgado, com a pele aparecendo
            for X, Y, t in ((0, -1, 1), (1, -1, 2), (0, 0, 2), (1, 0, 3), (-1, 0, 0), (0, 1, 1), (1, 1, 0)): T.px(jo[0]+X, jo[1]+Y, PELE[t])
            T.px(*e(qd, jo, .45, 1), TERRA[1]); T.px(*e(qd, jo, .55), TERRA[2]); T.px(*e(jo, to, .3, -1), TERRA[1])
        for X, n in ((-2, 2), (0, 1), (2, 3)):                                # barra da calça em fiapos
            for k in range(n): T.px(to[0]+X-k*.4, to[1]-1+k, tons[2 if X > 0 else 1])
        T.px(*e(jo, to, .8, 1), PELE[1]); T.px(*e(jo, to, .72), TERRA[1]); cg, sg = math.cos(g), math.sin(g); r = lambda X, Y: (to[0]+cg*X-sg*Y, to[1]+sg*X+cg*Y)
        T.poli([r(-1.6, .4), r(1.6, .4), r(5.6, 2.1), r(5.6, 2.9), r(-1.6, 2.9)], SAPATO, False); T.px(*r(4, 1.6), SAPATO[3])
    if espada and P.get('bainha', True) and P.get('cabo', True):
        for i in range(1, 12): T.px(s0[0]-c*i, s0[1]-s*i, h('5b4a5c') if i % 2 else h('1c151f')); T.px(s0[0]-c*i, s0[1]-s*i+1, h('0d0a10'))
        for d in (-2, -1, 0, 1, 2): T.px(s0[0]-s*d, s0[1]+c*d, h('8d8a94') if abs(d) < 2 else h('55525e'))
    # paletó justo e gasto: ombro firme, cintura seca, barra rasgada em tiras
    for fr, n, tom in ((-3.4, 7, 1), (-2, 4, 0), (-.6, 8, 1), (1, 5, 2), (2.6, 7, 2)):
        for k in range(n): T.px(*q(-2-k, fr-k*(.16+ln*.5)+math.sin(k*.8+fr+P.get('onda', 0))*.5), PRETO[tom] if k < n-1 else FUNDO[2])
    T.poli([q(18+pt*.5, -2.2), q(18.2+pt*.5, 2), q(16.6+pt*.7, 4.2+pt*.5), q(11, 2.8+pt*.7), q(6.5, .9), q(-2.6, 2.3), q(-2.2, -2.6), q(6.5, -1.5), q(11, -2.6), q(16.6+pt*.7, -4.2)], PRETO)
    for i in range(5): T.px(*q(18-i, 2.3-i*.12), CAMISA if i < 4 else CAMISA_S)
    T.linha(q(17.5, .6), q(9, 1.1), PRETO[3]); T.linha(q(9, 1.1), q(-2, .9), PRETO[0]); 
    for alt, fr, cr in ((13, 1.9, CAMISA), (12, 1.5, CAMISA), (12, 2.4, CAMISA_S), (11, 1.9, PELE[2]), (10, 1.5, CAMISA_S), (9, 1.2, PELE[0])): T.px(*q(alt, fr), cr)      # peito aberto: camisa e osso
    for alt, fr in ((14, -2.6), (13, -2), (12, -1.4)): T.px(*q(alt, fr), CAMISA_S)                                                              # talho nas costas
    for alt, fr, t in ((15.5, -3, 2), (16.4, -2.2, 1), (5, -.6, 1), (3, .6, 2), (2, -.4, 1), (0, 1, 1)): T.px(*q(alt, fr), TERRA[t])
    cx, cy = q(18+pt*.4, 1.1); cx += cab*1.5; cy += abs(cab)*1.2+P.get('cab_y', 0); T.osso(q(16.8, .3), (cx, cy-1), 1.1, 1.1, PELE, False)
    X0, Y0 = round(cx)-5, round(cy)-9
    for j, r in enumerate(CABECA):
        for i, k in enumerate(r):
            if k != '.': T.px(X0+i, Y0+j, COR[k])
    m1 = (s0[0]-c*3, s0[1]-s*3) if P.get('empunha') else P.get('mao', (hip[0]+5, hip[1]+1))      # empunha = mão no cabo, com a espada guardada
    if P.get('braco', True):
        cot, mao = ik(ombro_p, m1, 9.2, 9.2, P.get('cot', 1)); T.osso(ombro_p, cot, 1.7, 1.2, PRETO); T.osso(cot, mao, 1, .8, PELE); e = lambda a, b, t, o=0: (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t+o)
        T.osso(cot, e(cot, mao, .42), 1.4, 1.3, PRETO)
        for t, o, cr in ((.5, 1, PRETO[1]), (.58, 1.6, PRETO[2]), (.5, -1, PRETO[3]), (.3, 0, CAMISA_S), (.36, .6, PELE[2])): T.px(*e(cot, mao, t, o), cr)
        T.px(*e(ombro_p, cot, .5, 0), CAMISA_S); T.px(*e(ombro_p, cot, .6, .6), TERRA[2])
        d = math.atan2(mao[1]-cot[1], mao[0]-cot[0]); T.px(mao[0]-math.cos(d)*.5, mao[1]-math.sin(d)*.5, CAMISA)
        for X, Y, t in ((0, 0, 2), (1, 0, 3), (0, 1, 1), (1, 1, 2), (2, 0, 3)): T.px(mao[0]+math.cos(d)*1.2+X-.5, mao[1]+math.sin(d)*1.2+Y-.5, PELE[t])
        m1 = mao
    r = lambda v: [round(v[0]), round(v[1])]
    # c olho · m mão · o ombro · p pescoço · q quadril de trás · b nó do pano na bainha · s boca da bainha
    return pinta(T, False), {'c': [X0+7, Y0+4], 'm': r(m1), 'o': r(ombro_p), 'p': r((cx-.5, cy+1)), 'q': r(q(1.5, -2.4)), 'b': r((s0[0]+c*10, s0[1]+s*10-1)), 's': r(s0)}

# ---------- cangaceiro sombra: corpo seco, comprido demais, com a boca aberta debaixo do chapéu ----------
SB = [h(c) for c in ('050409', '0b0813', '171028', '7a67b4')]
SB_F = [h(c) for c in ('040308', '08060e', '100b1c', '2f2650')]
OSSO, OSSO_S = h('b9b0cc'), h('5d5478')
CHAPEU = [
    '......c..ee......',
    '...ccccceccccc...',
    '.ccccccccccccccc.',
    'ccecccccOccccccec.',
    'c.cccccccccccccc.c',
    '..c.ccccccccc..c..',
    '.....kkkkkkk......',
    '.....kk@kk@k......',
    '......kkkkkk......',
    '......kOkOkO......',
    '......mmmmmm......',
    '.......mmmmm......',
    '.......OkOkO......',
    '........kkk.......',
]
COR_C = {'c': h('120c20'), 'e': h('6a57a0'), 'k': h('050409'), '@': h('f4e8ff'), 'O': OSSO, 'm': h('1c0610')}
def cangaceiro(P):
    T = Tela(); K = 1.17; e = lambda v: (v[0]*K, v[1]*K)+tuple(v[2:]); hip = e(P['hip']); ln = P.get('inc', .05)+.2
    ux, uy = math.sin(ln), -math.cos(ln); fx, fy = math.cos(ln), math.sin(ln); q = lambda a, f: (hip[0]+(ux*a+fx*f)*K, hip[1]+(uy*a+fy*f)*K)
    def garra(m, d, tom):                             # dedos compridos
        for k in (-.5, 0, .5): T.linha(m, (m[0]+math.cos(d+k)*5, m[1]+math.sin(d+k)*5), tom)
    m2 = e(P.get('mao2', (-3, -22))); cot, mao = ik(q(16, 2.6), (m2[0], m2[1]+5), 11.5, 12, 1); T.osso(q(16, 2.6), cot, 1.7, 1.2, SB_F); T.osso(cot, mao, 1.2, .9, SB_F); garra(mao, math.atan2(mao[1]-cot[1], mao[0]-cot[0]), SB_F[3])
    w = P.get('onda', 0)
    for k in range(5):                                # gibão em farrapos, até a canela
        a = P.get('aba', 1.75)+(k-2)*.17; b = q(5, -3.2+k*1.3); n = 24-(k*7) % 9
        for i in range(n):
            t = i/n; ang = a+math.sin(t*4+w+k*1.7)*.3; lar = 1.7*(1-t)+.3
            for j in range(-2, 3):
                if abs(j) <= lar: T.px(b[0]+math.cos(ang)*i-math.sin(ang)*j, b[1]+math.sin(ang)*i+math.cos(ang)*j, SB[3] if j < -.8 and i % 5 < 2 else SB[2] if j < 0 else SB[1])
    for pe, des, tons in ((e(P['pes'][0]), 1.3, SB_F), (e(P['pes'][1]), -1, SB)):
        quadril = (hip[0]+des, hip[1]); jo, torn = ik(quadril, (pe[0]-1, pe[1]-2), 14, 14, -1); T.osso(quadril, jo, 2.3, 1.5, tons); T.osso(jo, torn, 1.5, 1, tons); T.linha((torn[0]-1, torn[1]+1.6), (torn[0]+5, torn[1]+1.6), SB[1]); T.linha((torn[0]+3, torn[1]+.6), (torn[0]+6, torn[1]+1.6), tons[3])
    T.poli([q(19, -3), q(19, 2.6), q(16, 5), q(9, 3.6), q(3, 1.2), q(-3, 2.4), q(-3, -3), q(3, -1.8), q(9, -3.8), q(16, -5)], SB)
    for a in (14.5, 12, 9.5, 7):                      # costelas à mostra
        T.linha(q(a, -.6), q(a-1.2, 3.1-(14.5-a)*.16), OSSO_S); T.px(*q(a-1.1, 2.6-(14.5-a)*.16), OSSO)
    T.linha(q(15.5, -.6), q(3, -.3), OSSO_S)
    cx, cy = q(18, 2.4); cx += P.get('cab', 0)*1.5; ol = None
    for j, l in enumerate(CHAPEU):
        for i, c in enumerate(l):
            x, y = round(cx)+i-7, round(cy)+j-10
            if c != '.': T.px(x, y, COR_C[c])
            if c == '@': ol = (x, y)
    m1 = e(P.get('mao', (5, -24))); cot, mao = ik(q(16, -2.6), m1, 11.5, 11.5, P.get('cot', 1)); T.osso(q(16, -2.6), cot, 2, 1.4, SB); T.osso(cot, mao, 1.4, 1, SB)
    a = P.get('faca', 1.1)                            # facão comido de ferrugem
    for i in range(-4, 29):
        x, y = mao[0]+math.cos(a)*i, mao[1]+math.sin(a)*i; nx, ny = -math.sin(a), math.cos(a); dente = (i*7) % 11 in (0, 4)
        for j in range(-1, 2 if i < 23 else 1):
            if j == -1 and dente and i > 2: continue
            T.px(x+nx*j, y+ny*j, h('2a1a2e') if i < 1 else (h('d9d2ee') if i % 6 else h('8a5a52')) if j < 0 else h('5d5478') if j == 0 else h('2c2440'))
    garra(mao, a+1.2, SB[2])
    return pinta(T, False), {'c': [round(ol[0])-1, round(ol[1])], 'm': [round(mao[0]), round(mao[1])]}

def pinta(T, contorno=True):
    img = Image.new('RGBA', (CW, CH)); p = img.load()
    for cor, viz in (((CONTORNO, ((1, 0), (-1, 0), (0, 1), (0, -1))),) if contorno else ())+((None, ((0, 0),)),):
        for (x, y), c in T.p.items():
            for dx, dy in viz:
                X, Y = x+dx+CW//2, y+dy+PE-1
                if 0 <= X < CW and 0 <= Y < CH: p[X, Y] = cor or c
    return img

S = math.sin; TAU = math.tau
def parado(i):
    b = S(i/8*TAU)*.6
    return dict(hip=(0, -25+b*.5), inc=.05, pes=[(-6, 0), (7, 0)], mao=(5, -27+b), mao2=(-5, -23+b), onda=i/8*TAU, aba=1.8+b*.06)
def corrida_c(i):                                 # a do cangaceiro, 8 quadros
    f = i/8*TAU; a = lambda p: (math.cos(p)*12, -max(0, -S(p))*9, -.5*max(0, -S(p)))
    return dict(hip=(0, -24.5-abs(S(f))*1.6), inc=.42, cab=.2, pes=[a(f+math.pi), a(f)], mao=(6, -25), mao2=(8*S(f)+3, -30+3*S(f)), onda=f*2, aba=2.75+S(f*2)*.12, an_b=3.0, gravata=.9)
# ---------- movimento por quadros-chave ----------
def entre(chaves, t):
    """Pose no instante t. chaves = [(t, pose)] em ordem; número e tupla são interpolados, o resto vale o da chave anterior."""
    for (t0, a), (t1, b) in zip(chaves, chaves[1:]):
        if t <= t1: break
    k = max(0, min(1, (t-t0)/((t1-t0) or 1))); k = k*k*(3-2*k)
    def m(x, y):
        if isinstance(x, bool) or isinstance(y, bool): return x if k < 1 else y
        if isinstance(x, (int, float)): return x+(y-x)*k
        if isinstance(x, tuple): x, y = x+(0,)*(len(y)-len(x)), y+(0,)*(len(x)-len(y))
        return type(x)(m(u, v) for u, v in zip(x, y))
    return {c: m(a[c], b[c]) if c in a and c in b else a.get(c, b.get(c)) for c in {**a, **b}}
def trilho(pts, t):
    """Caminho do pé: pts = [(t, (x, y, giro))], reto entre os pontos, para o pé de apoio andar igual ao chão."""
    for (t0, a), (t1, b) in zip(pts, pts[1:]):
        if t <= t1: break
    k = (t-t0)/(t1-t0); return tuple(u+(v-u)*k for u, v in zip(a, b))
# Passada = quanto o corpo anda em um ciclo. O jogo troca o quadro pela distância (PASSADA, em jogo/js/pajau.js): se mudar aqui, mude lá.
#   corrida: apoio de 26 px em 0,35 do ciclo = 74 px · andar: apoio de 25 px em 0,6 = 42 px
PE_CORRE = [(0, (12, 0, -.2)), (.05, (8.3, 0, 0)), (.24, (-5.8, 0, .1)), (.35, (-14, -2.5, .65)), (.47, (-17, -9, 1.1)), (.6, (-8, -13, 1)), (.74, (5, -11.5, .4)), (.88, (14, -6, -.1)), (1, (12, 0, -.2))]
PE_ANDA = [(0, (12, 0, -.3)), (.08, (8.7, 0, 0)), (.44, (-6.3, 0, .05)), (.6, (-13, -2, .6)), (.72, (-9, -4.5, .6)), (.86, (4, -3, .05)), (1, (12, 0, -.3))]
def corrida(i, n=12):
    p = i/n; f = p*TAU; b = math.cos(2*(f-.42*TAU)); g = math.cos(f)             # p = 0: o pé de perto toca o chão na frente
    inc = .4+.05*math.cos(2*f); hx, hy = 0, -22.9-1.5*b; ox, oy = hx+math.sin(inc)*16, hy*1.07-math.cos(inc)*16
    braco = lambda k: (ox+1+9.5*k, oy+11-5*max(0, k)-1.5*max(0, -k))             # k = 1 à frente, -1 atrás
    return dict(hip=(hx, hy), inc=inc, cab=.2, gira=-1.8*g, bacia=1.1*g, pes=[trilho(PE_CORRE, (p+.5) % 1), trilho(PE_CORRE, p)],
                mao=braco(-g), mao2=braco(g), onda=f*2, an_b=3.0+.07*math.cos(2*f+.8))
def andar(i, n=12):
    p = i/n; f = p*TAU; g = math.cos(f); inc = .1+.02*math.cos(2*f); hy = -23.6+.7*math.cos(2*f); ox, oy = math.sin(inc)*16, hy*1.07-math.cos(inc)*16
    return dict(hip=(0, hy), inc=inc, cab=.05, gira=-1.1*g, bacia=.8*g, pes=[trilho(PE_ANDA, (p+.5) % 1), trilho(PE_ANDA, p)],
                mao=(ox+1-6*g, oy+16-1.2*abs(g)), segura=True, onda=f*2, an_b=2.74+.035*math.cos(2*f+.8))
BOTE = dict(hip=(1, -19.5), inc=.34, pes=[(-15, 0), (13, 0)], aba=2.7, gravata=.8, braco=False, cabo=False, an_b=2.95, mao2=(-9, -27))
def serie(n, *ch): return [entre(list(ch), i/(n-1)) for i in range(n)]
# Golpes do combo: 10 quadros cada = 3 de preparo, 3 de corte, 4 de volta (quadroGolpe, em pajau.js).
# O braço da espada é do jogo; aqui fica o corpo: de onde vem o peso, para onde vai e como ele volta.
def golpe(*ch): return [dict(entre(list(ch), i), onda=i*.9, braco=False, cabo=False) for i in range(10)]
VOLTA = dict(hip=(0, -22.4), inc=.14, gira=0, bacia=0, cab=.05, pes=[(-9, 0, 0), (9, 0, 0)], an_b=2.78, segura=True)
CORTE1 = golpe(    # saque: encolhe sobre a bainha e abre o peito de baixo para cima
    (0, dict(hip=(-2, -20.5), inc=.42, gira=1.5, bacia=0, cab=.3, pes=[(-10, 0, 0), (9, 0, 0)], an_b=2.8, segura=True)),
    (2, dict(hip=(-3, -18.5), inc=.58, gira=3, bacia=-1, cab=.4, pes=[(-11, 0, 0), (10, -1.5, -.25)], an_b=2.86, segura=True)),
    (4, dict(hip=(4, -21), inc=.12, gira=-1.5, bacia=1, cab=-.1, pes=[(-14, -1.5, .4), (13, 0, 0)], an_b=2.98, segura=True)),
    (6, dict(hip=(5, -22), inc=-.12, gira=-3, bacia=1.5, cab=-.3, pes=[(-14, -2.5, .6), (13, 0, 0)], an_b=3.06, segura=True)), (9, VOLTA))
CORTE2 = golpe(    # descida: cresce na perna de trás, pisa e dobra o tronco com a lâmina
    (0, dict(hip=(-1, -23), inc=0, gira=-2, bacia=0, cab=-.1, pes=[(-10, 0, 0), (8, 0, 0)], an_b=2.8, mao2=(8, -34))),
    (2, dict(hip=(-4, -23.6), inc=-.2, gira=-3, bacia=-1, cab=-.25, pes=[(-9, 0, 0), (9, -7, -.35)], an_b=2.7, mao2=(10, -37))),
    (4, dict(hip=(4, -19), inc=.46, gira=2.5, bacia=1, cab=.25, pes=[(-14, -2, .5), (14, 0, 0)], an_b=3.0, mao2=(-6, -32))),
    (6, dict(hip=(5, -17.5), inc=.62, gira=3, bacia=1.5, cab=.4, pes=[(-15, -2.5, .6), (14, 0, 0)], an_b=3.1, mao2=(-9, -31))), (9, dict(VOLTA, segura=False, mao2=(-4, -25))))
CORTE3 = golpe(    # ceifa: torce para trás, afunda e varre rente, com a base mais aberta dos quatro
    (0, dict(hip=(-2, -20.5), inc=.2, gira=-2, bacia=0, cab=.1, pes=[(-11, 0, 0), (9, 0, 0)], an_b=2.8, segura=True)),
    (2, dict(hip=(-6, -18), inc=.08, gira=-3.5, bacia=-1.5, cab=.1, pes=[(-14, 0, 0), (9, -1, -.2)], an_b=2.74, segura=True)),
    (4, dict(hip=(5, -14.5), inc=.38, gira=2.5, bacia=1.5, cab=.1, pes=[(-18, -2, .5), (17, 0, 0)], an_b=2.96, segura=True)),
    (6, dict(hip=(6, -15), inc=.22, gira=3.5, bacia=1.5, cab=-.1, pes=[(-18, -2.5, .6), (17, 0, 0)], an_b=3.02, segura=True)), (9, dict(VOLTA, hip=(1, -21))))
CORTE4 = golpe(    # racha-chão: sai do chão na ponta dos pés e desaba com o corpo inteiro
    (0, dict(hip=(-3, -19), inc=.3, gira=-1, bacia=0, cab=.2, pes=[(-10, 0, 0), (9, 0, 0)], an_b=2.8, mao2=(9, -33))),
    (2, dict(hip=(0, -27), inc=-.3, gira=-3, bacia=-1, cab=-.4, pes=[(-9, -5, .7), (6, -9, .3)], an_b=2.6, mao2=(7, -47))),
    (4, dict(hip=(3, -13.5), inc=.85, gira=3, bacia=1, cab=.4, pes=[(-17, -2.5, .6), (14, 0, 0)], an_b=3.2, mao2=(-9, -27))),
    (7, dict(hip=(3, -14), inc=.8, gira=3, bacia=1, cab=.5, pes=[(-17, -2, .5), (14, 0, 0)], an_b=3.16, mao2=(-8, -25))), (9, dict(hip=(1, -19.5), inc=.36, gira=1, bacia=0, cab=.2, pes=[(-12, 0, 0), (11, 0, 0)], an_b=2.9, mao2=(-3, -25))))
# Guardar: 0-2 sacode · 3-6 gira · 7-8 acha a boca · 9-12 a lâmina entra · 13 clique · 14-15 volta à postura (quadroGuarda, em guardar.js).
_g = lambda **k: dict(dict(gira=0, bacia=0, cab=0, pes=[(-9, 0, 0), (10, 0, 0)], an_b=2.72, segura=True), **k)
_ch = [(0, _g(hip=(-1, -22), inc=0, gira=-2, cab=-.2)), (2, _g(hip=(2, -20), inc=.28, gira=2.5, cab=.2, pes=[(-11, -1, .3), (11, 0, 0)])), (5, _g(hip=(0, -22.6), inc=-.02, gira=-1, cab=0)),
       (8, _g(hip=(0, -21.5), inc=.16, gira=3, cab=.35)), (12, _g(hip=(-1, -20), inc=.26, gira=1, cab=.6)), (13, _g(hip=(-1, -19.3), inc=.3, gira=.5, cab=.6, mao=(6, -25))),
       (14, _g(hip=(-.5, -21.5), inc=.16, gira=0, cab=.3, mao=(5, -26))), (15, _g(hip=(0, -24.2), inc=.06, cab=.05, pes=[(-7, 0, 0), (8, 0, 0)], mao=(5, -27)))]
GUARDA = [dict(entre(_ch, i), onda=i*.6, braco=i > 12, cabo=i > 12) for i in range(16)]
# ---------- corpo: respirar, conversar, pular, defender, doer e cair (issue #28; quem escolhe o quadro é jogo/js/corpo.js) ----------
def corpo_respira(P, f, k=1):
    """Soma uma respiração (fase f) à pose P. Cada parte chega um pouco depois da outra: peito, ombros, bacia, mãos, cabeça."""
    s = lambda atraso: k*S(f-atraso)
    d = lambda m, x, y, a: (m[0]+x*s(a+.6), m[1]-y*s(a))
    return dict(P, hip=(P['hip'][0]+.9*s(1.9), P['hip'][1]-.62*s(.5)), peito=s(0), gira=P.get('gira', 0)+.8*s(.4), inc=P.get('inc', .05)-.022*s(.2),
                cab=P.get('cab', 0)+.2*s(1.5), cab_y=P.get('cab_y', 0)-.35*s(1.1), an_b=P.get('an_b', 2.72)+.018*s(1.3),
                mao=d(P['mao'], .7, 1.2, .9), mao2=d(P.get('mao2', (-5, -23)), .8, 1.3, .6), onda=f)
def corpo_laco(P, n, k=1): return [corpo_respira(P, i/n*TAU, k) for i in range(n)]
CORPO_PE = dict(hip=(0, -23.9), inc=.06, gira=0, cab=0, pes=[(-7, 0, 0), (8, 0, 0)], mao=(5, -26.5), mao2=(-5, -22.5), an_b=2.72)
corpo_p = lambda **k: dict(CORPO_PE, **k)
CORPO_IDLE = corpo_laco(CORPO_PE, 16)
# Conversa: 0-4 entra · 5-20 escuta. Peso na perna de trás, mão longe do cabo, a outra segurando a bainha baixa.
_ouve = corpo_p(hip=(-1.6, -24.8), inc=-.05, gira=-.6, cab=.3, cab_y=.7, pes=[(-4, 0, 0), (5, 0, 0)], mao=(-1, -25.5), mao2=(0, -27.5), an_b=2.54)
def corpo_escuta(i, n=16):
    P = corpo_respira(_ouve, i/n*TAU, .9); a = max(0, S((i-8)/6*math.pi)) if 8 <= i <= 14 else 0       # no meio do laço, um aceno curto de cabeça
    P['cab'] += .45*a; P['cab_y'] += .8*a; return P
CORPO_CONVERSA = [entre([(0, CORPO_IDLE[0]), (5, corpo_escuta(0))], i+.5) for i in range(5)]+[corpo_escuta(i) for i in range(16)]
# Fala: 0-4 a mão sobe · 5-16 explica, com a palma marcando a frase
_fala = dict(_ouve, hip=(-1, -24.2), inc=.05, gira=1, cab=.35, cab_y=.2, mao=(14, -40))
def corpo_explica(i, n=12):
    f = i/n*TAU; P = corpo_respira(_fala, f, .8); P['mao'] = (14+2*S(f), -40-2.2*math.cos(f)-1.1*S(2*f)); P['gira'] += .8*S(f-.3); P['cab_y'] += .5*max(0, S(f-1)); return P
CORPO_FALA = [entre([(0, corpo_escuta(0)), (5, corpo_explica(0))], i+.5) for i in range(5)]+[corpo_explica(i) for i in range(12)]
# Pulo: o quadro segue a velocidade vertical. Jump 0 impulso · 1-3 subida · 4-7 topo. Fall 0-4 desce abrindo · 5-8 laço da queda longa.
CORPO_PULO = [entre([
    (0, corpo_p(hip=(1, -19.5), inc=.42, gira=1.2, cab=.2, pes=[(-8, 0, .25), (7, 0, 0)], mao=(-2, -23), mao2=(-9, -25), an_b=2.86)),
    (1.5, corpo_p(hip=(2, -26.6), inc=.2, gira=-.6, cab=-.1, pes=[(-8, -1, .95), (1, -1.5, .8)], mao=(12, -33), mao2=(-4, -31), an_b=2.56)),
    (4, corpo_p(hip=(1, -27), inc=.1, gira=-1.4, cab=-.15, pes=[(-9, -5, .95), (7, -11, .25)], mao=(12, -41), mao2=(-9, -32), an_b=2.5)),
    (7, corpo_p(hip=(0, -27), inc=.16, gira=-.4, cab=.1, pes=[(-10, -9, .8), (6, -12, .1)], mao=(11, -36), mao2=(-11, -33), an_b=2.72))], i) for i in range(8)]
_cai = corpo_p(hip=(0, -26.6), inc=.12, gira=.4, cab=.35, cab_y=.3, pes=[(-9, -2.5, .35), (8, -1, .05)], mao=(12, -41), mao2=(-13, -34), an_b=3.16)
CORPO_CAI = [entre([(0, CORPO_PULO[7]), (3, corpo_p(hip=(0, -26.8), inc=.08, gira=0, cab=.2, pes=[(-10, -6, .6), (8, -6, .05)], mao=(13, -39), mao2=(-13, -33), an_b=2.98)), (5, _cai)], i+1) for i in range(5)] \
    +[dict(_cai, mao=(12+S(f), -41-1.6*math.cos(f)), mao2=(-13-S(f+.8), -34-1.6*math.cos(f+.8)), pes=[(-9+.8*S(f), -2.5, .35), (8+.6*S(f+2), -1, .05)], an_b=3.16+.04*S(f), onda=f) for f in (i/4*TAU for i in range(4))]
# Pouso parado: 0 toca · 1-3 os joelhos engolem o peso · 4-8 sobe e assenta
CORPO_POUSO = [entre([(0, corpo_p(hip=(0, -23.6), inc=.16, cab=.2, pes=[(-9, 0, .1), (8, 0, 0)], mao=(11, -36), mao2=(-12, -32), an_b=3.1)),
    (2, corpo_p(hip=(-1, -15.5), inc=.56, gira=1.4, cab=.5, cab_y=.6, pes=[(-10, 0, .12), (9, 0, 0)], mao=(10, -17), mao2=(-7, -19), an_b=2.84)),
    (3, corpo_p(hip=(-1, -15.8), inc=.55, gira=1.2, cab=.6, cab_y=.6, pes=[(-10, 0, .12), (9, 0, 0)], mao=(9, -16.5), mao2=(-7, -17), an_b=2.76)),
    (6.5, corpo_p(hip=(0, -23.2), inc=.14, gira=.2, cab=.2, pes=[(-8, 0, 0), (8, 0, 0)], mao=(6, -25.5), mao2=(-5, -22), an_b=2.74)), (9, CORPO_IDLE[0])], i) for i in range(9)]
# Pouso correndo: a primeira metade da corrida com o corpo mais baixo; os pés são os mesmos da corrida, por isso não patinam
def corpo_afunda(P, d): return dict(P, hip=(P['hip'][0], P['hip'][1]+d), inc=P['inc']+d*.028, **{m: (P[m][0]+d*.4, P[m][1]+d*1.1) for m in ('mao', 'mao2')})
CORPO_POUSO_C = [corpo_afunda(corrida(i), d) for i, d in enumerate((3, 5, 4.6, 3.4, 2, .8))]
# Defesa: 0-3 levanta · 4-11 segura · 12-16 tranco · 17-22 baixa e devolve à bainha. A lâmina é do jogo (corpoLamina).
_def = corpo_p(hip=(-1, -20.6), inc=.24, gira=.6, cab=.2, pes=[(-12, 0, 0), (11, 0, 0)], mao=(13, -28), mao2=(16, -37), an_b=2.84, cabo=False)
CORPO_DEFESA = [dict(entre([(0, dict(CORPO_IDLE[0], mao=(8, -28))), (2, corpo_p(hip=(1, -21.5), inc=.3, gira=1.4, cab=.1, pes=[(-10, 0, 0), (11, -1.5, -.15)], mao=(14, -31), mao2=(7, -31), an_b=2.8)), (4, _def)], i+1), cabo=False) for i in range(4)] \
    +corpo_laco(_def, 8, .75) \
    +[dict(entre([(0, corpo_p(hip=(-4.5, -19), inc=-.02, gira=-1.6, cab=-.5, pes=[(-12, 0, 0), (11, -1, -.2)], mao=(7, -31), mao2=(9, -40), an_b=2.62)),
        (1, corpo_p(hip=(-5.5, -17.8), inc=.02, gira=-1.8, cab=-.3, pes=[(-12, 0, 0), (11, 0, 0)], mao=(6.5, -30), mao2=(8.5, -39), an_b=2.6)), (5, _def)], i), cabo=False) for i in range(5)] \
    +[dict(entre([(0, _def), (2, corpo_p(hip=(-1, -21.6), inc=.1, gira=-1, cab=.1, pes=[(-10, 0, 0), (10, 0, 0)], mao=(13, -37), mao2=(3, -27), an_b=2.72)),
        (3, corpo_p(hip=(0, -21.8), inc=.18, gira=1, cab=.4, pes=[(-9, 0, 0), (9, 0, 0)], mao=(17, -34), mao2=(2, -26), an_b=2.72)), (5, corpo_p(hip=(0, -23.4), inc=.12, gira=.6, cab=.4, pes=[(-8, 0, 0), (8, 0, 0)], mao=(9, -29), mao2=(0, -25))),
        (6, CORPO_IDLE[0])], i+.6), cabo=i == 5, segura=2 <= i < 5) for i in range(6)]
# Dor: a cabeça vai antes, o corpo dobra depois e a mão procura a ferida
CORPO_DOR = [entre([(0, corpo_p(hip=(-1, -23.6), inc=-.12, gira=-1, cab=-.7, mao=(8, -33), mao2=(2, -31), an_b=2.66)),
    (2, corpo_p(hip=(-4, -21.8), inc=-.42, gira=-2.2, cab=-.6, pes=[(-11, 0, 0), (9, -4, -.4)], mao=(10, -40), mao2=(5, -42), an_b=2.5)),
    (5, corpo_p(hip=(-3, -20.4), inc=.36, gira=1.4, cab=.7, cab_y=.6, pes=[(-11, 0, 0), (8, 0, 0)], mao=(8, -32), mao2=(1, -29), an_b=2.86)),
    (8, corpo_p(hip=(-.5, -23), inc=.14, cab=.25, pes=[(-8, 0, 0), (8, 0, 0)], mao=(5, -28), mao2=(-4, -23)))], i) for i in range(8)]
# Death: tranco, mão no peito, joelhos cedem, um instante ainda ereto, tomba de cara, quica e assenta
CORPO_MORTE = [entre([(0, corpo_p(hip=(-2, -23), inc=-.26, gira=-1.6, cab=-.6, mao=(9, -37), mao2=(6, -37), an_b=2.6)),
    (3, corpo_p(hip=(-3, -21), inc=.16, gira=1, cab=.4, pes=[(-9, 0, 0), (7, 0, 0)], mao=(6, -33), mao2=(1, -28), an_b=2.8)),
    (6, corpo_p(hip=(-3, -13.6), inc=.34, gira=.6, cab=.6, pes=[(-15, 0, .1), (-10, 0, .1)], mao=(6, -26), mao2=(3, -20), an_b=2.86)),
    (7, corpo_p(hip=(-3, -13), inc=.4, cab=.7, pes=[(-16, 0, 0), (-12, 0, 0)], mao=(7, -23), mao2=(3, -17), an_b=2.92)),
    (10, corpo_p(hip=(-4, -13.8), inc=.1, gira=-.6, cab=-.3, pes=[(-16, 0, 0), (-12, 0, 0)], mao=(3, -16), mao2=(-3, -15), an_b=2.8)),
    (12, corpo_p(hip=(-2, -12.4), inc=.66, cab=.3, pes=[(-17, 0, 0), (-13, 0, 0)], mao=(13, -12), mao2=(9, -11), an_b=2.9)),
    (14, corpo_p(hip=(0, -4.6), inc=1.46, cab=0, pes=[(-25, -1, .3), (-24, 0, .2)], mao=(27, -2), mao2=(21, -2), an_b=3.08)),
    (15, corpo_p(hip=(0, -6.2), inc=1.36, cab=-.1, pes=[(-25.5, -2.5, .3), (-24.5, -1.5, .2)], mao=(27, -3), mao2=(21, -3), an_b=3.2)),
    (17, corpo_p(hip=(0, -4.2), inc=1.5, cab=0, pes=[(-26, -1, .3), (-25, 0, .2)], mao=(27.5, -2), mao2=(21.5, -2), an_b=3.12))], i) for i in range(18)]
# Ajoelha: 0-7 desce com a mão estendida (dar comida usa só isto) · 8-19 respira ali. A mão fica baixa e à frente: é dela que sai o pano na lavagem do capítulo 3.
_joelho = corpo_p(hip=(-2, -14), inc=.42, gira=1.1, cab=.5, pes=[(-14, 0, 0), (7, 0, 0)], mao=(11.5, -16), mao2=(6, -14.5), an_b=2.78)
CORPO_JOELHO = [entre([(0, CORPO_IDLE[0]), (3, corpo_p(hip=(-1, -19), inc=.4, gira=1, cab=.4, pes=[(-11, -1, .3), (7, 0, 0)], mao=(9, -22), mao2=(2, -19), an_b=2.84)),
    (6, corpo_p(hip=(-2, -13), inc=.52, gira=1.4, cab=.6, pes=[(-14, 0, 0), (7, 0, 0)], mao=(17, -14), mao2=(6, -13.5), an_b=2.82)),
    (8, corpo_respira(_joelho, 0, .9))], i+1) for i in range(8)]+corpo_laco(_joelho, 12, .9)
# o susto do cangaceiro (o Take Hit antigo do Pajau, que só ele usa agora)
DOR_C = [dict(hip=(-2-i*.5, -24), inc=-.3+i*.05, cab=-.4, pes=[(-10, 0), (7, 0)], mao=(9, -36), mao2=(5, -38), aba=1.1, onda=i, gravata=-.8) for i in range(4)]
ANIMS = [
    ('Idle', CORPO_IDLE),
    ('Run', [corrida(i) for i in range(12)]),
    ('Jump', CORPO_PULO),
    ('Fall', CORPO_CAI),
    ('Attack1', [dict(hip=(-1, -22+i*.4), inc=.3, cab=.1, pes=[(-10, 0), (10, 0)], mao=(7, -24), mao2=(-1, -21), aba=1.9, onda=i) for i in range(3)]
        + [dict(hip=(0, -21), inc=.26, pes=[(-11, 0), (11, 0)], mao=(13, -27), mao2=(-3, -21), aba=2.1, cabo=False)]
        + [dict(BOTE, onda=1, mao=(17, -33)), dict(BOTE, hip=(0, -21), onda=2.4, aba=2.3, mao=(16, -30))]),
    ('Attack2', [dict(hip=(-2, -24), inc=-.1, pes=[(-11, 0), (9, 0)], mao=(-11, -50+i), mao2=(7, -33), cot=-1, aba=1.9, onda=i, cabo=False) for i in range(4)]
        + [dict(BOTE, inc=.5, onda=3, mao=(18, -24)), dict(BOTE, inc=.44, hip=(0, -20), aba=2.3, onda=4, mao=(17, -22))]),
    ('Take Hit', CORPO_DOR),
    ('Death', CORPO_MORTE),
    # de joelhos, mão na cabeça: a dor de não lembrar
    ('Ajoelha', CORPO_JOELHO),
    # ---------- abertura: nascer da lama (jogo/js/abertura.js) ----------
    # 12 quadros: braços para o alto, empurra a borda, dobra sobre ela e sai
    ('Emerge', serie(12, (0, dict(hip=(0, -24), inc=.02, cab=-.3, pes=[(-5, 0), (5, 0)], mao=(13, -44), mao2=(-11, -43), cot=-1)),
        (.12, dict(hip=(0, -24), inc=-.04, cab=-.4, pes=[(-5, 0), (5, 0)], mao=(14, -46), mao2=(-8, -46), cot=-1)),
        (.36, dict(hip=(0, -24), inc=.3, cab=.4, pes=[(-5, 0), (5, 0)], mao=(17, -33), mao2=(14, -30), cot=-1)),
        (.5, dict(hip=(0, -23.2), inc=.42, cab=.6, pes=[(-5, 0), (5, 0)], mao=(18, -30), mao2=(15, -28), cot=-1)),
        (.74, dict(hip=(0, -24), inc=.75, cab=.5, pes=[(-5, 0), (5, 0)], mao=(22, -25), mao2=(17, -25), cot=-1)),
        (1, dict(hip=(0, -20), inc=1.15, cab=.2, pes=[(-9, 0), (-5, 0)], mao=(25, -19), mao2=(18, -19), cot=-1)))),
    # um braço alcança, o outro puxa; o corpo sobe e cai de lado no meio do esforço
    ('Rasteja', [dict(hip=(-9, -4.4-max(0, S(f))*1.8), inc=1.44-max(0, S(f))*.2, cab=.1+.2*S(f), pes=[(-31+5*math.cos(f), -1), (-30-4*math.cos(f), -.5)], mao=(21+8*math.cos(f), -1-max(0, -S(f))*4), mao2=(17-8*math.cos(f), -1-max(0, S(f))*3), cot=-1) for f in (i/12*TAU for i in range(12))]),
    # de quatro, sobre a água
    ('Olha', [dict(hip=(-11, -11.7-.45*S(f)), inc=1.21+.02*S(f), cab=1.1+.15*S(f-.6), pes=[(-24, 0), (-21, 0)], mao=(11, -1), mao2=(6, -1), cot=-1, onda=f) for f in (i/8*TAU for i in range(8))]),
    # de joelhos, o rosto sobe atrás do cheiro
    ('Cheira', serie(8, (0, dict(hip=(-3, -13.6), inc=.26, cab=0, pes=[(-15, 0), (-11, 0)], mao=(5, -14), mao2=(-5, -13))),
        (.45, dict(hip=(-3, -14.4), inc=.08, cab=-.5, pes=[(-15, 0), (-11, 0)], mao=(6, -14.5), mao2=(-5, -13))),
        (1, dict(hip=(-3, -15), inc=-.09, cab=-.8, pes=[(-15, 0), (-11, 0)], mao=(7, -14), mao2=(-5, -13))))),
    # apoia a mão no joelho, falha uma vez, e só então sobe
    ('Levanta', serie(10, (0, dict(hip=(-3, -13), inc=.5, cab=.3, pes=[(-14, 0), (7, 0)], mao=(9, -15), mao2=(4, -10))),
        (.3, dict(hip=(-3, -16), inc=.66, cab=.4, pes=[(-13, 0), (7, 0)], mao=(9, -16), mao2=(3, -13))),
        (.45, dict(hip=(-3, -14.6), inc=.7, cab=.6, pes=[(-13, 0), (7, 0)], mao=(9, -15), mao2=(3, -12))),
        (.75, dict(hip=(-3, -18.5), inc=.62, cab=.3, pes=[(-10, 0), (7, 0)], mao=(9, -18), mao2=(1, -16))),
        (1, dict(hip=(-2, -21), inc=.5, cab=.3, pes=[(-9, 0), (6, 0)], mao=(7, -20), mao2=(-1, -18))))),
    # manca: tronco caído, braço segurando a barriga, uma perna que não dobra
    ('Manca', [dict(hip=(0, -23-abs(S(f))*.9+max(0, S(f))*1.4), inc=.36+.07*S(f), cab=.35, pes=[(math.cos(f+math.pi)*7-1, -max(0, -S(f+math.pi))*1.2), (math.cos(f)*9, -max(0, -S(f))*5, -.3*max(0, -S(f)))], mao=(6, -27), mao2=(3+3*S(f), -21)) for f in (i/8*TAU for i in range(8))]),
    # as duas mãos no cabo, a testa quase encostada
    ('Apoia', [dict(hip=(-4, -20-i*.5), inc=.42, cab=.7, pes=[(-13, 0), (3, 0)], mao=(11, -50), mao2=(11, -46), cot=1) for i in range(2)]),
    ('Anda', [andar(i) for i in range(12)]),
    ('Corte1', CORTE1), ('Corte2', CORTE2), ('Corte3', CORTE3), ('Corte4', CORTE4), ('Guarda', GUARDA),
]
ANIMS += [('Conversa', CORPO_CONVERSA), ('Fala', CORPO_FALA), ('Pouso', CORPO_POUSO), ('PousoCorre', CORPO_POUSO_C), ('Defesa', CORPO_DEFESA)]      # mesma ordem em LINHAS (efeitos.js)
ANIMS += poses_espada.anims(entre)       # corpos da espada: saques, ar, contra, revide, corte final, R e teleporte

def gera(saida):
    dados = {}
    for nome, esp in (('pajau', True), ('pajau-sem', False)):
        folha = Image.new('RGBA', (CW*max(len(p) for _, p in ANIMS), CH*len(ANIMS)))
        for l, (anim, poses) in enumerate(ANIMS):
            dados[anim] = []
            for i, P in enumerate(poses):
                im, d = desenha(P, esp); folha.paste(im, (i*CW, l*CH)); dados[anim].append(d)
        folha.save(saida / f'{nome}.png', optimize=True)
    return dados

def passo_c(i):
    P = corrida_c(i); P.update(inc=.2, hip=(0, P['hip'][1]), mao=(9, -22), faca=.9, aba=2.4); return P
def so(P, **k): return dict(P, **k)
AVISO = dict(hip=(-3, -23), inc=-.08, pes=[(-12, 0), (9, 0)], mao2=(9, -30), aba=1.9, cot=-1)
ANIMS_C = [
    ('Idle', [so(parado(i), hip=(0, -24.5+S(i/8*TAU)*.5), mao=(8, -22), faca=1.15, pes=[(-8, 0), (8, 0)]) for i in range(8)]),
    ('Run', [passo_c(i) for i in range(8)]),
    ('Attack1', [so(AVISO, mao=(m, a), faca=f, onda=i) for i, (m, a, f) in enumerate(((4, -32, -.6), (-3, -38, -1.8), (-8, -40, -2.35), (-9, -41, -2.5)))]
        + [so(BOTE, mao=(17, -22), faca=.35, onda=3), so(BOTE, hip=(0, -21), mao=(14, -14), faca=.9, onda=4)]),
    ('Take Hit', [so(P, faca=.2) for P in DOR_C]),
]
def gera_cangaceiro(saida):
    folha = Image.new('RGBA', (CW*8, CH*len(ANIMS_C))); dados = {}
    for l, (anim, poses) in enumerate(ANIMS_C):
        dados[anim] = []
        for i, P in enumerate(poses):
            im, d = cangaceiro(P); folha.paste(im, (i*CW, l*CH)); dados[anim].append(d)
    folha.save(saida / 'cangaceiro.png', optimize=True); return dados
