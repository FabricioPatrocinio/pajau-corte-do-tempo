#!/usr/bin/env python3
"""Cenário do capítulo 1 e da estrada do 2: cemitério de hoje em campo aberto do Piauí (regra do mundo em docs/00).
python3 ferramentas/gerar_cenario1.py   lê assets/terceiros/ansimuz-natureza; grava jogo/js/cenario1-dados.js
As peças saem na cor da tarde. A noite é feita no jogo (multiplicando), menos 'montes' e 'colinas', que já saem de noite."""
import base64, io, json, math, random, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter
RAIZ = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(RAIZ/'ferramentas/esbocos')); import campo_piaui as C
N, T = C.N, C.T; HZ, mis, grao = C.HZ, C.mis, C.grao; NOITE = (84, 78, 132)
def vazio(w, h): return Image.new('RGBA', (w, h))
def corta(m): return m.crop(m.getbbox())
def dobra(im):
    """Scale2x: o dobro de pontos sem virar bloco"""
    w, h = im.size; s = im.load(); o = vazio(w*2, h*2); d = o.load(); P = lambda x, y: s[min(w-1, max(0, x)), min(h-1, max(0, y))]
    for y in range(h):
        for x in range(w):
            p, A, B, L, E = s[x, y], P(x, y-1), P(x+1, y), P(x-1, y), P(x, y+1); d[x*2, y*2] = A if L == A and L != E and A != B else p; d[x*2+1, y*2] = B if A == B and A != L and B != E else p; d[x*2, y*2+1] = L if E == L and E != B and L != A else p; d[x*2+1, y*2+1] = E if B == E and B != A and E != L else p
    return o
def noite(m, c=NOITE): a = m.getchannel('A'); r = ImageChops.multiply(m.convert('RGB'), Image.new('RGB', m.size, c)).convert('RGBA'); r.putalpha(a); return r
P = {}
# ---------- árvores: cajueiro, árvore velha de raiz, carnaúba
P['caju'] = dobra(N.tinge(C.CAJU, (24, 20, 28), (206, 168, 96), .5, 1.15)); P['carn'] = dobra(N.tinge(C.CARN, (26, 20, 30), (206, 164, 96), .5, 1.15))
velha = N.tinge(corta(Image.open(T.NAT/'arvore.png').convert('RGBA').crop((0, 0, 208, 234))), (22, 13, 26), (232, 142, 92), .55, 1.2); P['velha'] = dobra(velha)
tr = N.tinge(Image.open(T.NAT/'arvore.png').convert('RGBA').crop((85, 128, 107, 180)), (22, 13, 26), (232, 142, 92), .55, 1.2); P['tronco'] = dobra(tr)
# ---------- chão: barro seco e capim amarelado. Linha 22 (44 em pontos) é onde se pisa
ch = vazio(128, 96); t = N.tinge(N.x2(Image.open(T.NAT/'terra.png').convert('RGBA').crop((224, 4, 288, 64))), (44, 24, 28), (204, 124, 88), .85, 1.6); p = t.load()
for b in range(t.height):
    for a in range(t.width): k = 1-.94*min(1, b/58)**1.15; c = p[a, b]; p[a, b] = (int(c[0]*k), int(c[1]*k), int(c[2]*k), 255 if c[3] > 99 else 0)
ImageDraw.Draw(ch).rectangle((0, 56, 127, 95), fill=(13, 8, 12, 255)); ch.alpha_composite(t.crop((0, 0, 128, 56)), (0, 40)); s = vazio(64, 48); C.capim(s, 23, 118, 2, 6, 12, x1=64); ch.alpha_composite(N.x2(s)); P['chao'] = ch
# ---------- túmulos, cruzes, mato
def peca(w, h, f, pe=0): m = vazio(w, h); f(m); return N.x2(corta(m))
P['tuma'] = peca(70, 60, lambda m: C.tumba(m, 8, 50, 42, 13, (178, 196, 206), 1, (176, 70, 92))); P['tumb'] = peca(70, 60, lambda m: C.tumba(m, 8, 50, 38, 10, (206, 198, 186), 5, (206, 160, 80))); P['tumc'] = peca(70, 60, lambda m: C.tumba(m, 8, 50, 34, 11, (196, 178, 150), 9))
P['cruz'] = peca(40, 50, lambda m: C.cruz(m, 16, 40, 23, (96, 70, 58), 2, torta=.12))
def dele(m):
    C.cruz(m, 18, 44, 29, (128, 92, 68), 2, torta=-.1); d = ImageDraw.Draw(m); d.rectangle((14, 22, 24, 26), fill=(196, 184, 168)); d.line((14, 26, 24, 26), fill=(120, 104, 98))
    for x in range(16, 23, 2): d.point((x, 24), fill=(52, 40, 46))                        # plaquinha com o nome, pequena demais para ler
P['dele'] = peca(44, 50, dele)
P['tufo'] = peca(40, 30, lambda m: C.capim(m, 26, 46, 4, 14, 3, 10, 30)); P['moita'] = peca(60, 44, lambda m: (C.capim(m, 40, 120, 6, 20, 5, 12, 48, cor=((44, 48, 40), (74, 78, 48), (112, 104, 58), (150, 122, 66)))))
def cupim(m):                                             # cupinzeiro, comum no campo
    p = m.load()
    for y in range(8, 40):
        l = 3+(y-8)**.8*.75+1.2*math.sin(y*.7)
        for x in range(int(24-l), int(24+l)): k = (x-24)/l; v = 1.1-.45*abs(k+.1)-.25*grao(x, y)+(.3 if k > .75 else 0); p[x, y] = (int(150*v), int(96*v), int(74*v), 255)
P['cupim'] = peca(48, 44, cupim)
def cerca(m, w=68):
    d = ImageDraw.Draw(m)
    for q in (6, 13): d.line((0, 34-q-2, w, 34-q-2), fill=(96, 72, 70))
    for i, x in enumerate((3, 20, 37, 54)): a = 19+i*5 % 4; d.rectangle((x, 34-a, x+1, 34), fill=(66, 46, 46)); d.point((x+1, 34-a), fill=(226, 160, 104))
P['cerca'] = peca(68, 40, cerca)
# ---------- a cova: boca atrás do corpo, monte de terra na frente
Y, CX = 80, 100; co = vazio(200, 140); ImageDraw.Draw(co).ellipse((CX-46, Y-6, CX+46, Y+18), fill=(9, 6, 14, 255)); P['covat'] = co.crop((50, 60, 150, 110))
fr = vazio(200, 140); tt = t; perf = lambda x: -20*math.exp(-((x-CX+66)/24)**2)-12*math.exp(-((x-CX-64)/24)**2)
for x in range(200):
    e = min(1, (100-abs(x-CX))/30); y0 = round((Y+perf(x)*min(1, e))/2)*2
    q_ = tt.crop((x % 128, 0, x % 128+1, 44)); f_ = e*e*(3-2*e); q_.putalpha(q_.getchannel('A').point(lambda v: int(v*f_))); fr.alpha_composite(q_, (x, y0-2))      # as pontas somem na terra
m = fr.getchannel('A'); d = ImageDraw.Draw(m); d.polygon([(CX-44, 0), *[(CX-44+i*2, Y+2+round(9*math.sin(i/44*math.pi)+2*math.sin(i*.9))) for i in range(45)], (CX+44, 0)], fill=0); fr.putalpha(m); P['covaf'] = fr.crop((0, 46, 200, 124))
# ---------- planos de longe
def longe(w, sol):
    m = vazio(w, 270); p = m.load(); d = ImageDraw.Draw(m); n = N.ruido(w, 1, 60, 1, 5).load(); g = N.ruido(w, 270, w//8, 90, 8).load(); s = lambda a, b, x: max(0, min(1, (x-a)/(b-a)))
    ve = N.ruido(w, 270, w//30, 60, 21).load()             # camadas de pedra, deitadas
    for x in range(w):
        a = 24*s(60, 92, x)*(1-s(196, 236, x))+17*s(380, 410, x)*(1-s(500, 540, x))+3*n[x, 0]/255; b = 9*s(0, 30, x)*(1-s(96, 130, x))+11*s(268, 300, x)*(1-s(352, 400, x))+3*n[w-1-x, 0]/255
        for k, cor, luz in ((a, (98, 58, 92), (150, 84, 96)), (b, (74, 46, 78), (126, 74, 84))):
            for y in range(HZ-int(k), HZ): u = (y-HZ+k)/max(1, k); p[x, y] = (luz if u < .12 or (u < .62 and ve[x, y] > 150+70*u) else cor)+(255,)
        for y in range(HZ, 270):
            u = (y-HZ)/39; base = mis(mis((196, 120, 84), (112, 78, 58), min(1, u*1.1)), (236, 158, 88), max(0, 1-abs(x-sol)/150)*(1-min(1, u))*.8); q = g[x, y]/255+(grao(x, y)-.5)*.5; f = .66 if q < .36 else 1.16 if q > .7 else .9; p[x, y] = tuple(min(255, int(v*f)) for v in base)+(255,)
    campo = m.crop((0, HZ, w, 270)).filter(ImageFilter.ModeFilter(3)); m.paste(campo, (0, HZ)); d = ImageDraw.Draw(m)      # tira o grão solto do capim
    r = random.Random(4)
    for _ in range(w//10): x = r.randrange(w); y = HZ+int(r.random()**2*18); a = 2+(y-HZ)//4; d.ellipse((x-a, y-a, x+a, y+1), fill=mis((104, 62, 80), (58, 50, 48), (y-HZ)/18))
    for x, k, y in ((32, .2, 181), (44, .24, 182), (52, .19, 180), (150, .22, 181), (262, .18, 180), (270, .23, 182), (286, .2, 181), (404, .26, 184), (470, .22, 182)): C.pe(m, C.sil(C.red(C.CARN, k), (70, 44, 70), .72), x, y)
    return m
fios = []
def meio(w):
    """cerca, postes e carnaúbas do meio: só o que fica em pé, com o capim do pé"""
    m = vazio(w, 270); d = ImageDraw.Draw(m); fio = (52, 34, 56); px = [w*i//4+30 for i in range(4)]
    for i, x in enumerate(px):
        a = 58; y = 206; d.rectangle((x, y-a, x+1, y), fill=(60, 42, 60)); d.line((x-6, y-a+1, x+7, y-a+1), fill=(60, 42, 60)); x2 = px[i+1] if i < 3 else w+30
        fios.append((x, x2, y-a))
    for i, x in enumerate(range(0, w, 17)):
        y = 200; a = 11+i*5 % 4; b = (-1, 0, 0, 1)[i*7 % 4]
        for j in range(a): X = x+(b if j > a*.5 else 0); d.rectangle((X, y-j, X+1, y-j), fill=(58, 40, 44))
        d.point((x+1, y-a+1), fill=(226, 160, 104))
        for q in (4, 8): d.line((x+1, y-q, x+17, y-q), fill=(92, 62, 62))
    C.capim(m, 203, w, 2, 5, 9, x1=w); C.pe(m, C.sil(C.red(C.CARN, .62), (54, 36, 50), .4), w*5//8, 208); C.pe(m, C.sil(C.red(C.CAJU, .4), (54, 36, 50), .4), w//5, 207); return m
def jpg(m, w, h, b): return m
lg = longe(540, 334); P2 = {'longe': lg.crop((0, 128, 540, 270)), 'meio': meio(612).crop((0, 100, 612, 216))}
def liso(m, n=2):
    """o fundo tem um quarto dos pontos: tira os grãos soltos e amplia seguindo os contornos, sem virar bloco"""
    for _ in range(n): m = dobra(m)
    return m
P2 = {'longe': liso(P2['longe']), 'meio': liso(P2['meio'])}
d = ImageDraw.Draw(P2['meio'])                              # os fios da rede, finos, desenhados já no tamanho final
for x, x2, y in fios:
    for e in (-5, 6):
        L = [((x+e+(x2-x)*k/60)*4, (y-100+math.sin(k/60*math.pi)*9)*4) for k in range(61)]
        for desl in (0, -612*4): d.line([(a+desl, b) for a, b in L], fill=(52, 34, 56, 255), width=2)
def ceu(w, h, sx, sy, sem=11):
    """fumaça rasgada com o sol por trás, em cor contínua: nada de pontilhado"""
    o = Image.new('RGB', (w, h)); p = o.load(); n = [N.ruido(w, h, a, b, sem+i).load() for i, (a, b) in enumerate(((7, 22), (16, 60), (46, 110), (120, 260)))]; R_ = N.RAMPA; T_ = len(R_)-1
    for y in range(h):
        for x in range(w):
            d = math.hypot((x-sx)*.62, (y-sy)*1.25); q = (n[0][x, y]*.47+n[1][x, y]*.32+n[2][x, y]*.15+n[3][x, y]*.06)/255
            v = .9*math.exp(-d/(h*.36)); nuv = max(0, min(1, (q-.47)*6)); borda = max(0, 1-abs(q-.475)*18); v = v*(1-.62*nuv)+.07+borda*.2*math.exp(-d/(h*.5)); v = max(0, min(.999, v))*T_; i = int(v); c = mis(R_[i], R_[i+1], v-i)
            g_ = .7*max(0, 1-math.hypot(x-sx, y-sy)/(h*.56))**2; p[x, y] = tuple(255-int((255-a)*(255-e*g_)/255) for a, e in zip(c, (190, 96, 60)))
    return o
b_ = io.BytesIO(); ceu(960, 540, 668, 292).save(b_, 'JPEG', quality=91, subsampling=0); CEU = base64.b64encode(b_.getvalue()).decode(); print('céu', len(CEU)//1024, 'KB')
P['montes'] = noite(N.x2(lg.crop((0, 128, 480, 270)))); P['colinas'] = noite(N.x2(meio(476).crop((0, 100, 476, 216))), (74, 68, 116))
def atlas(P, W):
    x = y = h = 0; pos = {}
    for n, i in sorted(P.items(), key=lambda k: -k[1].height):
        if x+i.width > W: x = 0; y += h+2; h = 0
        pos[n] = [x, y, i.width, i.height]; x += i.width+2; h = max(h, i.height)
    A = vazio(W, y+h)
    for n, (a, b, _, _) in pos.items(): A.paste(P[n], (a, b))
    b = io.BytesIO(); A.quantize(240, method=Image.Quantize.FASTOCTREE, dither=0).save(b, 'PNG', optimize=True); print(A.size, len(b.getvalue())//1024, 'KB'); return pos, base64.b64encode(b.getvalue()).decode(), A
a, b = atlas(P, 1400), atlas(P2, 2460); J = lambda o: json.dumps(o, separators=(',', ':'))
(RAIZ/'jogo/js/cenario1-dados.js').write_text("// Gerado por ferramentas/gerar_cenario1.py. Árvores e terra: Luis Zuno (ansimuz), uso livre. CN1 em pontos (dobro); CT1 = fundo da tarde, 4 pontos por unidade; ceu = imagem lisa.\n'use strict';\nconst CN1={p:%s,src:'data:image/png;base64,%s'},CT1={p:%s,src:'data:image/png;base64,%s',ceu:'data:image/jpeg;base64,%s'};\n" % (J(a[0]), a[1], J(b[0]), b[1], CEU))
if len(sys.argv) > 1: F = Image.new('RGB', (1400, a[2].height+b[2].height), (90, 90, 110)); F.paste(a[2], (0, 0), a[2]); F.paste(b[2], (0, a[2].height), b[2]); F.save(sys.argv[1])
