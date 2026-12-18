#!/usr/bin/env python3
"""Estudo do novo Pajau (docs/14-conceito-pajau.md). Não é usado pelo jogo.
Uso: python3 ferramentas/conceito_pajau.py fundo1.png fundo2.png saida.png   (fundos: fotos 16:9 do jogo, sem herói)
(0,0) é o chão entre os pés; x para a frente; y negativo para cima. Altura: ~54 px, igual à do boneco atual."""
import math, random, sys
from PIL import Image, ImageDraw, ImageFont, ImageChops
H = lambda s: tuple(int(s[i:i+2], 16) for i in (0, 2, 4))
T = lambda *a: [H(c) for c in a]
PRETO, FUNDO = T('08080c', '0f0f16', '1b1d28', '59617f'), T('050508', '09090e', '10111a', '232738')
SAP, PEL = T('050507', '0b0b10', '171821', '8d96b0'), T('4a3f48', '80707a', 'b0a1a6', 'd8cbca')
VER = T('3a0710', '74101d', 'a8182c', 'd43045')
CAB = {'1': H('4c5570'), '2': H('76819c'), '3': H('a5b0c6'), '4': H('cfd7e6'), '5': H('f1f4fa'), 's': PEL[2], 'S': PEL[3], 'p': PEL[1], 'q': PEL[0], '@': H('9fe4ff')}
# cabelo liso para trás, uma mecha sobre o olho; rosto estreito, queixo marcado
CABECA = ['...3444..', '.2344555.', '2334454555', '233444s45.', '23343q5@s.', '22343ps5S.', '2233.pssS.', '1223.qpSs.', '.123..qs..', '.1.2......', '...1......']

def ik(a, b, l1, l2, lado):
    dx, dy = b[0]-a[0], b[1]-a[1]; d = max(.01, min(math.hypot(dx, dy), l1+l2-.05)); an = math.atan2(dy, dx)
    m = an+lado*math.acos(max(-1, min(1, (l1*l1+d*d-l2*l2)/(2*l1*d))))
    return (a[0]+math.cos(m)*l1, a[1]+math.sin(m)*l1), (a[0]+math.cos(an)*d, a[1]+math.sin(an)*d)

class Fig:
    def __init__(s): s.p = {}
    def px(s, x, y, c): s.p[(round(x), round(y))] = c
    def linha(s, a, b, c, g=1):
        n = int(max(abs(b[0]-a[0]), abs(b[1]-a[1])))+1
        for i in range(n+1):
            for k in range(g): s.px(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n+k, c)
    def poli(s, pts, tons, fio=True):
        ys = [p[1] for p in pts]
        for y in range(math.floor(min(ys)), math.ceil(max(ys))+1):
            xs = sorted(x0+(y+.01-y0)*(x1-x0)/(y1-y0) for (x0, y0), (x1, y1) in zip(pts, pts[1:]+pts[:1]) if (y0 <= y+.01) != (y1 <= y+.01))
            for a, b in zip(xs[::2], xs[1::2]):
                A, B = math.ceil(a-.5), math.floor(b+.5)
                for x in range(A, B+1):
                    t = (x-A)/max(1, B-A); s.p[(x, y)] = tons[3] if fio and x == B and B-A > 1 else tons[2] if t > .7 else tons[1] if t > .3 else tons[0]
    def osso(s, a, b, la, lb, tons, fio=True):
        """Membro em ângulo: um quadrilátero que afina, sem pontas redondas."""
        d = math.hypot(b[0]-a[0], b[1]-a[1]) or 1; n = (-(b[1]-a[1])/d, (b[0]-a[0])/d)
        s.poli([(a[0]+n[0]*la, a[1]+n[1]*la), (b[0]+n[0]*lb, b[1]+n[1]*lb), (b[0]-n[0]*lb, b[1]-n[1]*lb), (a[0]-n[0]*la, a[1]-n[1]*la)], tons, fio)
    def pano(s, x, y, ang, n, onda=0, peso=.03, g=2):
        for i in range(n):
            a = ang+math.sin(i*.33+onda)*.35+peso*i; x += math.cos(a); y += math.sin(a); w = g if i < n*.7 else 1
            for k in range(w): s.px(x, y+k, VER[3] if k == 0 and (i+int(onda*3)) % 7 < 3 else VER[2] if k == 0 else VER[1])

LAM = 43                                       # lâmina e bainha têm o mesmo comprimento; cabo de 11
def curva(i, n): return -math.sin(i/n*math.pi)*1.6
def bainha(f, x, y, a, cabo):
    c, s = math.cos(a), math.sin(a)
    pts = [(round(x+c*i), round(y+s*i+abs(curva(i, LAM)))) for i in range(LAM+1)]
    for X, Y in pts: f.px(X, Y+1, H('08080e')); f.px(X, Y, H('151a2a'))
    for i, (X, Y) in enumerate(pts): f.px(X, Y-1, H('222940') if i % 14 == 0 else H('66718f') if i < LAM-2 else H('9aa6c4'))
    if cabo: punho(f, x, y, a+math.pi)
def punho(f, x, y, a):
    c, s = math.cos(a), math.sin(a)
    for i in range(1, 12): f.px(x+c*i, y+s*i, H('5b4a5c') if i % 2 else H('1c151f')); f.px(x+c*i, y+s*i+1, H('0d0a10'))
    for d in (-2, -1, 0, 1, 2): f.px(x-s*d, y+c*d, H('8d8a94') if abs(d) < 2 else H('55525e'))
def lamina(f, x, y, a, n=None):
    c, s = math.cos(a), math.sin(a); punho(f, x, y, a+math.pi)
    N = LAM if n is None else n; pts = []
    for i in range(1, N+1):
        k = (curva(i, LAM) if n is None else 0)*(1 if c >= 0 else -1); pts.append((x+c*i-s*k, y+s*i+c*k))
    lado = (1, 0) if abs(s) > .7 else (0, 1)                    # o dorso escuro fica sempre ao lado do fio
    for X, Y in pts[:max(0, N-3)]: f.px(X+lado[0], Y+lado[1], H('0b0c14'))
    for i, (X, Y) in enumerate(pts): f.px(X, Y, H('eef2ff') if i > N-12 else H('b4bfda'))

def corpo(P):
    f = Fig(); hx, hy = P['hip']; ln = P.get('inc', .04); ux, uy, fx, fy = math.sin(ln), -math.cos(ln), math.cos(ln), math.sin(ln)
    q = lambda a, r: (hx+ux*a+fx*r, hy+uy*a+fy*r)
    m1, m2 = P['mao'], P['mao2']; cena = P.get('arma', 'bainha'); pano = P.get('pano', 'bainha'); w = P.get('onda', 0)
    def bota(c):                                # bainha e pano preso nela
        x, y, a = P['bainha']; bainha(f, x, y, a, cena == 'bainha')
        if pano == 'bainha':
            X, Y = x+math.cos(a)*6, y+math.sin(a)*6; v = P.get('vento', 2.2); f.pano(X, Y, v, 19, w); f.pano(X, Y+1, v-.25, 13, w+1.4)
            for d in (-1, 0, 1, 2): f.px(X, Y+d, VER[3] if d < 1 else VER[2]); f.px(X-1, Y+d, VER[1]); f.px(X+1, Y+d, VER[2])
    if P.get('b_tras', True): bota(0)
    cot, mao = ik(q(16, 2), m2, 9.2, 9, P.get('cot2', 1)); f.osso(q(16, 2), cot, 1.5, 1.2, FUNDO); f.osso(cot, mao, 1.2, .9, FUNDO); mao2 = mao
    for pe, des, tons, l in ((P['pes'][1], 1, FUNDO, P.get('j1', -1)), (P['pes'][0], -1, PRETO, P.get('j0', -1))):
        g = pe[2] if len(pe) > 2 else 0; qd = (hx+des, hy); jo, to = ik(qd, (pe[0], pe[1]-2.5), 13.4, 13.4, l)
        f.osso(qd, jo, 2.4, 1.7, tons); f.osso(jo, to, 1.7, 1.2, tons); c, s = math.cos(g), math.sin(g); r = lambda X, Y: (to[0]+c*X-s*Y, to[1]+s*X+c*Y)
        f.poli([r(-1.6, .4), r(1.6, .4), r(5.6, 2.1), r(5.6, 2.9), r(-1.6, 2.9)], SAP, False); f.px(*r(4, 1.6), SAP[3])
    # paletó justo: ombro firme, cintura bem fina, barra curta
    f.poli([q(18, -2.2), q(18.2, 2), q(16.6, 4.2), q(11, 3.1), q(6.5, 1.5), q(-2.6, 2.6), q(-2.2, -2.8), q(6.5, -1.7), q(11, -2.8), q(16.6, -4.2)], PRETO)
    for i in range(5): f.px(*q(18-i, 2.3-i*.12), H('c9ccd8') if i < 4 else H('6c7085'))          # colarinho da camisa
    f.linha(q(17.5, .6), q(9, 1.1), PRETO[3]); f.linha(q(9, 1.1), q(-2, .9), PRETO[0]); f.px(*q(8, 1.2), H('a4adc6'))
    # cabeça
    cx, cy = q(18, 1.1); cx += P.get('cab', 0); cy += P.get('cabY', 0); f.osso(q(16.8, .3), (cx, cy-1), 1.1, 1.1, PEL, False)
    for j, r in enumerate(CABECA):
        for i, c in enumerate(r):
            if c != '.': f.px(round(cx)-5+i, round(cy)-9+j, CAB[c])
    v = P.get('cabelo', 0)                       # mechas da nuca
    for k, (n, t) in enumerate(((6, '2'), (5, '3'), (6, '1'))):
        a = 1.75+v+k*.12
        for i in range(n): f.px(cx-4+k*.8+math.cos(a+i*.03)*i, cy-2+k*.5+math.sin(a+i*.03)*i, CAB[t])
    if not P.get('b_tras', True): bota(0)
    if cena == 'solta' and not P.get('l_frente'): lamina(f, *m1, P['esp'])
    cot, mao = ik(q(16, -2), m1, 9.2, 9, P.get('cot', 1)); f.osso(q(16.6, -2.2), cot, 1.9, 1.4, PRETO); f.osso(cot, mao, 1.4, 1, PRETO); d = math.atan2(mao[1]-cot[1], mao[0]-cot[0])
    f.px(mao[0]-math.cos(d)*.5, mao[1]-math.sin(d)*.5, H('c9ccd8'))
    if cena == 'solta' and P.get('l_frente'): lamina(f, *mao, P['esp'], P.get('n'))
    if pano == 'mao':
        f.osso((mao[0]-math.cos(d)*5, mao[1]-math.sin(d)*5), mao, 1.5, 1.5, VER, False); v = P.get('vento', 2.2); f.pano(mao[0]-2, mao[1], v, 18, w); f.pano(mao[0]-3, mao[1]+1, v-.2, 12, w+1.2)
    for X, Y, t in ((0, 0, 2), (1, 0, 3), (0, 1, 1), (1, 1, 2), (2, 0, 3)): f.px(mao[0]+math.cos(d)*1.2+X-.5, mao[1]+math.sin(d)*1.2+Y-.5, PEL[t])
    return f
def imagem(f, esp=1, cor=None):
    W, A, ox, oy = 150, 110, 75, 100; im = Image.new('RGBA', (W, A)); p = im.load()
    for (x, y), c in f.p.items():
        X, Y = ox+x*esp, oy+y
        if 0 <= X < W and 0 <= Y < A: p[X, Y] = (cor or c)+(255,)
    return im
POSE = {
 'parado': dict(hip=(0, -27), inc=.05, pes=[(-6, 0), (6, 0)], mao=(3, -27), mao2=(6, -26), cot2=1, bainha=(5, -27, 2.62), vento=1.9, cab=.6),
 'recuo': dict(hip=(0, -21), inc=-.34, pes=[(-9, 0), (15, 0, -.25)], mao=(6, -26), mao2=(5, -24), bainha=(7, -25, 2.75), vento=-.35, cab=2, cabY=.5, cabelo=-1.6, onda=1),
 'avanco': dict(hip=(0, -20), inc=.75, pes=[(-19, 0, .7), (12, 0)], mao=(30, -34), mao2=(-5, -24), cot2=1, arma='solta', l_frente=True, esp=-.04, bainha=(-2, -20, 3.0), vento=3.1, cab=1.5, cabY=1, cabelo=1.1, onda=.4),
 'guarda': dict(hip=(0, -26), inc=.1, pes=[(-8, 0), (7, 0)], mao=(9, -29), mao2=(6, -25), arma='solta', l_frente=True, esp=-2.62, bainha=(6, -25, 2.62), vento=2.6, cab=1, cabY=1.2, onda=.8),
}

# ---------- folha ----------
def luz(im, x, y, r, cor, f=1.):
    """Brilho somado, em degraus, como as luzes do jogo."""
    p = im.load()
    for Y in range(max(0, int(y-r)), min(im.height, int(y+r))):
        for X in range(max(0, int(x-r)), min(im.width, int(x+r))):
            k = 1-math.hypot(X-x, Y-y)/r
            if k > 0: k = round((k*k*f+((X+Y) % 2)*.03)*8)/8; p[X, Y] = tuple(min(255, int(a+b*k)) for a, b in zip(p[X, Y], cor))
def poe(im, fig, x, y, esp=1, alfa=1., cor=None):
    s = imagem(fig, esp, cor)
    if alfa < 1: s.putalpha(s.getchannel('A').point(lambda v: int(v*alfa)))
    im.paste(s, (round(x)-75, round(y)-100), s)
def quadro(nome, lin, col): return Image.open(f'assets/gerados/{nome}.png').convert('RGBA').crop((col*100, lin*72, col*100+100, lin*72+72))
def bicho(im, s, x, y, esp=-1):
    if esp < 0: s = s.transpose(Image.FLIP_LEFT_RIGHT)
    im.paste(s, (x-50, y-70), s)
def raio(d, x0, y0, x1, y1, sem, cor, g=1):
    rd = random.Random(sem); pts = [(x0, y0)]; n = 9
    for i in range(1, n): pts.append((x0+(x1-x0)*i/n+rd.uniform(-7, 7), y0+(y1-y0)*i/n))
    d.line(pts+[(x1, y1)], fill=cor, width=g)
def espada_ceu(d, x, y, L, dx=0):
    """Espada negra caindo de ponta: lâmina escura com fio violeta."""
    u = lambda t, o=0: (x+dx*t+o, y-L*t)
    d.line([u(0), u(.74)], fill=(8, 7, 14), width=3); d.line([u(.02, 2), u(.74, 2)], fill=(150, 110, 255)); d.line([u(.02, -1), u(.74, -1)], fill=(52, 38, 92))
    a = u(.74); d.line([(a[0]-4, a[1]), (a[0]+5, a[1])], fill=(120, 112, 140), width=1); d.line([u(.75), u(1)], fill=(34, 26, 40), width=2)
def fundo(arq, x, y, w, h, esc=.12):
    im = Image.open(arq).convert('RGB').resize((480, 270), Image.NEAREST).crop((x, y, x+w, y+h)); return Image.blend(im, Image.new('RGB', im.size, (6, 4, 16)), esc)
def folha(b1, b2, saida):
    F = lambda t: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', t)
    out = Image.new('RGB', (2016, 576+2*572), (10, 10, 16)); D = ImageDraw.Draw(out)
    def rot(x, y, t): D.text((x+20, y+14), t, font=F(28), fill='#e6ecfa', stroke_width=3, stroke_fill='#0a0a10')
    def poe_cena(im, x, y, w, h, t): out.paste(im.resize((w, h), Image.NEAREST), (x, y)); rot(x, y, t)
    for i, (pano, t) in enumerate((('bainha', '1  Pano na bainha'), ('mao', '2  Pano na mão'))):
        im = fundo(b1, 10, 165, 84, 71, .3); poe(im, corpo({**POSE['parado'], 'pano': pano}), 46, 66); poe_cena(im, i*676, 0, 672, 568, t)
    im = fundo(b1, 130, 130, 124, 105, .2); ch = 99
    bicho(im, quadro('pajau', 0, 0), 24, ch, 1); poe(im, corpo(POSE['parado']), 64, ch); bicho(im, quadro('cangaceiro', 0, 0), 102, ch); poe_cena(im, 1352, 0, 664, 568, 'Atual  x  novo  x  inimigo')
    Y1, Y2, w, h = 576, 1148, 1004, 564
    # recuo: rastro azul frio, poeira no calcanhar, golpe do inimigo no vazio
    im = fundo(b1, 180, 93, 251, 141); ch = 137; r = corpo(POSE['recuo'])
    for k, a in ((3, .16), (2, .28), (1, .42)): poe(im, r, 70+k*17, ch, 1, a, (92, 120, 230))
    poe(im, r, 70, ch); bicho(im, quadro('cangaceiro', 2, 4), 172, ch); rd = random.Random(4); d = ImageDraw.Draw(im)
    for _ in range(34): x = rd.uniform(58, 130); d.rectangle((x, ch-1-rd.random()**2*9, x+rd.choice((0, 1, 1)), ch-1), fill=rd.choice(((92, 78, 104), (64, 54, 80))))
    poe_cena(im, 0, Y1, w, h, 'Recuo: dash para trás, já com a mão no cabo')
    # avanço: uma linha reta, o corpo inteiro vira lâmina
    im = fundo(b2, 60, 93, 251, 141); r = corpo(POSE['avanco']); bicho(im, quadro('cangaceiro', 3, 0), 176, ch); d = ImageDraw.Draw(im)
    for k in range(5): y = ch-34+(k-2)*5; d.line((10+abs(k-2)*16, y, 96-abs(k-2)*6, y), fill=((190, 170, 255), (120, 84, 220), (70, 48, 140))[abs(k-2)])
    for k, a in ((3, .14), (2, .26), (1, .4)): poe(im, r, 112-k*22, ch, 1, a, (116, 74, 220))
    d.line((118, ch-37, 238, ch-37), fill=(150, 110, 255)); d.line((150, ch-36, 250, ch-36), fill=(245, 240, 255)); poe(im, r, 112, ch); luz(im, 176, ch-36, 26, (150, 110, 255), .9)
    poe_cena(im, 1012, Y1, w, h, 'Avanço: segura o triângulo e solta')
    # finalização: espadas negras
    im = fundo(b1, 205, 93, 251, 141, .5); luz(im, 168, 60, 95, (70, 40, 150), .7); d = ImageDraw.Draw(im); alvo = 168
    for i, x in enumerate((134, 150, 186, 203)): raio(d, x+6, 0, x, ch-4, i, (96, 70, 200))
    raio(d, 176, 0, alvo, ch-30, 11, (214, 200, 255), 2); raio(d, 160, 0, alvo, ch-30, 23, (150, 120, 255))
    for x, dx in ((138, -10), (200, 10)): espada_ceu(d, x, ch-1, 60, dx)
    bicho(im, quadro('cangaceiro', 3, 1), alvo, ch); d = ImageDraw.Draw(im)
    for x, dx, y in ((158, -7, ch-2), (180, 7, ch-2), (168, 0, ch-16)): espada_ceu(d, x, y, 66, dx)
    for x, y in ((112, 44), (224, 40), (126, 24), (212, 18)): espada_ceu(d, x, y, 44, 0)
    luz(im, alvo, ch-30, 34, (170, 130, 255), .8); poe(im, corpo({**POSE['parado'], 'vento': 2.75, 'onda': .7}), 58, ch, -1)
    poe_cena(im, 0, Y2, w, h, 'R cheio: espadas negras descem com os raios')
    # finalização: cortado ao meio, ele já de costas guardando a lâmina
    im = fundo(b2, 20, 93, 251, 141, .62); s = quadro('cangaceiro', 3, 0).transpose(Image.FLIP_LEFT_RIGHT); A, B = s.copy(), s.copy(); a, b = A.load(), B.load()
    for y in range(72):
        for x in range(100):
            if y > 44-(x-50)*.45: a[x, y] = (0, 0, 0, 0)
            else: b[x, y] = (0, 0, 0, 0)
    im.paste(B, (86, ch-70), B); im.paste(A, (97, ch-77), A); d = ImageDraw.Draw(im); d.line((78, ch-2, 206, ch-60), fill=(120, 84, 220), width=3); d.line((70, ch+1, 216, ch-64), fill=(250, 246, 255)); rd = random.Random(9)
    for _ in range(46): t = rd.random(); x, y = 112+t*52+rd.uniform(-5, 8), ch-18-t*24+rd.uniform(-12, 8); d.rectangle((x, y, x+rd.choice((0, 1, 2)), y+rd.choice((0, 1))), fill=rd.choice(((36, 24, 62), (106, 79, 166), (14, 10, 24))))
    poe(im, corpo({**POSE['parado'], 'vento': 2.7, 'cabY': .6}), 216, ch); poe_cena(im, 1012, Y2, w, h, 'R cheio: um corte só, e ele já está do outro lado')
    out.save(saida)
if __name__ == '__main__': folha(*sys.argv[1:4])
