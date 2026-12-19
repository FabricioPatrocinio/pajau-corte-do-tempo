#!/usr/bin/env python3
"""Pajau: recorta a prancha de referência do usuário e anima como boneco articulado.

python3 ferramentas/gerar_pajau3.py   lê assets/personagens/pajau3/referencia.png; grava assets/gerados/pajau2.png e jogo/js/pajau2-dados.js
Cada quadro tem o dobro de pontos da tela base. Coordenadas das peças: as da própria referência. A espada da prancha é apagada: quem desenha a espada é o jogo.
"""
import base64, io, json, math
from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw
RAIZ = Path(__file__).resolve().parent.parent
K = 114/223; CW, CH, PX, PY = 340, 190, 170, 176            # escala, quadro, pé do quadro
rad = math.radians
I = Image.open(RAIZ/'assets/personagens/pajau3/referencia.png').convert('RGB'); PI = I.load(); CHAO = 978
def poli(pts):
    m = Image.new('L', I.size); ImageDraw.Draw(m).polygon(pts, fill=1); L = m.load(); return lambda x, y, c=0: L[x, y] == 1
def perto(pts, r):
    def f(x, y):
        for (a, b), (c, d) in zip(pts, pts[1:]):
            t = max(0, min(1, ((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)))
            if math.hypot(x-a-(c-a)*t, y-b-(d-b)*t) < r: return True
        return False
    return f
nunca = lambda x, y, c=0: False
def recorta(b, sem=nunca, segura=nunca, furos=(), risco=None):
    """tira o fundo a partir das bordas e dos furos. O contorno preto segura; `segura` é corpo com certeza; `sem` sai sempre (espada, efeito)"""
    x0, y0, x1, y1 = b; w, h = x1-x0, y1-y0; v = bytearray(w*h)
    def fundo(x, y, de=None):
        p = PI[x0+x, y0+y]; l = sum(p)/3; return 14 <= l <= 52 and max(p)-min(p) <= 16 and (de is None or abs(l-de) <= 7) and not segura(x0+x, y0+y)
    q = deque((x, y) for x in range(w) for y in (0, h-1) if fundo(x, y)); q += [(x, y) for y in range(h) for x in (0, w-1) if fundo(x, y)]; q += [(x-x0, y-y0) for x, y in furos]
    for x, y in q: v[y*w+x] = 1
    while q:
        x, y = q.popleft(); l = sum(PI[x0+x, y0+y])/3
        for X, Y in ((x+1, y), (x-1, y), (x, y+1), (x, y-1)):
            if 0 <= X < w and 0 <= Y < h and not v[Y*w+X] and fundo(X, Y, l): v[Y*w+X] = 1; q.append((X, Y))
    for y in range(h):
        for x in range(w):
            if sem(x0+x, y0+y, PI[x0+x, y0+y]): v[y*w+x] = 1
    vis = bytearray(v)
    for s in range(w*h):                                    # lascas soltas saem
        if vis[s]: continue
        g = [s]; vis[s] = 1
        for k in g:
            X, Y = k % w, k//w
            for e, f in ((X+1, Y), (X-1, Y), (X, Y+1), (X, Y-1)):
                if 0 <= e < w and 0 <= f < h and not vis[f*w+e]: vis[f*w+e] = 1; g.append(f*w+e)
        if len(g) < 40:
            for k in g: v[k] = 1
    t = I.crop(b).convert('RGBA'); T = t.load()
    for y in range(h):
        for x in range(w):
            if v[y*w+x]: T[x, y] = (0, 0, 0, 0)
            elif risco and risco(x0+x, y0+y) and sum(T[x, y][:3]) > 190: T[x, y] = PI[x0+x, y0+y-5]+(255,)
    return t, b
def parte(peca, f):
    im, b = peca; o = im.copy(); d = o.load()
    for y in range(im.height):
        for x in range(im.width):
            if d[x, y][3] and not f(b[0]+x, b[1]+y, d[x, y]): d[x, y] = (0, 0, 0, 0)
    return o, b
pele = lambda c: c[0] > 95 and c[0] > c[2]*1.12
# ---------- peças
lam = perto([(30, 962), (132, 878)], 7); cruz = poli([(120, 866), (130, 864), (136, 886), (124, 888)])
EM_PE = recorta((30, 745, 262, CHAO), lambda x, y, c: lam(x, y) or cruz(x, y), segura=poli([(177, 900), (195, 900), (192, 948), (194, 962), (206, 975), (176, 976)]), furos=((164, 968),))
COX = [(640, 868), (690, 872), (686, 888), (664, 903), (640, 926), (620, 918), (634, 896), (645, 876)]; CAN = [(616, 908), (642, 914), (639, 923), (604, 960), (590, 950), (598, 936), (608, 916)]
perna = poli([(632, 886), (646, 866), (664, 861), (672, 875), (684, 866), (692, 873), (700, 875), (732, 890), (742, 920), (660, 978), (560, 978), (588, 935), (620, 905)])
cabo = perto([(570, 838), (616, 832)], 8); clara = lambda c: min(c[:3]) > 92
pcx, pcn = poli(COX), poli(CAN)
aba = poli([(586, 862), (640, 862), (634, 880), (604, 890), (584, 900), (560, 902), (540, 908), (552, 896), (572, 878)])
CORRE = recorta((495, 785, 760, CHAO), lambda x, y, c: cabo(x, y), segura=lambda x, y, c=0: pcx(x, y) or pcn(x, y) or aba(x, y))
CORPO_R = parte(CORRE, lambda x, y, c: not perna(x, y) or (clara(c) and y < 880))
COXA = parte(CORRE, lambda x, y, c: pcx(x, y) and not (clara(c) and y < 878)); CANELA = parte(CORRE, lambda x, y, c: pcn(x, y))
pbt = poli([(173, 945), (193, 945), (197, 963), (208, 973), (207, 978), (174, 978)]); BOTA = parte(EM_PE, lambda x, y, c: pbt(x, y))
pan = perto([(336, 864), (362, 862)], 5); ANDA = recorta((272, 750, 480, CHAO), lambda x, y, c: pan(x, y) or (x > 358 and x < 384 and y < 856 and y > 843 and clara(c) and not pele(c) and x > 374), furos=((386, 960), (412, 940)))
pern_a = poli([(384, 866), (396, 858), (420, 860), (440, 905), (470, 955), (470, 978), (320, 978), (330, 940), (366, 905), (384, 880)])
CORPO_A = parte(ANDA, lambda x, y, c: not pern_a(x, y) or (clara(c) and y < 870))
pbr = poli([(976, 838), (986, 838), (998, 849), (1016, 849), (1020, 844), (1043, 845), (1045, 864), (1024, 864), (1002, 870), (984, 864), (974, 858)])
corte = perto([(912, 924), (1060, 884)], 5); tras = perto([(836, 880), (884, 867)], 5)
GOLPE = recorta((785, 795, 1045, CHAO), lambda x, y, c: tras(x, y) or (corte(x, y) and (x > 988 or x < 920)) or (x > 992 and 868 < y < 948) or (1006 < x < 1024 and y > 861), segura=poli([(948, 893), (968, 904), (987, 918), (988, 936), (972, 936), (965, 918), (945, 906)]), furos=((930, 966), (905, 966), (962, 966)), risco=corte)
BRACO = parte(GOLPE, lambda x, y, c: pbr(x, y)); CORPO_S = parte(GOLPE, lambda x, y, c: not (pbr(x, y) and x > 982))
lab = perto([(1112, 934), (1288, 899)], 7); hb = poli([(1272, 884), (1290, 884), (1290, 908), (1272, 908)]); ha = poli([(1308, 888), (1330, 886), (1330, 900), (1308, 900)])
BAIXO = recorta((1112, 840, 1470, CHAO), lambda x, y, c: lab(x, y) or hb(x, y) or ha(x, y) or (x < 1200 and y < 885), furos=((1259, 974), (1309, 970), (1230, 974)))
# ---------- composição: cada peça gira em volta de uma junta
class Quadro:
    Z = 900
    def __init__(s): s.im = Image.new('RGBA', (s.Z, s.Z)); s.o = (s.Z//2, 640); s.m = {}
    def poe(s, peca, junta, em, ang=0., esc=1., onda=None):
        im, b = peca
        if esc != 1: im = Image.merge('RGBA', [c.point(lambda v: int(v*esc)) for c in im.split()[:3]]+[im.getchannel('A')])
        if onda: im = onda(im, b)
        t = Image.new('RGBA', (s.Z, s.Z)); X, Y = s.o[0]+em[0], s.o[1]+em[1]; t.paste(im, (round(X-(junta[0]-b[0])), round(Y-(junta[1]-b[1]))))
        if ang: t = t.rotate(-ang, Image.BICUBIC, center=(X, Y))
        s.im.alpha_composite(t)
    def perna(s, q, coxa, joelho, esc=1.):
        """coxa: graus à frente da vertical; joelho: quanto dobra para trás. Devolve a altura da sola"""
        a, b = rad(coxa), rad(coxa-joelho); J = (q[0]+math.sin(a)*52, q[1]+math.cos(a)*52); T = (J[0]+math.sin(b)*44, J[1]+math.cos(b)*44); pe = max(-38, min(26, (coxa-joelho)*.6))
        s.poe(COXA, (668, 878), q, -(coxa+45), esc); s.poe(BOTA, (181, 954), T, -pe, esc); s.poe(CANELA, (631, 915), J, -(coxa-joelho+43), esc); return T[1]+24*math.cos(rad(pe))+max(0, math.sin(rad(-pe)))*24
    def marca(s, n, em): s.m[n] = (s.o[0]+em[0], s.o[1]+em[1])
    def gira(s, ang):
        c = (s.o[0], s.o[1]-100); s.im = s.im.rotate(-ang, Image.BICUBIC, center=c); a = rad(ang)
        for k, (x, y) in s.m.items(): X, Y = x-c[0], y-c[1]; s.m[k] = (c[0]+X*math.cos(a)-Y*math.sin(a), c[1]+X*math.sin(a)+Y*math.cos(a))
    def dobra(s, lado, alt):
        """curva o corpo com os pés no lugar: quanto mais alto o ponto, mais ele anda para `lado`; `alt` achata ou estica"""
        o = Image.new('RGBA', s.im.size); b = s.o[1]; h = lambda y: lado*(max(0, y)/200)**1.6
        for y in range(b):
            v = b-y; w = v/alt
            if w < b: o.paste(s.im.crop((0, round(b-w), s.Z, round(b-w)+1)), (round(h(v)), y))
        s.im = o
        for k, (x, y) in s.m.items(): v = (b-y)*alt; s.m[k] = (x+h(v), b-v)
    def enterra(s, y=2):
        s.im.paste((0, 0, 0, 0), (0, s.o[1]+y, s.Z, s.Z))
    def fecha(s, chao=0., dx=0.):
        """chao: y da sola; o quadro sai com ela na linha do pé"""
        w, hh = CW/K, CH/K; x0 = s.o[0]+dx-PX/K; y0 = s.o[1]+chao-PY/K; t = s.im.convert('RGBa').transform((CW*4, CH*4), Image.AFFINE, (w/CW/4, 0, x0, 0, hh/CH/4, y0), Image.BILINEAR).resize((CW, CH), Image.BOX).convert('RGBA')
        al = t.getchannel('A').point(lambda v: 255 if v > 120 else 0); c = Image.eval(t.convert('RGB'), lambda v: int(255*(v/255)**.66)).convert('RGBA'); c.putalpha(al)
        return c, {k: [round((x-x0)*K-PX)/2, round((y-y0)*K-PY)/2] for k, (x, y) in s.m.items()}
def onda(fase, x1, y0, alc, f=.045, horiz=False):
    """balança o casaco e o cabelo: quanto mais longe do corpo, mais anda"""
    def g(im, b):
        o = Image.new('RGBA', im.size); w, h_ = im.size
        if horiz:
            for x in range(w):
                d = max(0, (x1-(x+b[0]))/90); o.paste(im.crop((x, 0, x+1, h_)), (x, round(math.sin(fase+x*f)*alc*d*d)))
        else:
            for y in range(h_):
                d = max(0, (y+b[1]-y0)/100); e = min(w, max(0, x1-b[0])); s = round(math.sin(fase-y*f)*alc*d)
                o.paste(im.crop((0, y, w, y+1)), (0, y)); 
                if s and d: o.paste((0, 0, 0, 0), (0, y, e, y+1)); l = im.crop((0, y, e, y+1)); o.paste(l, (s, y), l)
        return o
    return g
# ---------- animações
TAU = math.tau; A = {}
def add(n, q): A.setdefault(n, []).append(q)
def em_pe(i=None):
    q = Quadro(); q.poe(EM_PE, (166, CHAO), (0, 0), onda=None if i is None else onda(i/6*TAU, 146, 868, 4)); r = 0 if i is None else math.sin(i/6*TAU)
    for k, p in (('c', (10, -212)), ('m', (-30, -108)), ('o', (-28, -172)), ('p', (6, -190)), ('q', (0, -118)), ('s', (-22, -122)), ('b', (-20, -120))): q.marca(k, p)
    return q
for i in range(6): add('Idle', em_pe(i).fecha())
CX = [34, 18, -4, -24, -34, -14, 24, 52]; JO = [8, 22, 12, 8, 34, 92, 104, 62]
def pernas(q, H, i, j, coxas, joelhos, am=1.):
    return q.perna((H[0]-5, H[1]), coxas[j]*am, joelhos[j]*am, .62), lambda: q.perna((H[0]+4, H[1]), coxas[i]*am, joelhos[i]*am)
def corre(i, n, coxas, joelhos, ar=0., am=1., alc=8, vira=0, corpo=None):
    q = Quadro(); H = (0, -114); j = (i+n//2) % n; f = i/n*TAU; corpo = corpo or (CORPO_R, (672, 874), 664)
    y0, frente = pernas(q, H, i, j, coxas, joelhos, am); T = Quadro(); T.o = q.o
    T.poe(corpo[0], corpo[1], H, 0, onda=onda(f, corpo[2], 0, alc, .03, True)); T.im = T.im.rotate(-vira, Image.BICUBIC, center=(T.o[0], T.o[1]+H[1])); y1 = frente(); q.im.alpha_composite(T.im)
    c, s = math.cos(rad(vira)), math.sin(rad(vira)); R = lambda p: (H[0]+p[0]*c-p[1]*s, H[1]+p[0]*s+p[1]*c)
    P = ((60, -58), (-46, -40), (20, -50), (44, -56)) if corpo[0] is CORPO_R else ((34, -106), (-34, -10), (-10, -80), (20, -84))
    for k, p in zip('cmop', P): q.marca(k, R(p))
    q.marca('q', H); w = (-6, -20) if corpo[0] is CORPO_R else (-12, -18); q.marca('s', R(w)); q.marca('b', R(w)); return q.fecha(max(y0, y1)+ar)
for i in range(8): add('Run', corre(i, 8, CX, JO, ar=(0, 2, 0, 9, 0, 2, 0, 9)[i]))
AN = (CORPO_A, (404, 868), 384)
for i in range(8): add('Manca', corre(i, 8, [20, 12, 0, -14, -20, -8, 8, 22], [6, 14, 8, 6, 22, 48, 46, 22], alc=3, corpo=AN))
for i in range(2): add('Jump', corre(0, 2, [66, -6], [96, 44], ar=6, vira=-16, alc=5+i*4))
for i in range(2): add('Fall', corre(0, 2, [30, -18], [44, 30], ar=6, vira=-24, alc=10+i*5))
GRAUS = list(range(-135, 91, 15))
def golpe(g, i=None):
    q = Quadro(); q.poe(CORPO_S, (905, CHAO), (0, 0), onda=None if i is None else onda(i/4*TAU, 890, 0, 3, .03, True)); a = rad(g); O = (976-905, 850-CHAO); q.poe(BRACO, (976, 850), O, g-5); q.marca('m', (O[0]+math.cos(a)*56, O[1]+math.sin(a)*56)); q.marca('o', O)
    for k, p in (('c', (74, -148)), ('p', (60, -136)), ('q', (20, -84)), ('s', (18, -104)), ('b', (12, -104))): q.marca(k, p)
    return q
for g in GRAUS: add('Golpe', golpe(g).fecha())
for i in range(4): add('Base', golpe(58, i).fecha())
for g in (-14, -20, -16, -8): q = em_pe(); q.gira(g); add('Take Hit', q.fecha(6 if g < -15 else 3))
def joelho(i=0):
    q = Quadro(); q.poe(BAIXO, (1350, CHAO), (0, 0), onda=onda(i/3*TAU, 1290, 0, 3, .03, True))
    for k, p in (('c', (74, -116)), ('m', (-50, -82)), ('o', (6, -104)), ('p', (54, -108)), ('q', (0, -50)), ('s', (-14, -74)), ('b', (-14, -74))): q.marca(k, p)
    return q
for i in range(3): add('Ajoelha', joelho(i).fecha())
def sai(ang, fundo, mao):
    """sobe da cova: gira o agachado, some `fundo` para baixo do chão; `mao` = onde a mão apoia, em pontos do quadro"""
    q = Quadro(); q.poe(BAIXO, (1350, CHAO), (0, 0))
    for k, p in (('c', (74, -116)), ('m', (-50, -82)), ('o', (6, -104)), ('p', (54, -108)), ('q', (0, -50)), ('s', (-14, -74)), ('b', (-14, -74))): q.marca(k, p)
    q.gira(-ang); b = q.im.getbbox(); return q.fecha(b[3]-q.o[1]-fundo, b[2]-q.o[0]-mao/K)
ante = poli([(1406, 896), (1424, 900), (1436, 930), (1446, 960), (1458, 972), (1458, 978), (1435, 978), (1430, 960), (1416, 936)]); ANTE = parte(BAIXO, lambda x, y, c: ante(x, y))
def braco(ang, altura):
    """só o antebraço, virado para cima, furando a terra"""
    q = Quadro(); im, b = ANTE; v = im.transpose(Image.FLIP_TOP_BOTTOM); q.poe((v, b), (1414, b[1]+b[3]-896), (0, 0), ang)
    for k in 'cmopqsb': q.marca(k, (0, -20))
    return q.fecha(-altura)
for g, a in ((-18, 66), (-6, 38), (8, 22), (20, 18)): add('Mao', braco(g, a))
for g, f, m in ((52, 232, 58), (44, 196, 60), (36, 158, 62), (30, 130, 62), (24, 104, 64)): add('Sai', sai(g, f, m))
# ---------- rastejar: um braço agarra a terra e puxa, o outro vai morto ao lado; uma perna empurra, a outra arrasta
punhoR = poli([(686, 842), (700, 838), (722, 846), (752, 846), (752, 884), (686, 884)]); TRONCO = parte(CORPO_R, lambda x, y, c: not punhoR(x, y) and y < 918 and not (y > 874 and 600 < x < 640))
bsup = poli([(970, 830), (1006, 830), (1006, 870), (970, 870)]); BSUP = parte(BRACO, lambda x, y, c: bsup(x, y)); BINF = parte(BRACO, lambda x, y, c: x >= 996)
def braco_ik(q, O, M, esc=1., L1=42., L2=54., k=1.18):
    """ombro em O, mão em M: acha o cotovelo (sempre para cima e para trás) e põe as duas peças"""
    dx, dy = M[0]-O[0], M[1]-O[1]; D = max(abs(L1-L2)+1, min(L1+L2-.5, math.hypot(dx, dy))); b = math.atan2(dy, dx); c = math.acos((L1*L1+D*D-L2*L2)/(2*L1*D)); a = b-c; C_ = (O[0]+math.cos(a)*L1, O[1]+math.sin(a)*L1); f = math.atan2(M[1]-C_[1], M[0]-C_[0])
    for (im, b), j, em, g in ((BSUP, (978, 846), O, math.degrees(a)-38), (BINF, (1002, 861), C_, math.degrees(f)+6)):
        g2 = im.resize((round(im.width*k), round(im.height*k)), Image.LANCZOS); q.poe((g2, (j[0]-(j[0]-b[0])*k, j[1]-(j[1]-b[1])*k)), j, em, g, esc)
    return C_[0]+math.cos(f)*L2, C_[1]+math.sin(f)*L2
def rasteja(i, n=12, olha=0.):
    q = Quadro(); u = i/n; puxa = u >= .42; v = (u-.42)/.58 if puxa else u/.42; s = v*v*(3-2*v)
    alto = 5*math.sin(v*math.pi) if puxa else 0; H = (-36, -11-alto*.3-olha*14); vira = 9-olha*17-(7*math.sin(v*math.pi) if puxa else -4*math.sin(v*math.pi)); c_, s_ = math.cos(rad(vira)), math.sin(rad(vira)); R = lambda p: (H[0]+p[0]*c_-p[1]*s_, H[1]+p[0]*s_+p[1]*c_); O = R((46, -35))
    X = (O[0]+86-74*s, 5) if puxa else (O[0]+12+74*s, 5-20*math.sin(v*math.pi))                 # a mão volta pelo ar, crava e fica; é o corpo que anda
    if olha: X = (O[0]+20, 5)
    cx = -88+(34*(1-s) if puxa else 34*s); jo = 0+(40*(1-s) if puxa else 40*s)
    if olha: cx, jo = -52, 34
    q.perna((H[0]-12, H[1]-10), -88-2*math.sin(u*TAU), 2+4*math.sin(u*TAU), .6); q.perna((H[0]-4, H[1]-9+olha*6), cx, jo, .85)
    T = Quadro(); T.o = q.o; T.poe(TRONCO, (672, 874), H, 0, onda=onda(u*TAU, 650, 0, 3, .03, True)); T.im = T.im.rotate(-vira, Image.BICUBIC, center=(T.o[0]+H[0], T.o[1]+H[1])); q.im.alpha_composite(T.im)
    mao = braco_ik(q, O, X)
    for k, p in zip('cmopqsb', ((60, -58), (-46, -40), (20, -50), (44, -56), (0, 0), (-6, -20), (-6, -20))): q.marca(k, R(p))
    q.marca('m', mao); q.enterra(); return q.fecha(1)      # o jogo anda o corpo por esta marca: a mão não pode escorregar
for i in range(12): add('Rasteja', rasteja(i))
for i in range(2): add('Escora', rasteja(i*2, olha=.82+.1*i))
# ---------- levantar: mão no chão, joelho, corpo curvado, de pé
def ergue(corpo, junta, lado, alt, marca=((74, -116), (0, -60))):
    q = Quadro(); q.poe(corpo, junta, (0, 0))
    for k in 'cmopqsb': q.marca(k, marca[0] if k in 'cp' else marca[1])
    q.dobra(lado, alt); return q.fecha()
for l, h in ((40, .72), (26, .86), (10, 1.), (4, 1.12)): add('Ergue', ergue(BAIXO, (1350, CHAO), l, h))
for l, h in ((58, .74), (44, .84), (24, .93)): add('Ergue', ergue(ANDA, (392, CHAO), l, h, ((34, -206), (-20, -112))))
for l, h in ((16, .95), (6, .985), (0, 1.)): add('Ergue', ergue(EM_PE, (166, CHAO), l, h, ((10, -212), (-30, -108))))
# ---------- lavar: abaixa até a água, volta com ela no rosto, joga a cabeça para trás
for l, h in ((0, 1.), (26, .9), (56, .74), (30, .88), (-14, 1.04), (-34, 1.08)): add('Lava', ergue(BAIXO, (1350, CHAO), l, h))
for d, g in ((3, -12), (5, -24)): q = em_pe(); q.gira(g); add('Death', q.fecha(d))
for i in range(2): add('Death', joelho(i).fecha())
for g, c in ((-50, 24), (-84, -52), (-88, -62)): q = em_pe(); q.gira(g); add('Death', q.fecha(c))
def salva():
    n = max(len(v) for v in A.values()); folha = Image.new('RGBA', (CW*n, CH*len(A))); D = {}
    for l, (k, v) in enumerate(A.items()):
        D[k] = {'l': l, 'q': [m for _, m in v]}
        for i, (im, _) in enumerate(v): folha.paste(im, (i*CW, l*CH))
    p = folha.quantize(220, method=Image.Quantize.FASTOCTREE, dither=0); b = io.BytesIO(); p.save(b, 'PNG', optimize=True); (RAIZ/'assets/gerados/pajau2.png').write_bytes(b.getvalue())
    (RAIZ/'jogo/js/pajau2-dados.js').write_text("// Gerado por ferramentas/gerar_pajau3.py. Não edite à mão.\n'use strict';\nconst PJ2={w:%d,h:%d,x:%d,y:%d,graus:%s,a:%s,src:'data:image/png;base64,%s'};\n" % (CW, CH, PX, PY, json.dumps(GRAUS), json.dumps(D, separators=(',', ':')), base64.b64encode(b.getvalue()).decode())); print(folha.size, len(b.getvalue())//1024, 'KB', {k: len(v) for k, v in A.items()})
if __name__ == '__main__': salva()
