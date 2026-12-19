#!/usr/bin/env python3
"""Pajau novo: recorta a folha de referência do usuário e anima como boneco articulado.

python3 ferramentas/gerar_pajau2.py   lê assets/personagens/pajau2/referencia.png; grava assets/gerados/pajau2.png e jogo/js/pajau2-dados.js
Cada quadro tem o dobro de pontos da tela base. Coordenadas das peças: as da própria referência.
"""
import base64, io, json, math
from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw
RAIZ = Path(__file__).resolve().parent.parent
K = 114/290; CW, CH, PX, PY = 340, 190, 170, 176            # escala, quadro, pé do quadro
rad = math.radians
def recorta():
    im = Image.open(RAIZ/'assets/personagens/pajau2/referencia.png').convert('RGB'); W, H = im.size; p = im.load(); bg = p[5, 5]; v = bytearray(W*H); q = deque()
    for x in range(W): q += [(x, 0), (x, H-1)]
    for y in range(H): q += [(0, y), (W-1, y)]
    for x, y in q: v[y*W+x] = 1
    while q:
        x, y = q.popleft()
        for X, Y in ((x+1, y), (x-1, y), (x, y+1), (x, y-1)):
            if 0 <= X < W and 0 <= Y < H and not v[Y*W+X] and max(abs(p[X, Y][i]-bg[i]) for i in range(3)) <= 6: v[Y*W+X] = 1; q.append((X, Y))
    r = im.convert('RGBA'); R = r.load()
    for y in range(H):
        for x in range(W):
            if v[y*W+x]: R[x, y] = (0, 0, 0, 0)
    return r
F = recorta()
def filtra(b, f):
    """recorte b da folha, só com os pontos em que f(x, y, cor) vale"""
    o = Image.new('RGBA', F.size); s, d = F.load(), o.load()
    for y in range(b[1], b[3]):
        for x in range(b[0], b[2]):
            c = s[x, y]
            if c[3] and f(x, y, c): d[x, y] = c
    return o.crop(b), b
def poli(pts):
    m = Image.new('L', F.size); ImageDraw.Draw(m).polygon(pts, fill=1); L = m.load(); return lambda x, y, c=0: L[x, y] == 1
def perto(pts, r):
    def f(x, y):
        for (a, b), (c, d) in zip(pts, pts[1:]):
            t = max(0, min(1, ((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)))
            if math.hypot(x-a-(c-a)*t, y-b-(d-b)*t) < r: return True
        return False
    return f
# ---------- peças
lam = perto([(142, 234), (100, 266), (60, 304), (30, 320)], 10); grd = poli([(120, 214), (136, 226), (150, 232), (148, 244), (118, 240)])
EM_PE = filtra((20, 55, 270, 362), lambda x, y, c: not ((lam(x, y) or grd(x, y)) and not (c[0] > c[1]*1.9 and c[0] > 60)) and (x > 112))
def perna_r(x, y):
    if x < 712: return y > 283
    if x < 815: return y > 294-(x-710)*.62
    return y > (228 if x < 865 else 248)
braco_f = poli([(866, 178), (900, 178), (900, 205), (940, 205), (940, 250), (880, 250), (862, 225)])
braco_t = poli([(705, 140), (812, 136), (822, 168), (770, 178), (706, 200)])
CORPO_R = filtra((655, 115, 945, 365), lambda x, y, c: not perna_r(x, y) and not (braco_f(x, y) and y > 206) and not (braco_t(x, y) and x < 800))
BF = filtra((850, 170, 945, 255), lambda x, y, c: braco_f(x, y)); BT = filtra((700, 130, 830, 205), lambda x, y, c: braco_t(x, y) and x > 752)
ante = poli([(490, 528), (514, 528), (528, 556), (566, 596), (566, 624), (536, 622), (500, 586), (484, 562)])
CORPO_S = filtra((325, 470, 600, 712), lambda x, y, c: not (ante(x, y) and (x > 512 or y > 566)) and not (x > 536 and y < 660) and not (x < 436 and 562 < y < 578) and not (x > 560 and y < 690))
BRACO = filtra((480, 520, 570, 628), lambda x, y, c: ante(x, y) and x+y*.0 < 553)
pc, pn, pb = poli([(452, 588), (488, 578), (532, 608), (533, 640), (502, 642), (466, 628)]), poli([(498, 620), (534, 620), (531, 688), (511, 688), (500, 650)]), poli([(506, 680), (534, 678), (560, 694), (560, 708), (506, 708)])
COXA = filtra((440, 570, 540, 650), lambda x, y, c: pc(x, y) and not c[0] > c[1]*1.6); CANELA = filtra((490, 612, 540, 694), lambda x, y, c: pn(x, y)); BOTA = filtra((500, 672, 564, 710), lambda x, y, c: pb(x, y))
bai = poli([(20, 560), (100, 560), (152, 572), (152, 592), (110, 622), (20, 650)])
BAIXO = filtra((25, 455, 285, 712), lambda x, y, c: not bai(x, y))
JOELHO = filtra((1070, 535, 1235, 706), lambda x, y, c: not (x > 1172 and y > 620 and c[0]-c[1] > 18) and not (x > 1216 and y > 560) and not (y > 600 and x < 1092+(y-600)*.3) and not (c[0] > c[1]*1.9 and c[0] > 90 and (y > 640 or x < 1088)) and not (x < 1100 and y > 596 and y > 590-(x-1100)*4) and not (x < 1096 and y > 590))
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
        a, b = rad(coxa), rad(coxa-joelho); J = (q[0]+math.sin(a)*60, q[1]+math.cos(a)*60); T = (J[0]+math.sin(b)*58, J[1]+math.cos(b)*58); pe = max(-34, min(28, (coxa-joelho)*.55))
        s.poe(COXA, (472, 594), q, -(coxa-50), esc); s.poe(BOTA, (520, 686), T, -pe, esc); s.poe(CANELA, (518, 630), J, -(coxa-joelho-1), esc); return T[1]+20*math.cos(rad(pe))+max(0, math.sin(rad(-pe)))*34
    def bainha(s, em, ang, L=262):
        a = rad(ang); P = [(s.o[0]+em[0]+math.cos(a)*i, s.o[1]+em[1]+math.sin(a)*i) for i in range(0, 60, 3)]      # sem bainha (usuário, 2026-12-19): só marca a cintura, onde vai o pano
        s.m['s'], s.m['b'] = P[0], P[12]
    def cabo(s, *a): pass                                  # a espada surge do nada no golpe; parado, as mãos ficam livres
    def marca(s, n, em): s.m[n] = (s.o[0]+em[0], s.o[1]+em[1])
    def gira(s, ang):
        c = (s.o[0], s.o[1]-130); s.im = s.im.rotate(-ang, Image.BICUBIC, center=c); a = rad(ang)
        for k, (x, y) in s.m.items(): X, Y = x-c[0], y-c[1]; s.m[k] = (c[0]+X*math.cos(a)-Y*math.sin(a), c[1]+X*math.sin(a)+Y*math.cos(a))
    def fecha(s, chao=0., dx=0.):
        """chao: y da sola; o quadro sai com ela na linha do pé"""
        w, hh = CW/K, CH/K; x0 = s.o[0]+dx-PX/K; y0 = s.o[1]+chao-PY/K; t = s.im.convert('RGBa').transform((CW*4, CH*4), Image.AFFINE, (w/CW/4, 0, x0, 0, hh/CH/4, y0), Image.BILINEAR).resize((CW, CH), Image.BOX).convert('RGBA')
        al = t.getchannel('A').point(lambda v: 255 if v > 120 else 0); c = Image.eval(t.convert('RGB'), lambda v: min(255, int(v*1.10+(5 if v > 14 else 0)))).convert('RGBA'); c.putalpha(al)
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
for i in range(6):                                                        # parado: respira, casaco e cabelo mexem
    q = Quadro(); r = math.sin(i/6*TAU); q.bainha((-22, -158), 154); q.poe(EM_PE, (190, 355), (0, 0), onda=onda(i/6*TAU, 176, 205, 5)); q.cabo((14, -176), 154); q.marca('c', (12, -262)); q.marca('m', (-48, -135)); q.marca('o', (-35, -215)); q.marca('p', (8, -240)); q.marca('q', (-5, -160)); add('Idle', q.fecha())
CX = [34, 18, -4, -24, -34, -14, 24, 52]; JO = [8, 22, 12, 8, 34, 92, 104, 62]
def corre(i, n, coxas, joelhos, inc=0., ar=0., am=1., bal=26, alc=9, vira=0):
    q = Quadro(); H = (0, -150); j = (i+n//2) % n; inc0 = inc; f = i/n*TAU
    y = [q.perna((-6, H[1]), coxas[j]*am, joelhos[j]*am, .62)]
    q.bainha((-30, H[1]-22), 168+vira*.4); T = Quadro(); T.o = q.o
    a = math.cos(f)*bal; T.poe(BT, (818, 158), (6, -238), -a*.7-8, .8); T.poe(CORPO_R, (812, 248), H, 0, onda=onda(f*1, 800, 0, alc, .03, True)); T.poe(BF, (874, 202), (62, -196), a)
    T.im = T.im.rotate(-vira, Image.BICUBIC, center=(T.o[0], T.o[1]+H[1])); y.append(q.perna((4, H[1]), coxas[i], joelhos[i])); q.im.alpha_composite(T.im); q.cabo((6, H[1]-30), 168+vira*.4)
    c, s = math.cos(rad(vira)), math.sin(rad(vira)); R = lambda p: (p[0]*c-(p[1]-H[1])*s, H[1]+p[0]*s+(p[1]-H[1])*c)
    q.marca('c', R((104, -236))); q.marca('m', R((-40, -240))); q.marca('o', R((40, -232))); q.marca('p', R((80, -232))); q.marca('q', (-6, -150)); return q.fecha(max(y)+ar)
for i in range(8): add('Run', corre(i, 8, CX, JO, ar=(0, 2, 0, 12, 0, 2, 0, 12)[i], vira=8))
for i in range(8): add('Manca', corre(i, 8, [20, 12, 0, -14, -20, -8, 8, 22], [6, 14, 8, 6, 22, 48, 46, 22], vira=-26, bal=10, alc=3))
for i in range(2): add('Jump', corre(0, 2, [66, -6], [96, 44], ar=8, vira=-14, bal=14+i*8, alc=6+i*4)); 
for i in range(2): add('Fall', corre(0, 2, [30, -18], [44, 30], ar=8, vira=-20, bal=-34-i*8, alc=12+i*5))
GRAUS = list(range(-135, 91, 15))
for g in GRAUS:                                                           # golpe: o braço segue a lâmina
    q = Quadro(); q.bainha((-40, -142), 176); q.poe(CORPO_S, (445, 704), (0, 0)); a = rad(g); q.poe(BRACO, (500, 540), (55, -164), g-50); L = 92; q.marca('m', (55+math.cos(a)*L, -164+math.sin(a)*L)); q.marca('o', (55, -164)); q.marca('c', (74, -190)); q.marca('p', (50, -180)); q.marca('q', (0, -130)); add('Golpe', q.fecha(0, -20))
for i in range(4): q = Quadro(); q.poe(BAIXO, (170, 704), (0, 0), onda=onda(i/4*TAU, 215, 600, 4)); q.marca('m', (18, -142)); q.marca('s', (-20, -134)); q.marca('b', (-60, -116)); q.marca('o', (-30, -190)); q.marca('c', (42, -206)); q.marca('p', (25, -190)); q.marca('q', (0, -130)); add('Base', q.fecha())
def pe(g, dy=0): q = Quadro(); q.bainha((-22, -158), 154); q.poe(EM_PE, (190, 355), (0, 0)); q.cabo((14, -176), 154); q.marca('c', (12, -262)); q.marca('m', (-48, -135)); q.marca('o', (-35, -215)); q.marca('p', (8, -240)); q.marca('q', (-5, -160)); q.gira(g); return q
for g in (-14, -20, -16, -8): add('Take Hit', pe(g).fecha(8 if g < -15 else 4))
def joelho(dy=0, g=0): q = Quadro(); q.bainha((-30, -70), 172); q.poe(JOELHO, (1150, 702), (0, dy)); q.marca('c', (58, -128)); q.marca('m', (-55, -100)); q.marca('o', (-20, -130)); q.marca('p', (40, -120)); q.marca('q', (0, -50)); q.gira(g) if g else None; return q
for i in range(3): add('Ajoelha', joelho(i-1).fecha())
for d, g in ((4, -12), (6, -24)): add('Death', pe(g).fecha(d))
for i in range(2): add('Death', joelho().fecha())
for g, c in ((-50, 30), (-84, -70), (-88, -82)): add('Death', pe(g).fecha(c))
def salva():
    n = max(len(v) for v in A.values()); folha = Image.new('RGBA', (CW*n, CH*len(A))); D = {}
    for l, (k, v) in enumerate(A.items()):
        D[k] = {'l': l, 'q': [m for _, m in v]}
        for i, (im, _) in enumerate(v): folha.paste(im, (i*CW, l*CH))
    p = folha.quantize(220, method=Image.Quantize.FASTOCTREE, dither=0); b = io.BytesIO(); p.save(b, 'PNG', optimize=True); (RAIZ/'assets/gerados/pajau2.png').write_bytes(b.getvalue())
    (RAIZ/'jogo/js/pajau2-dados.js').write_text("// Gerado por ferramentas/gerar_pajau2.py. Não edite à mão.\n'use strict';\nconst PJ2={w:%d,h:%d,x:%d,y:%d,graus:%s,a:%s,src:'data:image/png;base64,%s'};\n" % (CW, CH, PX, PY, json.dumps(GRAUS), json.dumps(D, separators=(',', ':')), base64.b64encode(b.getvalue()).decode())); print(folha.size, len(b.getvalue())//1024, 'KB', {k: len(v) for k, v in A.items()})
if __name__ == '__main__': salva()
