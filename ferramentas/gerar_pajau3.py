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
DEN = 4; K = 57*DEN/223; CW, CH, PX, PY = 170*DEN, 95*DEN, 85*DEN, 88*DEN            # pontos por unidade do jogo (4 = Full HD, o tamanho real da prancha), escala, quadro, pé do quadro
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
BAIXO = recorta((1112, 840, 1470, CHAO), lambda x, y, c: lab(x, y) or hb(x, y) or ha(x, y) or (x < 1200 and y < 885), furos=((1259, 974), (1309, 970), (1230, 974), (1425, 965), (1412, 938), (1416, 950), (1335, 970), (1318, 970), (1325, 976), (1400, 960)))
# ---------- membros inteiros: um desenho só, da raiz à ponta, que dobra por uma linha curva. Não existe emenda para abrir
class Membro:
    """partes = [(peça, linha do meio na prancha, até que medida vale)]; comp = medida total no boneco"""
    A = 3
    def __init__(s, partes, gordo=1.):
        s.p = []; de = 0
        for (im, b), eixo, ate in partes:
            g = im.convert('RGBa').resize((im.width*s.A, im.height*s.A), Image.BICUBIC).convert('RGBA'); c = [0]
            for p, q in zip(eixo, eixo[1:]): c.append(c[-1]+math.dist(p, q))
            s.p.append((g.load(), g.size, b, eixo, c, de, ate)); de = ate
        s.comp = de; s.gordo = gordo
    def cor(s, m, d):
        for px, tam, b, eixo, c, de, ate in s.p:
            if m <= ate or ate == s.comp: break
        u = (m-de)/(ate-de)*c[-1]; i = 0
        while i < len(c)-2 and u > c[i+1]: i += 1
        (x0, y0), (x1, y1) = eixo[i], eixo[i+1]; L = c[i+1]-c[i]; a, e = (x1-x0)/L, (y1-y0)/L; v = u-c[i]; d /= s.gordo
        X, Y = int((x0+a*v+e*d-b[0]+.5)*s.A), int((y0+e*v-a*d-b[1]+.5)*s.A)
        return px[X, Y] if 0 <= X < tam[0] and 0 <= Y < tam[1] else (0, 0, 0, 0)
    def poe(s, q, pontos, medidas, esc=1., r=14, volta=.32):
        """pontos = juntas no quadro; medidas = onde cada junta fica no desenho; as dobras são arredondadas"""
        L = []
        for i, (p, m) in enumerate(zip(pontos, medidas)):
            if 0 < i < len(pontos)-1:
                a, b = mix(p, pontos[i-1], volta), mix(p, pontos[i+1], volta); ma, mb = mix(m, medidas[i-1], volta), mix(m, medidas[i+1], volta)
                for k in range(9): u = k/8; L.append((mix(mix(a, p, u), mix(p, b, u), u), mix(ma, mb, u)))
            else: L.append((p, m))
        o = s_im = q.im.load(); perto_, best = {}, {}
        for n, ((p, m), (p2, m2)) in enumerate(zip(L, L[1:])):
            dx, dy = p2[0]-p[0], p2[1]-p[1]; C2 = dx*dx+dy*dy
            if C2 < .01: continue
            C1 = math.sqrt(C2); pri, ult = n == 0, n == len(L)-2; folga = 10
            for y in range(int(min(p[1], p2[1])-r)+q.o[1], int(max(p[1], p2[1])+r)+q.o[1]+2):
                for x in range(int(min(p[0], p2[0])-r)+q.o[0], int(max(p[0], p2[0])+r)+q.o[0]+2):
                    vx, vy = x-q.o[0]-p[0], y-q.o[1]-p[1]; t = (vx*dx+vy*dy)/C2
                    tt = t if (pri and t < 0) or (ult and t > 1) else max(0., min(1., t))
                    ex, ey = vx-dx*tt, vy-dy*tt; D = ex*ex+ey*ey
                    if (x, y) not in best or D < best[x, y][0]: best[x, y] = (D, m+(m2-m)*tt, (vx*dy-vy*dx)/C1)
        for (x, y), (D, m, d) in best.items():
            if D > r*r or m < -8 or m > s.comp+12 or (m < 4 and (4-m)**2+D > 144): continue      # a raiz é redonda
            c = s.cor(m, d if D < 1 or abs(abs(d)-math.sqrt(D)) < 2 else math.copysign(math.sqrt(D), d))
            if c[3] > 110: s_im[x, y] = (int(c[0]*esc), int(c[1]*esc), int(c[2]*esc), 255)
pcoxa = poli([(384, 858), (408, 858), (409, 916), (394, 916), (387, 890)]); pcan = poli([(415, 890), (440, 890), (442, 952), (441, 956), (426, 956), (418, 930)]); pbota = poli([(425, 951), (446, 951), (447, 957), (470, 957), (470, 978), (426, 978)])
PERNA = Membro([(parte(ANDA, lambda x, y, c: pcoxa(x, y)), [(397, 862), (400, 906)], 44), (parte(ANDA, lambda x, y, c: pcan(x, y)), [(427, 902), (429, 925), (435, 956)], 98)], 1.06)
BOTA = parte(ANDA, lambda x, y, c: pbota(x, y))
pbr2 = poli([(1409, 884), (1422, 884), (1424, 900), (1445, 940), (1460, 978), (1439, 978), (1438, 970), (1428, 962), (1421, 932), (1409, 900)])
BRACO2 = Membro([(parte(BAIXO, lambda x, y, c: pbr2(x, y)), [(1416, 890), (1426, 922), (1434, 950), (1439, 961)], 80), (parte(BAIXO, lambda x, y, c: pbr2(x, y)), [(1439, 961), (1453, 977)], 101)], 1.12)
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
    def perna(s, q, coxa, joelho, esc=1., pe=None):
        """coxa: graus à frente da vertical; joelho: quanto dobra para trás; pe: giro da bota. Devolve a altura da sola"""
        a, b = rad(coxa), rad(coxa-joelho); J = (q[0]+math.sin(a)*52, q[1]+math.cos(a)*52); T = (J[0]+math.sin(b)*46, J[1]+math.cos(b)*46)
        return s.pernas(q, J, T, max(-38, min(26, (coxa-joelho)*.6)) if pe is None else pe, esc)
    def pernas(s, q, J, T, pe, esc=1.):
        """bota: 0 = sola no chão; negativo = ponta para baixo e para trás"""
        s.poe(BOTA, (435, 957), T, -pe+12 if pe > -90 else -pe, esc); c = math.dist(q, J) or 1; q = (q[0]-(J[0]-q[0])*5/c, q[1]-(J[1]-q[1])*5/c); PERNA.poe(s, [q, J, T], [0, 52, 98], esc)
        a = rad(pe); return T[1]+max(x*math.sin(-a)+y*math.cos(-a) for x, y in ((-7, 20), (6, 20), (29, 18)))
    def perna_ik(s, q, T, pe, esc=1., chao=True):
        """tornozelo em T; o joelho vai para a frente e para cima"""
        dx, dy = T[0]-q[0], T[1]-q[1]; D = max(12, min(97.5, math.hypot(dx, dy))); b = math.atan2(dy, dx); c = math.acos(max(-1, min(1, (52*52+D*D-46*46)/(2*52*D)))); J = (q[0]+math.cos(b-c)*52, q[1]+math.sin(b-c)*52)
        if chao and J[1] > -10: J = (J[0], -10)              # joelho encosta no chão, nunca entra nele
        return s.pernas(q, J, (q[0]+math.cos(b)*D, q[1]+math.sin(b)*D), pe, esc)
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
        return c, {k: [round((x-x0)*K-PX)/DEN, round((y-y0)*K-PY)/DEN] for k, (x, y) in s.m.items()}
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
# ---------- animações: cada quadro é uma função do tempo, então a quantidade de quadros é só um número em N
TAU = math.tau; FILA = []; MARCAS = 'cmopqsb'
def add(n, f): FILA.append((n, f))
mix = lambda a, b, k: tuple(mix(x, y, k) for x, y in zip(a, b)) if isinstance(a, tuple) else a+(b-a)*k
suave = lambda k: (lambda k: k*k*(3-2*k))(max(0., min(1., k)))
def chaves(u, L):
    """L = [(momento, valores...)]: passa de uma chave à outra com partida e chegada macias"""
    for a, b in zip(L, L[1:]):
        if u <= b[0]: return mix(a[1:], b[1:], suave((u-a[0])/(b[0]-a[0])))
    return L[-1][1:]
def ciclo(v, u):
    """curva fechada e lisa que passa pelos valores de v"""
    n = len(v); x = u*n; i = int(x) % n; t = x-int(x); a, b, c, d = v[i-1], v[i], v[(i+1) % n], v[(i+2) % n]
    return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
def ponto(p, H, g): c, s = math.cos(rad(g)), math.sin(rad(g)); return H[0]+p[0]*c-p[1]*s, H[1]+p[0]*s+p[1]*c
def em_pe(f=None):
    q = Quadro(); q.poe(EM_PE, (166, CHAO), (0, 0), onda=None if f is None else onda(f*TAU, 146, 868, 4))
    for k, p in (('c', (10, -212)), ('m', (-30, -108)), ('o', (-28, -172)), ('p', (6, -190)), ('q', (0, -118)), ('s', (-22, -122)), ('b', (-20, -120))): q.marca(k, p)
    return q
def parado(u): q = em_pe(u); r = math.sin(u*TAU); q.dobra(2+r*1.5, 1+.007*r); return q.fecha()
CORPO = {'R': (CORPO_R, (672, 874), 664, ((60, -58), (-46, -40), (20, -50), (44, -56)), (-6, -20)), 'A': (None, (404, 868), 384, ((34, -106), (-34, -10), (-10, -80), (20, -84)), (-12, -18))}
CORPO['A'] = (CORPO_A,)+CORPO['A'][1:]
def corre(u, coxas, joelhos, ar=0., alc=8, vira=0., tipo='R', giro=0.):
    q = Quadro(); H = (0, -114); peca, junta, x1, P, w = CORPO[tipo]; v = (u+.5) % 1; vira += giro*math.sin(u*2*TAU)
    y0 = q.perna((-5, H[1]), ciclo(coxas, v), ciclo(joelhos, v), .62); T = Quadro(); T.poe(peca, junta, H, 0, onda=onda(u*TAU, x1, 0, alc, .03, True)); T.im = T.im.rotate(-vira, Image.BICUBIC, center=(T.o[0], T.o[1]+H[1]))
    F = Quadro(); y1 = F.perna((4, H[1]), ciclo(coxas, u), ciclo(joelhos, u)); q.im.alpha_composite(T.im); q.im.alpha_composite(F.im)
    for k, p in zip('cmop', P): q.marca(k, ponto(p, H, vira))
    q.marca('q', H); q.marca('s', ponto(w, H, vira)); q.marca('b', ponto(w, H, vira)); return q.fecha(max(y0, y1)+ar)
CX = [34, 18, -4, -24, -34, -14, 24, 52]; JO = [8, 22, 12, 8, 34, 92, 104, 62]
MX = [20, 12, 0, -14, -20, -8, 8, 22]; MJ = [6, 14, 8, 6, 22, 48, 46, 22]
def no_ar(u, sobe):
    a = (mix((40, 60), (66, 96), suave(u*1.6)), mix((-24, 20), (-6, 44), suave(u*1.6)), -8-8*u) if sobe else (mix((60, 88), (22, 16), suave(u)), mix((-8, 44), (-20, 26), suave(u)), -16-8*u)
    return corre(0, [a[0][0], a[0][0], a[0][0], a[1][0], a[1][0], a[1][0], a[1][0], a[0][0]], [a[0][1], a[0][1], a[0][1], a[1][1], a[1][1], a[1][1], a[1][1], a[0][1]], ar=6, vira=a[2], alc=5+u*8)
GRAUS = list(range(-135, 93, 4))
def golpe(g, f=None):
    """o corpo vai junto com a lâmina: para trás e mais alto com ela erguida, para a frente e mais baixo quando ela desce"""
    q = Quadro(); q.poe(CORPO_S, (905, CHAO), (0, 0), onda=None if f is None else onda(f*TAU, 890, 0, 3, .03, True)); a = rad(g); O = (976-905, 850-CHAO); q.poe(BRACO, (976, 850), O, g-5); q.marca('m', (O[0]+math.cos(a)*56, O[1]+math.sin(a)*56)); q.marca('o', O)
    for k, p in (('c', (74, -148)), ('p', (60, -136)), ('q', (20, -84)), ('s', (18, -104)), ('b', (12, -104))): q.marca(k, p)
    k = suave((g+120)/165); q.dobra(-40+74*k, 1.07-.13*k) if f is None else q.dobra(10+3*math.sin(f*TAU), .97+.012*math.sin(f*TAU)); return q.fecha()
def leva(u): g, = chaves(u, [(0, -3), (.25, -22), (.5, -18), (1, -2)]); q = em_pe(u); q.gira(g); return q.fecha(-g*.28)
def joelho(u):
    q = Quadro(); q.poe(BAIXO, (1350, CHAO), (0, 0), onda=onda(u*TAU, 1290, 0, 3, .03, True))
    for k, p in (('c', (74, -116)), ('m', (-50, -82)), ('o', (6, -104)), ('p', (54, -108)), ('q', (0, -50)), ('s', (-14, -74)), ('b', (-14, -74))): q.marca(k, p)
    return q
def agachado(u): q = joelho(u); q.dobra(6+6*math.sin(u*TAU), 1+.02*math.sin(u*TAU)); return q.fecha()
# ---------- boneco baixo: o mesmo corpo rasteja, apoia, se lava e levanta, sem trocar de figura no meio
punhoR = poli([(686, 842), (700, 838), (722, 846), (752, 846), (752, 884), (686, 884)]); TRONCO = parte(CORPO_R, lambda x, y, c: not punhoR(x, y) and y < 918 and not (y > 874 and 600 < x < 640))
bsup = poli([(970, 830), (1006, 830), (1006, 870), (970, 870)]); BSUP = parte(BRACO, lambda x, y, c: bsup(x, y)); BINF = parte(BRACO, lambda x, y, c: x >= 996)
def braco_ik(q, O, M, esc=1., L1=44., L2=42., mao=None):
    """ombro em O, mão em M (ponta dos dedos): cotovelo para cima e para trás; `mao` = para onde os dedos apontam, em graus"""
    mao = 52. if mao is None else mao; P = (M[0]-math.cos(rad(mao))*18, M[1]-math.sin(rad(mao))*18); dx, dy = P[0]-O[0], P[1]-O[1]; D = max(16, min(L1+L2-.5, math.hypot(dx, dy))); b = math.atan2(dy, dx)
    c = math.acos(max(-1, min(1, (L1*L1+D*D-L2*L2)/(2*L1*D)))); a = b-c; C_ = (O[0]+math.cos(a)*L1, O[1]+math.sin(a)*L1); P = (O[0]+math.cos(b)*D, O[1]+math.sin(b)*D); d = (P[0]+math.cos(rad(mao))*18, P[1]+math.sin(rad(mao))*18)
    BRACO2.poe(q, [O, C_, P, d], [4, 42, 80, 99], esc); return d
def baixo(H, vira, tras, frente, M, f=0., mao=None, corta=2):
    """H quadril; vira = inclinação do tronco; tras/frente = (tornozelo, giro da bota); M = onde os dedos tocam.
    O braço é o de longe: nasce atrás do peito, então o ombro nunca aparece solto"""
    q = Quadro(); O = ponto((36, -34), H, vira); q.perna_ik((H[0]-8, H[1]+2), *tras, .62, corta < 4); q.perna_ik((H[0]+2, H[1]+2), *frente, .9, corta < 4); m = braco_ik(q, O, M, mao=mao)
    T = Quadro(); T.poe(TRONCO, (672, 874), H, 0, onda=onda(f*TAU, 650, 0, 3, .03, True)); T.im = T.im.rotate(-vira, Image.BICUBIC, center=(T.o[0]+H[0], T.o[1]+H[1])); q.im.alpha_composite(T.im)
    for k, p in zip('cmopqsb', ((60, -58), (-46, -40), (20, -50), (44, -56), (0, 0), (-6, -20), (-6, -20))): q.marca(k, ponto(p, H, vira))
    q.marca('m', m); q.enterra(corta); return q.fecha(1)      # o jogo anda o corpo por esta marca: a mão não pode escorregar
CRAVA = .42
DEITADO = ((-36, -14), 15., ((-132, -10), -168.), ((-126, -9), -164.))
def rasteja(u):
    """um ciclo: o braço volta pelo ar e crava (até CRAVA); depois fica preso e é o corpo que anda, empurrado pela perna da frente"""
    puxa = u >= CRAVA; v = (u-CRAVA)/(1-CRAVA) if puxa else u/CRAVA; s = suave(v); b = math.sin(v*math.pi)
    H = (-36, -14-(5*b if puxa else 0)); vira = 15+(-9*b if puxa else 4*b); O = ponto((36, -34), H, vira); perto = 22; longe = 88
    M = (O[0]+mix(longe, perto, s), 3) if puxa else (O[0]+mix(perto, longe, s), 3-22*b)
    k = 1-s if puxa else s; return baixo(H, vira, ((-132+3*math.sin(u*TAU), -10), -168), ((-126+46*k, -9-5*math.sin(k*math.pi)), -164+30*k), M, u, mao=52 if puxa else 52-30*b)
def pose(u, L):
    """cada chave: momento, quadril, tronco, tornozelo e bota de trás, os mesmos da frente, mão"""
    H, g, ta, tp, fa, fp, M = chaves(u, L); return baixo(H, g, (ta, tp), (fa, fp), M, u)
APOIO = ((-34, -33), -8., (-112, -9), -164., (-70, -12), -118., (52, 3))
def escora(u): r = math.sin(u*TAU); H, g, ta, tp, fa, fp, M = APOIO; return baixo((H[0], H[1]-r), g-r*1.5, (ta, tp), (fa, fp), M, u)
AJ = ((-26, -62), -16., (-76, -10), -150., (26, -22), 0., (58, -22))         # ajoelhado: joelho de trás no chão, pé da frente plantado
def sobe(u):
    """do chão ao apoio: a mão não sai do lugar"""
    H, g, a, b, c, d, M = DEITADO[0], DEITADO[1], *DEITADO[2], *DEITADO[3], None; return pose(u, [(0, H, g, a, b, c, d, (72, 3)), (.35, (-36, -18), 0., a, b, (-110, -10), -140., (68, 3)), (1, *APOIO)])
BORDA = (104, -24)                                          # onde a mão agarra a beira da cova
FORA = ((10, -4), -14.)
def braco_so(O, M, mao):
    q = Quadro(); m = braco_ik(q, O, M, mao=mao)
    for k in MARCAS: q.marca(k, m)
    q.enterra(28); return q.fecha(0)
def mao(u): O, M, a = chaves(u, [(0, (4, 120), (0, 34), -84.), (.45, (4, 62), (2, -22), -96.), (1, (6, 34), (14, -56), -70.)]); return braco_so(O, M, a)
def agarra(u):
    """tateia o ar, bate na beira, firma"""
    O, M, a = chaves(u, [(0, (6, 34), (14, -56), -70.), (.14, (8, 32), (34, -58), -40.), (.28, (20, 42), BORDA, 52.), (.6, (22, 40), BORDA, 52.), (1, (22, 45), BORDA, 52.)]); return braco_so(O, M, a)
def sai(u):
    """a mão fica presa na beira; é o corpo que sobe"""
    H, g = chaves(u, [(0, (30, 96), -50.), (.2, (28, 80), -46.), (.4, (25, 62), -38.), (.6, (20, 42), -34.), (.8, (15, 20), -24.), (1, *FORA)]); return baixo(H, g, ((H[0]-16, H[1]+92), -30.), ((H[0]+6, H[1]+92), -20.), BORDA, u, corta=28)
def tomba(u):
    """passa a beira e cai de bruços; o jogo anda o corpo 30 unidades enquanto isto corre"""
    H, g, ta, tp, fa, fp, M, c = chaves(u, [(0, *FORA, (-6, 88), -30., (16, 88), -20., BORDA, 28.), (.45, (-10, -26), -6., (-58, 50), -90., (-40, 56), -80., (64, -34), 20.), (.85, (-34, -15), 12., (-126, -4), -160., (-120, -2), -150., (74, 2), 3.), (1, DEITADO[0], DEITADO[1], *DEITADO[2], *DEITADO[3], (72, 3), 2.)])
    return baixo(H, g, (ta, tp), (fa, fp), M, u, corta=round(c))
def lava(u):
    """a mão desce na água, sobe ao rosto, esfrega e volta; o corpo acompanha"""
    H, g, ta, tp, fa, fp, M = AJ; k, rosto = chaves(u, [(0, 0., 0.), (.2, 1., 0.), (.34, 1., 0.), (.58, 0., 1.), (.82, .1, 1.), (1, 0., 0.)]); g += 26*k-8*rosto; H = (H[0]+2*k, H[1]+6*k); C_ = ponto((66, -50), H, g); e = math.sin(u*TAU*5)*rosto
    return baixo(H, g, (ta, tp), (fa, fp), mix(mix(M, (64, 4), k), (C_[0]+12+2*e, C_[1]+2+5*e), rosto), u, mao=mix(52., -70., rosto))
def mistura(a, b, k):
    """passagem de um desenho para outro sem transparência nem pontilhado"""
    (x, m), (y, n) = a, b; d = [(n['c'][i]-m['c'][i])*DEN for i in (0, 1)]      # as duas cabeças ficam no mesmo lugar: só o resto se troca
    anda = lambda im, dx, dy: im.transform(im.size, Image.AFFINE, (1, 0, -round(dx), 0, 1, -round(dy))); x = anda(x, d[0]*k, d[1]*k*.5); y = anda(y, -d[0]*(1-k), -d[1]*(1-k)*.5); X, Y = x.load(), y.load(); o = x.copy(); O = o.load()
    for j in range(CH):                                     # onde os dois têm corpo, as cores se fundem; o contorno troca inteiro no meio
        for i in range(CW):
            p, r = O[i, j], Y[i, j]
            if p[3] and r[3]: O[i, j] = (int(p[0]+(r[0]-p[0])*k), int(p[1]+(r[1]-p[1])*k), int(p[2]+(r[2]-p[2])*k), 255)
            elif r[3] and k > .5: O[i, j] = r
            elif p[3] and k > .5: O[i, j] = (0, 0, 0, 0)
    return o, {q: list(mix(tuple(m[q]), tuple(n[q]), k)) for q in m}
def curvado(H, vira, tras, frente, tam, f=0.):
    q = Quadro(); peca, junta, x1, P, w = CORPO['A']; y0 = q.perna((H[0]-5, H[1]), *tras, .62); F = Quadro(); y1 = F.perna((H[0]+4, H[1]), *frente); T = Quadro(); T.poe(peca, junta, H, 0, onda=onda(f*TAU, x1, 0, 3, .03, True)); c = (T.o[0]+H[0], T.o[1]+H[1]); T.im = T.im.rotate(-vira, Image.BICUBIC, center=c)
    if tam != 1: T.im = T.im.transform(T.im.size, Image.AFFINE, (1/tam, 0, c[0]-c[0]/tam, 0, 1/tam, c[1]-c[1]/tam), Image.BICUBIC)
    q.im.alpha_composite(T.im); q.im.alpha_composite(F.im)
    for k, p in zip('cmop', P): q.marca(k, ponto((p[0]*tam, p[1]*tam), H, vira))
    for k in 'qsb': q.marca(k, H)
    return q.fecha(max(y0, y1))
def ergue(u):
    """apoiado -> puxa um joelho -> falha -> sobe curvado -> endireita"""
    if u < .56:
        return pose(u, [(0, *APOIO), (.14, (-30, -44), -10., (-100, -9), -160., (-8, -28), -20., (54, 3)), (.25, (-28, -50), -14., (-88, -9), -156., (24, -22), 0., (54, 3)), (.34, (-26, -62), -22., (-80, -10), -150., (26, -22), 0., (54, -6)),
                        (.42, (-28, -50), 0., (-82, -9), -154., (26, -22), 0., (56, 3)), (.48, (-24, -66), -18., (-74, -12), -140., (26, -22), 0., (54, -10)), (.6, (-10, -92), -26., (-58, -26), -62., (26, -22), 0., (56, -40))])
    k = (u-.56)/.44
    if k < .84: return curvado((0, -114), *chaves(k, [(0, 30., (-30., 48.), (42., 60.), .9), (.35, 22., (-22., 30.), (28., 36.), 1.), (.6, 10., (-14., 14.), (16., 14.), 1.), (.84, 0., (-8., 4.), (8., 4.), 1.)]), k)
    q = em_pe(k); q.dobra(10*(1-(k-.84)/.16), .985+.015*(k-.84)/.16); return q.fecha()
def ergue2(u):
    for m, l in ((.56, .018), (.56+.44*.84, .012)):
        if abs(u-m) < l: return mistura(ergue(m-l), ergue(min(1, m+l)), (u-m+l)/(2*l))
    return ergue(u)
def cai(u): g = -88*min(1., (u/.62)**2)+(5*math.sin((u-.62)/.38*math.pi) if u > .62 else 0); q = em_pe(u); q.gira(g); b = q.im.getbbox(); return q.fecha(b[3]-q.o[1]-1)
N = [('Idle', 24, parado, 0), ('Run', 24, lambda u: corre(u, CX, JO, ciclo((0, 2, 0, 9, 0, 2, 0, 9), u), giro=2.5), 0), ('Manca', 28, lambda u: corre(u, MX, MJ, alc=3, tipo='A', giro=2.), 0),
     ('Jump', 8, lambda u: no_ar(u, True), 1), ('Fall', 8, lambda u: no_ar(u, False), 1), ('Base', 16, lambda u: golpe(58, u), 0), ('Take Hit', 10, leva, 1), ('Ajoelha', 12, agachado, 0),
     ('Mao', 16, mao, 1), ('Agarra', 40, agarra, 1), ('Sai', 41, sai, 1), ('Tomba', 24, tomba, 1), ('Sobe', 24, sobe, 1),
     ('Rasteja', 40, rasteja, 0), ('Escora', 16, escora, 0), ('Ergue', 60, ergue2, 1), ('Lava', 36, lava, 0), ('Death', 22, cai, 1)]
for nome, n, f, ate in N:                                    # ate=1: vai de ponta a ponta; 0: ciclo que fecha
    for i in range(n): add(nome, lambda f=f, u=i/(n-1 if ate else n): f(u))
for g in GRAUS: add('Golpe', lambda g=g: golpe(g))
def limpa(im):
    """pontos soltos, longe do corpo, saem"""
    d = im.load(); visto = set()
    for j in range(CH):
        for i in range(CW):
            if not d[i, j][3] or (i, j) in visto: continue
            g = [(i, j)]; visto.add((i, j))
            for a, b in g:
                for e in ((a+X, b+Y) for X in (-1, 0, 1) for Y in (-1, 0, 1)):
                    if 0 <= e[0] < CW and 0 <= e[1] < CH and e not in visto and d[e][3]: visto.add(e); g.append(e)
            if len(g) < 11*DEN*DEN:
                for e in g: d[e] = (0, 0, 0, 0)
def faz(i):
    im, m = FILA[i][1](); limpa(im); b = im.getbbox() or (0, 0, 1, 1); return im.crop(b), b, m
def salva():
    """folha compacta: cada quadro recortado e encaixado em prateleiras. r = [x, y, larg, alt, desvio x, desvio y]"""
    from multiprocessing import Pool
    with Pool(4) as p: Q = p.map(faz, range(len(FILA)), 8)
    W = 4096; x = y = h = 0; lugar = {}
    for i in sorted(range(len(Q)), key=lambda i: -Q[i][0].height):
        w, a = Q[i][0].size
        if x+w+1 > W: x = 0; y += h+1; h = 0
        lugar[i] = (x, y); x += w+1; h = max(h, a)
    folha = Image.new('RGBA', (W, y+h)); D = {}
    for i, (im, b, m) in enumerate(Q):
        folha.paste(im, lugar[i]); D.setdefault(FILA[i][0], {'q': []})['q'].append({**{k: [round(v*4)/4 for v in p] for k, p in m.items()}, 'r': [*lugar[i], *im.size, b[0]-PX, b[1]-PY]})
    p = folha.quantize(220, method=Image.Quantize.FASTOCTREE, dither=0); b = io.BytesIO(); p.save(b, 'PNG', optimize=True); (RAIZ/'assets/gerados/pajau2.png').write_bytes(b.getvalue())
    (RAIZ/'jogo/js/pajau2-dados.js').write_text("// Gerado por ferramentas/gerar_pajau3.py. Não edite à mão.\n'use strict';\nconst PJ2={d:%d,crava:%s,graus:%s,a:%s,src:'data:image/png;base64,%s'};\n" % (DEN, CRAVA, json.dumps(GRAUS), json.dumps(D, separators=(',', ':')), base64.b64encode(b.getvalue()).decode())); print(folha.size, len(b.getvalue())//1024, 'KB', len(Q), 'quadros')
if __name__ == '__main__': salva()
