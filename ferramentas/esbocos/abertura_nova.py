#!/usr/bin/env python3
"""Esboço parado da abertura nova (2026-12-19): quatro momentos com o Pajau recortado da prancha do usuário.
python3 ferramentas/esbocos/abertura_nova.py  grava docs/conceitos/abertura-nova.png. Nada disto está no jogo ainda."""
import math, random
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps
R = Path(__file__).resolve().parents[2]; W, H = 960, 540
CEM = R/'assets/terceiros/gothicvania-cemiterio'; REF = Image.open(R/'assets/personagens/pajau3/referencia.png').convert('RGB')
BAY = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
def abre(n): return Image.open(CEM/(n+'.png')).convert('RGBA')
def x2(m, k=2): return m.resize((m.width*k, m.height*k), 0)
def pol(p, t=None): m = Image.new('L', REF.size); ImageDraw.Draw(m).polygon(p, fill=255); return m
def lum(c): return sum(c[:3])/3
# ---------- recortes da prancha
def recorta(b, dentro, fora=None, corte=66, sem=None):
    """`dentro` fica sempre; em `fora` só o que é claro (fios de cabelo); `sem` sai"""
    a = pol(dentro)
    if fora:
        g = REF.convert('L').point(lambda v: 255 if v > corte else 0); a = ImageChops.lighter(a, ImageChops.multiply(pol(fora), g))
    for s in sem or (): a = ImageChops.subtract(a, pol(s))
    t = REF.convert('RGBA'); t.putalpha(a); return t.crop(b)
BUSTO = recorta((960, 60, 1350, 538),
 [(1160,104),(1180,90),(1200,80),(1236,78),(1262,80),(1290,94),(1308,112),(1324,122),(1326,140),(1318,148),(1316,178),(1312,194),(1298,200),(1298,232),(1290,240),(1282,250),(1270,272),(1250,274),(1262,288),(1290,308),(1318,334),(1318,366),(1322,400),(1328,440),(1326,470),(1334,500),(1338,512),(1342,538),
  (978,538),(984,520),(982,500),(1000,482),(996,462),(990,458),(1000,440),(990,424),(964,438),(990,396),(996,350),(1002,318),(1016,308),(1060,294),(1100,280),(1118,264),(1136,244),(1118,246),(1112,222),(1120,196),(1150,170),(1140,160),(1150,140),(1158,120)],
 [(1030,290),(1030,255),(1078,150),(1130,80),(1230,66),(1270,66),(1340,130),(1350,200),(1330,255),(1316,280),(1270,302),(1280,270),(1110,276),(1070,290)], 70)
COSTAS = recorta((640, 210, 800, 546),
 [(700,232),(704,222),(718,218),(730,224),(734,246),(738,262),(756,270),(760,294),(758,304),(768,332),(768,362),(770,372),(768,392),(758,396),(754,400),(760,430),(766,460),(772,500),(764,488),(756,472),(752,480),(754,520),(766,540),(764,545),(738,545),(740,520),(734,484),(724,492),(716,512),(712,484),(704,470),(702,484),(700,520),(698,545),(668,545),(668,538),(682,524),(684,500),(684,488),(680,468),(668,492),(666,480),(656,490),(654,520),(648,498),(658,466),(658,452),(668,424),(676,396),(672,398),(660,392),(660,374),(658,364),(662,330),(670,300),(672,272),(694,262),(700,250)],
 [(686,264),(684,222),(716,214),(742,222),(746,264)], 80,
 sem=[[(684,310),(690,330),(686,350),(678,390),(676,376),(680,340)],[(742,312),(750,330),(754,356),(756,366),(748,360),(742,344),(742,330)],[(738,488),(734,484),(724,492),(716,512),(714,545),(738,545)]])
CABO = recorta((616, 586, 786, 646), [(618,604),(630,600),(760,608),(766,590),(774,590),(776,608),(786,608),(786,630),(774,632),(772,642),(764,640),(762,624),(630,620),(618,616)])
FITA = recorta((646, 598, 674, 708), [(654,600),(670,600),(668,640),(672,670),(666,690),(664,706),(658,690),(650,672),(656,640)])
def clareia(m, g=.7): a = m.getchannel('A'); o = m.convert('RGB').point(lambda v: int(255*(v/255)**g)).convert('RGBA'); o.putalpha(a); return o
def escala(m, k):
    if k == 1: return m
    a = m.convert('RGBa').resize((round(m.width*k), round(m.height*k)), Image.BOX if k < .6 else Image.LANCZOS).convert('RGBA'); al = a.getchannel('A').point(lambda v: 255 if v > 110 else 0); a.putalpha(al); return a
def tinge(m, sombra, luz, k=1., g=1.):
    """passa a peça para uma rampa de duas cores pela luz que ela já tem"""
    a = m.getchannel('A').point(lambda v: 255 if v > 127 else 0); l = m.convert('L').point(lambda v: min(255, int(v*g))); r = Image.merge('RGB', [l.point(lambda v, i=i: int(sombra[i]+(luz[i]-sombra[i])*v/255)) for i in range(3)])
    r = Image.blend(m.convert('RGB'), r, k).convert('RGBA'); r.putalpha(a); return r
def contraluz(m, dx, dy, cor, n=2, esc=.72):
    """escurece o corpo e acende a borda virada para o sol"""
    a = m.getchannel('A'); c = m.convert('RGB').point(lambda v: int(v*esc)); L = Image.new('RGB', m.size, cor); cl = m.convert('L')
    for i in range(n, 0, -1):
        s = Image.new('L', m.size); s.paste(a, (-dx*i, -dy*i)); b = ImageChops.subtract(a, s); f = .95 if i == 1 else .5
        c.paste(Image.blend(c, ImageChops.screen(c, L), f), (0, 0), b)
    c = c.convert('RGBA'); c.putalpha(a); return c
# ---------- céu
def pontilha(v, x, y, n): t = v*n; return int(t)+(1 if (t-int(t))*16 > BAY[(y % 4)*4+x % 4] else 0)
def ruido(w, h, sx, sy, sem): r = random.Random(sem); n = Image.new('L', (sx, sy)); n.putdata([r.randrange(256) for _ in range(sx*sy)]); return n.resize((w, h), Image.BICUBIC)
RAMPA = [(22,20,42),(38,32,64),(66,44,84),(104,58,92),(152,74,90),(200,100,82),(234,142,84),(250,194,118),(255,238,188)]
def ceu(sx, sy, raio, forca=1., hz=400, sem=4):
    """fumaça fechada com uma fresta dourada em volta do sol; pontos de 2, como o resto do jogo"""
    w, h = W//2, H//2; o = Image.new('RGB', (w, h)); p = o.load(); n1 = ruido(w, h, 7, 22, sem).load(); n2 = ruido(w, h, 16, 60, sem+1).load(); n3 = ruido(w, h, 46, 110, sem+2).load(); X, Y, r = sx/2, sy/2, raio/2; N = len(RAMPA)-1
    for y in range(h):
        for x in range(w):
            d = math.hypot((x-X)*.62, (y-Y)*1.25); q = (n1[x, y]*.5+n2[x, y]*.34+n3[x, y]*.16)/255
            v = .92*math.exp(-max(0, d-r*.7)/(h*.36))*forca; nuv = max(0, min(1, (q-.47)*5)); perto = math.exp(-d/(h*.5))
            v = v*(1-.62*nuv)+.07; borda = max(0, 1-abs(q-.47)*16); v += borda*.2*perto
            D = math.hypot(x-X, y-Y)
            if D < r and nuv < .55+.3*(Y-y)/r: v = 1. if D < r*.93 else .94
            elif D < r: v = max(v, .62)
            p[x, y] = RAMPA[max(0, min(N, pontilha(max(0, min(.999, v)), x, y, N)))]
    return x2(o).convert('RGBA')
def brilho(C, x, y, r, cor, k):
    w, h = W//2, H//2; L = Image.new('RGB', (w, h)); p = L.load()
    for b in range(h):
        for a in range(w):
            d = math.hypot(a-x/2, b-y/2)/(r/2)
            if d < 1: t = pontilha((1-d)**2*k, a, b, 10)/10; p[a, b] = tuple(int(c*t) for c in cor)
    C.paste(ImageChops.screen(C.convert('RGB'), x2(L)))
def poe(C, m, x, y):
    t = Image.new('RGBA', C.size); t.paste(m, (round(x), round(y))); C.alpha_composite(t)
def pe(C, m, x, chao): poe(C, m, x-m.width/2, chao-m.height)
def neblina(C, y0, y1, cor, k, sem):
    w, h = W//2, H//2; n = ruido(w, h, 9, 20, sem).load(); m = Image.new('L', (w, h)); p = m.load()
    for y in range(y0//2, min(h, y1//2)):
        t = math.sin((y-y0/2)/((y1-y0)/2)*math.pi)
        for x in range(w): p[x, y] = pontilha(max(0, t*k*(n[x, y]/255*1.4-.1)), x, y, 8)*31 if t > 0 else 0
    C.paste(Image.new('RGB', C.size, cor), (0, 0), x2(m))
def cinza(C, n, sem, x0=0, x1=W, y0=0, y1=H):
    r = random.Random(sem); d = ImageDraw.Draw(C)
    for _ in range(n):
        x, y = r.randrange(x0, x1), r.randrange(y0, y1); c = r.choice([(255,206,120),(236,150,66),(150,92,52)]); d.rectangle((x, y, x+r.choice((0, 1, 1, 2)), y+r.choice((0, 1))), fill=c)
def chao(C, y, f=lambda x: 0, esc=(13, 11, 24), luz=(196, 150, 92)):
    """chão de caveiras do cemitério, seguindo a altura f(x)"""
    t = tinge(x2(abre('tileset').crop((64, 60, 128, 96))), esc, luz, .42, 1.7)
    for x in range(0, W): 
        c = t.crop((x % 128, 0, x % 128+1, t.height)); Y = round((y+f(x))/2)*2; C.paste((*esc, 255), (x, Y+20, x+1, H)); C.alpha_composite(c, (x, Y-8)) if Y-8 < H else None
        if Y+64 < H: C.alpha_composite(t.crop((x*1 % 128, 28, x % 128+1, t.height)), (x, Y+56))
def escurece(C, y0, y1, k, cor=(5, 4, 8)):
    w, h = W//2, H//2; m = Image.new('L', (w, h)); p = m.load()
    for y in range(h):
        v = max(0, min(1, (y*2-y0)/(y1-y0)))*k
        for x in range(w): p[x, y] = min(255, pontilha(v, x, y, 10)*25)
    C.paste(Image.new('RGB', C.size, cor), (0, 0), x2(m))
def espada(comp, raio=True, k=.42):
    """lâmina reta, fina e escura com o cabo da prancha; de pé, ponta para baixo. Devolve a imagem e o meio dela"""
    cb = CABO.transpose(Image.ROTATE_270); a = cb.getchannel('A'); cb = Image.blend(cb.convert('RGB'), cb.convert('L').convert('RGB'), .8).convert('RGBA'); cb.putalpha(a); cb = escala(clareia(cb, .55), k)
    m = Image.new('RGBA', (60, cb.height+comp)); cx = 30; d = ImageDraw.Draw(m); y0 = cb.height-6; f = y0+comp
    d.polygon([(cx-2, y0), (cx+1, y0), (cx+1, f-12), (cx, f), (cx-2, f-12)], fill=(16, 14, 26, 255)); d.line([(cx+1, y0), (cx+1, f-12)], fill=(236, 196, 160, 255)); d.line([(cx-2, y0), (cx-2, f-12)], fill=(70, 60, 96, 255))
    if raio:
        r = random.Random(8); y = y0+8; x = cx
        while y < f-16:
            X, Y = cx+r.randint(-6, 6), y+r.randint(5, 11)
            if r.random() < .6: d.line([(x, y), (X, Y)], fill=(178, 150, 240, 255))
            x, y = X, Y
    m.alpha_composite(cb, (cx-cb.width//2, 0)); return m
def lama(m, k=.75, sem=6, de=0.):
    """terra seca no corpo: tira a cor e mancha de marrom; `de` é a altura (0 a 1) em que começa"""
    a = m.getchannel('A'); c = m.convert('RGB'); g = Image.merge('RGB', [m.convert('L').point(lambda v, f=f: int(min(255, 18+v*f))) for f in (.74, .58, .46)]); n = ruido(m.width, m.height, max(4, m.width//14), max(4, m.height//12), sem); q = Image.new('L', m.size); p = q.load(); N = n.load()
    for y in range(m.height):
        t = max(0, min(1, (y/m.height-de)*6)) if de else 1
        for x in range(m.width): p[x, y] = int(255*min(1, k*t*(.62 if N[x//2*2, y//2*2] < 128 else 1.2)))
    c.paste(g, (0, 0), q); c = c.convert('RGBA'); c.putalpha(a); return c
def viva(m, k=1.5):
    """roupa lavada: a cor volta"""
    from PIL import ImageEnhance
    a = m.getchannel('A'); c = ImageEnhance.Color(m.convert('RGB')).enhance(k).convert('RGBA'); c.putalpha(a); return c
def baixo():
    src = (R/'ferramentas/gerar_pajau3.py').read_text().split('# ---------- composição')[0]; ns = {'__file__': str(R/'ferramentas/gerar_pajau3.py'), '__name__': 'x'}; exec(src, ns); return clareia(ns['BAIXO'][0], .66)
def cena(sx, sy, sem, gx=-140, hz=262, sol=62):
    """fundo comum: céu com cor, sol pequeno, serras roxas, cemitério e névoa"""
    C = ceu(sx, sy, sol, .96, sem=sem); brilho(C, sx, sy, 330, (190, 96, 60), .8)
    for i, x in enumerate((-60, 324, 708)): poe(C, tinge(x2(abre('mountains')), (58, 36, 72), (150, 78, 96), .95, 2), x, hz-18+(i*37) % 26)
    g = tinge(x2(abre('graveyard')), (26, 20, 44), (112, 104, 96), .75, 2.4); poe(C, g, gx, hz+20); poe(C, g, gx+768, hz+20); neblina(C, hz+34, hz+180, (196, 112, 112), .6, sem+3); return C
def pedra(n, g=1.5): return tinge(x2(abre(n)), (14, 11, 24), (190, 140, 120), .6, g)
def arvore(n, k=2, g=1.2): return tinge(x2(abre(n), k), (10, 7, 12), (206, 124, 84), .5, g)
def fim(C):
    d = ImageDraw.Draw(C); d.rectangle((0, 0, W, 45), fill=(0, 0, 0)); d.rectangle((0, H-46, W, H), fill=(0, 0, 0)); return C
# ---------- 1: sai da terra, coberto de lama
OURO = (255, 190, 120)
def q1():
    C = cena(236, 196, 11, -60, 300); pe(C, arvore('tree-3'), 850, 478)
    b = contraluz(lama(clareia(BUSTO, .72), .8, 6), -1, -1, OURO, 3, .9).rotate(-5, Image.NEAREST, expand=True); poe(C, b, 330, 60)
    chao(C, 470, lambda x: -58*math.exp(-((x-550)/230)**2)+3*math.sin(x/23)+2*math.sin(x/9)); r = random.Random(5); d = ImageDraw.Draw(C)
    for _ in range(110):
        x = int(r.gauss(530, 110)); y = int(r.uniform(320, 440)); z = r.choice((2, 2, 4)); d.rectangle((x, y, x+z-1, y+z-1), fill=r.choice([(40, 28, 32), (74, 50, 42), (126, 86, 60)]))
    cinza(C, 60, 3); escurece(C, 446, 530, .8); return fim(C)
# ---------- 2: vê a espada; o pano desce sobre ela
def q2():
    C = cena(610, 262, 23); pe(C, arvore('tree-1'), 96, 440); pe(C, pedra('statue'), 250, 440); pe(C, ImageOps.mirror(arvore('tree-2')), 880, 440)
    for n, x in (('stone-1', 372), ('stone-3', 540), ('stone-2', 800)): pe(C, pedra(n), x, 438)
    chao(C, 432, lambda x: 3*math.sin(x/31)-22*math.exp(-((x-150)/70)**2)); pe(C, x2(abre('bush-small')), 470, 440)
    e = espada(150); poe(C, e, 680-30, 436-e.height+12); pn = viva(clareia(FITA, .5), 1.5)
    poe(C, pn.rotate(64, Image.NEAREST, expand=True), 690, 188)
    p = baixo(); p = contraluz(lama(p, .85, 4), 1, -1, OURO, 2, 1.); poe(C, p, 240, 442-p.height); cinza(C, 70, 9); escurece(C, 456, 530, .8); return fim(C)
# ---------- 3: se lava na poça
def q3():
    C = cena(700, 250, 31, -400); pe(C, ImageOps.mirror(arvore('tree-3')), 130, 440); pe(C, pedra('stone-4'), 250, 438); pe(C, pedra('stone-1'), 880, 438); pe(C, x2(abre('bush-large')), 800, 440)
    chao(C, 432, lambda x: 3*math.sin(x/31)); e = espada(150); pn = viva(clareia(FITA, .5), 1.5)
    poe(C, e, 292-30, 436-e.height+12); poe(C, escala(pn, .9).rotate(12, Image.NEAREST, expand=True), 286, 436-e.height+36)
    p = baixo(); p = contraluz(lama(viva(p, 1.4), .8, 4, .45), 1, -1, OURO, 2, 1.); poe(C, p, 330, 442-p.height)
    y0 = 442; x0, x1 = 556, 800; w, h = (x1-x0)//2, 14; esp = C.crop((x0-60, y0-h*6, x1+60, y0)).transpose(Image.FLIP_TOP_BOTTOM).resize((x1-x0+120, h*2), Image.BOX); esp = x2(esp.resize((esp.width//2, esp.height//2), 0)); M = Image.new('L', (x1-x0, h*2)); dm = ImageDraw.Draw(M); dm.ellipse((0, -h, x1-x0-1, h*2-4), fill=255); dm.rectangle((0, 0, x1-x0, 1), fill=0)
    ag = Image.new('RGBA', (x1-x0, h*2))
    for y in range(0, h*2, 2): ag.paste(esp.crop((60+round(3*math.sin(y*.9))*2, y, 60+x1-x0+round(3*math.sin(y*.9))*2, y+2)), (0, y))
    ag = Image.blend(ag.convert('RGB'), Image.new('RGB', ag.size, (86, 96, 140)), .34).convert('RGBA'); ag.putalpha(M); beira = Image.new('RGBA', (x1-x0+24, h*2+12)); ImageDraw.Draw(beira).ellipse((0, -h-8, x1-x0+23, h*2+8), fill=(24, 17, 26, 255)); poe(C, beira, x0-12, y0-2); poe(C, ag, x0, y0)
    cap = tinge(x2(abre('tileset').crop((64, 60, 128, 72))), (13, 11, 24), (196, 150, 92), .42, 1.7)
    for x in range(x0-14, x1+14):                          # capim na beira da frente
        u = (x-(x0+x1)/2)/((x1-x0)/2+14); C.alpha_composite(cap.crop((x % 128, 0, x % 128+1, 24)), (x, int(y0-8+(h*2+2)*math.sqrt(max(0, 1-u*u)))//2*2))
    d = ImageDraw.Draw(C); cx = 330+p.width-22; r = random.Random(2)
    for a in (16, 34, 58): d.arc((cx-a, y0+9-a//8, cx+a, y0+9+a//7), 0, 360, fill=(250, 214, 190), width=2)
    for _ in range(46):
        a = r.uniform(-2.7, -.45); q = r.uniform(8, 64); x, y = int(cx+math.cos(a)*q*.8)//2*2, int(y0+4+math.sin(a)*q)//2*2; d.rectangle((x, y, x+1, y+r.choice((1, 3))), fill=r.choice([(255, 226, 196), (170, 180, 220), (226, 160, 140)]))
    cinza(C, 60, 14); escurece(C, 470, 540, .7); return fim(C)
# ---------- 4: de pé, limpo, com a espada na mão, diante do sol
def q4():
    C = cena(480, 232, 37, -230, 272); brilho(C, 480, 232, 520, (150, 70, 60), .5); pe(C, arvore('tree-3'), 140, 462); pe(C, ImageOps.mirror(arvore('tree-2')), 836, 456)
    for n, x in (('stone-1', 280), ('stone-2', 340), ('stone-3', 700)): pe(C, pedra(n), x, 458)
    chao(C, 458, lambda x: -34*math.exp(-((x-480)/190)**2)+3*math.sin(x/27)); pe(C, x2(abre('bush-small')), 610, 446); Y = 430
    p = viva(clareia(escala(COSTAS, .9), .6), 1.55); p = contraluz(contraluz(p, -1, 0, OURO, 2, 1.), 1, -1, OURO, 1, 1.); X = 480-p.width/2
    mao = (X+124*.9, Y+2-p.height+176*.9); e = espada(206); punho = 34; g = Image.new('RGBA', (640, 640)); g.paste(e, (320-30, 320-punho)); g = g.rotate(58, Image.NEAREST); poe(C, g, mao[0]-320, mao[1]-320)
    poe(C, p, X, Y+2-p.height); pn = viva(clareia(escala(FITA, .7), .5), 1.5).rotate(14, Image.NEAREST, expand=True); poe(C, pn, mao[0]-2, mao[1]-2)
    cinza(C, 100, 21); escurece(C, 456, 530, .8); return fim(C)
if __name__ == '__main__':
    F = Image.new('RGB', (W*2+12, 448*2+12), (0, 0, 0))
    for i, c in enumerate((q1(), q2(), q3(), q4())): F.paste(c.convert('RGB').crop((0, 46, W, 494)), (i % 2*(W+12), i//2*460))
    F.save(R/'docs/conceitos/abertura-nova.png'); print('ok')
