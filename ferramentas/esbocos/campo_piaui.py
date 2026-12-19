#!/usr/bin/env python3
"""Esboço parado: a saída do túmulo num cemitério de hoje, em campo aberto do Piauí (usuário, 2026-12-19).
python3 ferramentas/esbocos/campo_piaui.py  grava docs/conceitos/saida-do-tumulo.png"""
import math, random, sys
from PIL import Image, ImageDraw
sys.path.insert(0, __file__.rsplit('/', 1)[0]); import abertura_nova as N, tumulo as T
w, h = 480, 270; HZ, Y, CX = 176, 215, 235                   # horizonte, chão e cova, em pontos grandes
AR = Image.open(T.NAT/'arvores-campo.png').convert('RGBA')
def peca(x0, x1): m = AR.crop((x0, 0, x1, AR.height)); return m.crop(m.getbbox())
CAJU, CARN = peca(21, 132), peca(237, 308)
def mis(a, b, t): return tuple(int(p+(q-p)*t) for p, q in zip(a, b))
def sil(m, cor, k): """some na distância""" ; a = m.getchannel('A'); r = Image.blend(m.convert('RGB'), Image.new('RGB', m.size, cor), k).convert('RGBA'); r.putalpha(a); return r
def red(m, k): a = m.convert('RGBa').resize((max(1, round(m.width*k)), max(1, round(m.height*k))), Image.BOX).convert('RGBA'); a.putalpha(a.getchannel('A').point(lambda v: 255 if v > 100 else 0)); return a
def pe(C, m, x, y): N.poe(C, m, x-m.width//2, y-m.height)
def grao(x, y, s=0): return ((x*73856093 ^ y*19349663 ^ s*83492791) >> 5) % 1000/1000
def bloco(C, x0, y0, x1, y1, cor, luz=1., s=1):
    """cimento pintado: grão, escorrido de chuva, pé sujo de terra"""
    p = C.load()
    for x in range(x0, x1):
        esc = grao(x//2, 7, s)
        for y in range(y0, y1):
            t = (y-y0)/max(1, y1-y0); k = luz*(1-.1*grao(x, y, s)-(.24*(1-t) if esc > .72 else 0)); c = tuple(int(v*k) for v in cor)
            if t > .72 and grao(x, y, s+3) < (t-.6)*1.6: c = mis(c, (92, 60, 52), .6)
            p[x, y] = c+(255,)
def cruz(C, x, y, alt, cor, g=2, braco=.3, torta=0):
    d = ImageDraw.Draw(C); b = round(alt*.22); yb = y-round(alt*.68); X = lambda yy: x+round((y-yy)*torta)
    for yy in range(y-alt, y): d.rectangle((X(yy), yy, X(yy)+g-1, yy), fill=cor); d.point((X(yy)+g-1, yy), fill=mis(cor, N.OURO, .6))
    for xx in range(-b, b+g): yy = yb+round(xx*torta); d.rectangle((X(yb)+xx, yy, X(yb)+xx, yy+g-1), fill=cor); d.point((X(yb)+xx, yy), fill=mis(cor, N.OURO, .6))
def tumba(C, x, y, larg, alt, cor, s=1, flor=None):
    """túmulo de cimento: base, tampa, cabeceira com cruz, flor velha e vela"""
    bloco(C, x-2, y-3, x+larg+2, y+1, tuple(int(v*.7) for v in cor), .8, s); bloco(C, x, y-alt, x+larg, y-3, cor, .68, s); bloco(C, x-1, y-alt-2, x+larg+1, y-alt, cor, 1.06, s); bloco(C, x+1, y-alt-11, x+10, y-alt-2, cor, .8, s+4); bloco(C, x, y-alt-13, x+11, y-alt-11, cor, 1.08, s); cruz(C, x+4, y-alt-13, 12, tuple(int(v*.85) for v in cor))
    d = ImageDraw.Draw(C)
    for yy in range(y-alt-13, y-3): d.point((x+larg-1 if yy > y-alt-2 else x+10, yy), fill=mis(cor, N.OURO, .7))
    if flor:
        fx = x+larg-9
        for i in range(7): d.point((fx+int(grao(i, 1, s)*7), y-alt-3-int(grao(i, 2, s)*4)), fill=flor if i % 3 else (70, 84, 52))
        d.rectangle((fx-6, y-alt-5, fx-5, y-alt-3), fill=(196, 184, 168))
def capim(C, y, n, hmin, hmax, sem, x0=0, x1=w, fora=None, cor=((62, 48, 40), (122, 92, 52), (186, 140, 70))):
    r = random.Random(sem); d = ImageDraw.Draw(C)
    for _ in range(n):
        x = r.randrange(x0, x1)
        if fora and fora(x): continue
        yy = y(x) if callable(y) else y; a = r.randint(hmin, hmax); v = r.choice((-1, 0, 0, 1)); c = r.choice(cor)
        for i in range(a): d.point((x+(v if i > a*.55 else 0), yy-i), fill=mis(c, N.OURO, .35) if i == a-1 else c)
def fundo():
    C = N.ceu(668, 292, 40, .98, hz=340, sem=11); N.brilho(C, 668, 292, 330, (190, 96, 60), .7); C = C.resize((w, h), 0); p = C.load(); d = ImageDraw.Draw(C)
    n = N.ruido(w, 1, 60, 1, 5).load(); g = N.ruido(w, h, 60, 90, 8).load()
    s = lambda a, b, x: max(0, min(1, (x-a)/(b-a)))
    for x in range(w):                                     # morros baixos de topo reto
        a = 24*s(60, 92, x)*(1-s(196, 236, x))+17*s(380, 410, x)+3*n[x, 0]/255; b = 9*s(0, 30, x)*(1-s(96, 130, x))+11*s(268, 300, x)*(1-s(352, 400, x))+3*n[w-1-x, 0]/255
        for k, cor, luz in ((a, (98, 58, 92), (150, 84, 96)), (b, (74, 46, 78), (126, 74, 84))):
            for y in range(HZ-int(k), HZ): t = (y-HZ+k)/max(1, k); p[x, y] = (luz if t < .12 or (t < .5 and grao(x//2, y//3) > .72) else cor)+(255,)
    for y in range(HZ, h):                                 # campo aberto: capim seco, dourado perto do sol
        t = (y-HZ)/(Y-HZ)
        for x in range(w):
            base = mis(mis((196, 120, 84), (112, 78, 58), min(1, t*1.1)), (236, 158, 88), max(0, 1-abs(x-334)/150)*(1-min(1, t))*.8); q = g[(x+y*7) % w, y]/255+(grao(x, y)-.5)*.5
            f = .66 if q < .36 else 1.16 if q > .7 else .9; p[x, y] = tuple(min(255, int(v*f)) for v in base)+(255,)
    r = random.Random(4)
    for _ in range(46):                                    # moitas ao longe
        x = r.randrange(w); y = HZ+int(r.random()**2*18); a = 2+(y-HZ)//4; d.ellipse((x-a, y-a, x+a, y+1), fill=mis((104, 62, 80), (58, 50, 48), (y-HZ)/18))
    for x, k, y in ((32, .2, 181), (44, .24, 182), (52, .19, 180), (150, .22, 181), (262, .18, 180), (270, .23, 182), (286, .2, 181), (388, .3, 185), (404, .26, 184)): pe(C, sil(red(CARN, k), (70, 44, 70), .72), x, y)
    ps = [(438, 206, 62), (372, 193, 40), (330, 186, 26), (303, 182, 17), (285, 180, 11)]                        # postes de luz sumindo no campo
    for (x, y, a), (x2, y2, a2) in zip(ps, ps[1:]):
        for e in (-1, 1):
            for i in range(41): u = i/40; xx = x+e*a*.09+(x2+e*a2*.09-x-e*a*.09)*u; yy = (y-a)+(y2-a2-y+a)*u+math.sin(u*math.pi)*a*.12; d.point((round(xx), round(yy)), fill=(52, 34, 56))
    for x, y, a in ps: d.rectangle((x, y-a, x+(1 if a > 30 else 0), y), fill=(60, 42, 60)); d.line((x-a*.1, y-a+1, x+a*.1+1, y-a+1), fill=(60, 42, 60))
    for i, x in enumerate(range(-4, w, 17)):               # cerca de estaca e arame
        y = 199+round(2*math.sin(x/60)); a = 11+i*5 % 4; t = (-1, 0, 0, 1)[i*7 % 4]
        for j in range(a): d.rectangle((x+(t if j > a*.5 else 0), y-j, x+1+(t if j > a*.5 else 0), y-j), fill=(58, 40, 44)); 
        d.point((x+1, y-a+1), fill=(226, 160, 104))
        for q in (4, 8): d.line((x+1, y-q, x+17, 199+round(2*math.sin((x+17)/60))-q), fill=(92, 62, 62))
    capim(C, 202, 500, 2, 5, 9); pe(C, sil(red(CARN, .72), (54, 36, 50), .4), 398, 210); return C
def cena(passo):
    C = fundo(); c = N.tinge(CAJU, (24, 20, 28), (214, 176, 100), .5, 1.2); pe(C, c.resize((round(c.width*1.25), round(c.height*1.25)), 0), 118, Y+2)
    tumba(C, 158, Y+1, 42, 13, (178, 196, 206), 1, (176, 70, 92)); tumba(C, 306, Y+1, 40, 10, (206, 198, 186), 5, (206, 160, 80)); cruz(C, 366, Y+1, 22, (96, 70, 58), 2, torta=.12); tumba(C, 60, Y+1, 36, 11, (200, 186, 160), 9)
    capim(C, Y+2, 420, 2, 7, 3, fora=lambda x: abs(x-CX) < 46); cruz(C, 211, Y-2, 27, (122, 88, 66), 2, torta=-.1)     # a cruz dele: madeira nova, sem nome
    C = C.resize((N.W, N.H), 0); d = ImageDraw.Draw(C); cx, y0 = CX*2, Y*2; d.ellipse((cx-46, y0-6, cx+46, y0+18), fill=(9, 6, 14))
    G = Image.new('RGBA', C.size); T.N.CEM; solo(G); m = G.getchannel('A'); dm = ImageDraw.Draw(m); b = [(cx-44+i*2, y0+2+round(9*math.sin(i/44*math.pi)+2*math.sin(i*.9))) for i in range(45)]; dm.polygon([(cx-44, 0), *b, (cx+44, 0)], fill=0); G.putalpha(m)
    T.corpo(C, G, passo); N.cinza(C, 40, 3); return C.convert('RGB').crop((150, 112, 790, 486))
def solo(G):
    """barro claro e seco, com capim amarelado; em volta da cova só terra revirada"""
    t = N.tinge(N.x2(Image.open(T.NAT/'terra.png').convert('RGBA').crop((224, 4, 304, 64))), (44, 24, 28), (216, 132, 92), .85, 1.7); p = t.load()
    for b in range(t.height):
        for a in range(t.width): k = 1-.72*N.pontilha(min(.99, b/80), a//2, b//2, 6)/6; c = p[a, b]; p[a, b] = (int(c[0]*k), int(c[1]*k), int(c[2]*k), c[3])
    for x in range(N.W): Y0 = round((Y*2+T.perfil(x))/2)*2; G.paste((24, 14, 20, 255), (x, Y0+20, x+1, N.H)); G.alpha_composite(t.crop((x % 160, 0, x % 160+1, min(t.height, N.H-Y0+6))), (x, Y0-6))
    s = Image.new('RGBA', (w, h)); capim(s, lambda x: round((Y*2+T.perfil(x*2))/2)+1, 900, 2, 6, 12, fora=lambda x: abs(x-CX) < 44+3*math.sin(x)); G.alpha_composite(N.x2(s))
if __name__ == '__main__':
    F = Image.new('RGB', (1280, 1512)); F.paste(cena(1).resize((1280, 748), 0), (0, 0)); F.paste(cena(2).resize((1280, 748), 0), (0, 764)); F.save(N.R/'docs/conceitos/saida-do-tumulo.png')
