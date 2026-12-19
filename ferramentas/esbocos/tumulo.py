#!/usr/bin/env python3
"""Esboço parado: Pajau sai do túmulo, no tamanho do jogo (usuário, 2026-12-19: nada de close gigante).
python3 ferramentas/esbocos/tumulo.py  grava docs/conceitos/saida-do-tumulo.png"""
import math, random, sys
from PIL import Image, ImageDraw
sys.path.insert(0, __file__.rsplit('/', 1)[0]); import abertura_nova as N
Y, CX = 430, 470                                           # chão e meio da cova
E = .5                                                     # mesma escala do jogo: 114 pontos de altura em pé
def perfil(x):
    """terra revirada: um monte de cada lado da cova"""
    return -20*math.exp(-((x-CX+66)/24)**2)-12*math.exp(-((x-CX-64)/24)**2)+3*math.sin(x/29)
BAIXO = N.baixo()
def terra(C, sem, n, x, y, ex, ey):
    r = random.Random(sem); d = ImageDraw.Draw(C)
    for _ in range(n):
        a, b = int(r.gauss(x, ex))//2*2, int(y-abs(r.gauss(0, ey)))//2*2; z = r.choice((2, 2, 2, 4, 6)); d.rectangle((a, b, a+z-1, b+z-1), fill=r.choice([(32, 22, 30), (58, 40, 40), (92, 62, 48), (140, 94, 62)]))
NAT = N.R/'assets/terceiros/ansimuz-natureza'
def chao(C, y, f):
    """terra comum, sem caveiras"""
    t = N.tinge(N.x2(Image.open(NAT/'terra.png').convert('RGBA').crop((224, 4, 304, 64))), (20, 13, 24), (150, 96, 78), .8, 1.7); p = t.load()
    for b in range(t.height):                              # escurece para baixo
        for a in range(t.width):
            k = 1-.8*N.pontilha(min(.99, b/74), a//2, b//2, 6)/6; c = p[a, b]; p[a, b] = (int(c[0]*k), int(c[1]*k), int(c[2]*k), c[3])
    cp = N.tinge(N.x2(Image.open(N.CEM/'tileset.png').convert('RGBA').crop((64, 60, 128, 69))), (14, 12, 24), (170, 140, 84), .5, 1.25)
    for x in range(N.W):
        Y0 = round((y+f(x))/2)*2; C.paste((11, 8, 16, 255), (x, Y0+24, x+1, N.H)); C.alpha_composite(t.crop((x % 160, 0, x % 160+1, min(t.height, N.H-Y0+6))), (x, Y0-6))
        if abs(x-CX) > 84+6*math.sin(x*.7): C.alpha_composite(cp.crop((x % 128, 0, x % 128+1, 10+2*((x//2*7+x//6*5) % 5))), (x, Y0-10))
def arvore(g=1.35):
    a = Image.open(NAT/'arvore.png').convert('RGBA'); a = a.crop((0, 0, a.width, 234)); return N.tinge(N.x2(a), (22, 13, 26), (232, 142, 92), .6, g)
def corpo(C, G, passo):
    """Pajau na cova; G é o chão da frente, que o cobre"""
    if passo == 1:
        w, h = BAIXO.size; q = Image.new('L', (w, h)); ImageDraw.Draw(q).polygon([(w-1470+x, h-978+y) for x, y in ((1406, 896), (1424, 900), (1436, 930), (1446, 960), (1458, 972), (1458, 978), (1435, 978), (1430, 960), (1416, 936))], fill=255); b = BAIXO.copy(); b.putalpha(N.ImageChops.multiply(q, b.getchannel('A'))); b = b.crop(b.getbbox()).transpose(Image.FLIP_TOP_BOTTOM).rotate(-14, Image.BICUBIC, expand=True)
        b = N.contraluz(N.lama(N.escala(b, .58), .7, 4), 1, -1, N.OURO, 1, 1.6); terra(C, 4, 70, CX+4, Y+4, 20, 30); N.poe(C, b, CX-12, Y-40); C.alpha_composite(G); terra(C, 14, 16, CX+10, Y+14, 24, 8)
    else:
        p = BAIXO.rotate(26, Image.BICUBIC, expand=True); p = N.contraluz(N.lama(N.escala(p, E), .7, 4), 1, -1, N.OURO, 1, 1.15); p = p.crop(p.getbbox()); px, py = CX+62-p.width, Y-p.height+58; N.poe(C, p, px, py); C.alpha_composite(G)
        mao = p.crop((p.width-30, 0, p.width, p.height)); k = Image.new('L', mao.size); ImageDraw.Draw(k).rectangle((0, 0, mao.width, Y+4-py), fill=255); mao.putalpha(N.ImageChops.multiply(mao.getchannel('A'), k)); N.poe(C, mao, px+p.width-30, py)   # a mão por cima da beirada
        terra(C, 9, 34, CX-8, Y+10, 26, 34); terra(C, 2, 14, CX+54, Y-4, 8, 6)
def cena(passo):
    C = N.cena(640, 262, 11, -60, 268, 40); N.pe(C, arvore(), 262, 440); N.pe(C, N.ImageOps.mirror(arvore(1.1)), 860, 440)
    N.pe(C, N.pedra('stone-4'), 366, 436); N.pe(C, N.pedra('stone-2'), 606, 436); N.pe(C, N.x2(N.abre('bush-large')), 686, 440)
    t = N.pedra('stone-1', 2.).rotate(8, Image.NEAREST, expand=True); N.pe(C, t, CX-50, Y+2)     # a lápide dele, torta, sem nome
    d = ImageDraw.Draw(C); d.ellipse((CX-46, Y-6, CX+46, Y+18), fill=(9, 6, 14))                # boca da cova
    G = Image.new('RGBA', C.size); chao(G, Y, perfil); m = G.getchannel('A'); dm = ImageDraw.Draw(m)
    borda = [(CX-44+i*2, Y+2+round(9*math.sin(i/44*math.pi)+2*math.sin(i*.9))) for i in range(45)]; dm.polygon([(CX-44, 0), *borda, (CX+44, 0)], fill=0); G.putalpha(m)
    corpo(C, G, passo)
    N.cinza(C, 60, 3); N.escurece(C, 456, 530, .8); return C.convert('RGB').crop((230, 196, 710, 476))
if __name__ == '__main__':
    F = Image.new('RGB', (1440, 1700)); F.paste(cena(1).resize((1440, 840), 0), (0, 0)); F.paste(cena(2).resize((1440, 840), 0), (0, 860)); F.save(N.R/'docs/conceitos/saida-do-tumulo.png')
