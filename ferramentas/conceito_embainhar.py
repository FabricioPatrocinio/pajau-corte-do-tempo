#!/usr/bin/env python3
"""Animação de estudo: avançar, cortar e guardar (docs/14-conceito-pajau.md). Não é usada pelo jogo.
Uso: python3 ferramentas/conceito_embainhar.py fundo.png saida.gif [folha.png]"""
import math, random, sys
from PIL import Image, ImageDraw
from conceito_pajau import POSE, corpo, poe, quadro, fundo, luz
W, A, CH, ALVO, INI, FIM = 220, 118, 108, 88, 34, 146
DIR = 2.62; c, s = math.cos(DIR), math.sin(DIR)
def na_boca(boca, n): return (boca[0]-c*n, boca[1]-s*n)
def guarda(boca, n, **k):                          # n = quanto de lâmina ainda está fora
    return dict(hip=(0, -25), inc=.06, pes=[(-9, 0), (7, 0)], mao=na_boca(boca, n), mao2=(boca[0]-1, boca[1]+1), arma='solta', l_frente=True, esp=DIR, n=n, bainha=(*boca, DIR), vento=2.5, cab=.8, cabY=.8, **k)
EMPE = {**POSE['parado'], 'vento': 2.2, 'cabY': .6}
CORTE = {**POSE['avanco']}
SACODE = dict(hip=(0, -23), inc=.16, pes=[(-13, 0), (9, 0)], mao=(16, -25), mao2=(3, -24), arma='solta', l_frente=True, esp=.42, bainha=(2, -23, 2.8), vento=2.9, cab=1, cabY=1)
GIRA = dict(hip=(0, -24.5), inc=.04, pes=[(-11, 0), (8, 0)], mao=(15, -37), mao2=(1, -23), arma='solta', l_frente=True, esp=-1.5, bainha=(0, -23, DIR), vento=2.7, cab=.8, cabY=.6)
B0, B1 = (-3, -20), (4, -26)
def mistura(a, b, k):
    o = dict(b)
    for q in ('hip', 'mao', 'mao2', 'bainha'): o[q] = tuple(x+(y-x)*k for x, y in zip(a[q], b[q]))
    o['pes'] = [tuple(x+(y-x)*k for x, y in zip((*p, 0)[:3], (*q, 0)[:3])) for p, q in zip(a['pes'], b['pes'])]
    for q, d in (('inc', .04), ('esp', DIR), ('vento', 2.2), ('cab', 0), ('cabY', 0), ('cabelo', 0)): o[q] = a.get(q, d)+(b.get(q, d)-a.get(q, d))*k
    return o
suave = lambda k: k*k*(3-2*k)
def metades(im, k):
    q = quadro('cangaceiro', 3, 0).transpose(Image.FLIP_LEFT_RIGHT); X, Y = q.copy(), q.copy(); a, b = X.load(), Y.load()
    for y in range(72):
        for x in range(100): (a if y > 44-(x-50)*.45 else b)[x, y] = (0, 0, 0, 0)
    f = int(255*max(0, 1-max(0, k-.45)/.55))
    for m, dx, dy in ((Y, -2*k, 0), (X, 11*k, -5*k+16*k*k)): m.putalpha(m.getchannel('A').point(lambda v: v*f//255)); im.paste(m, (round(ALVO-50+dx), round(CH-70+dy)), m)
    d = ImageDraw.Draw(im); rd = random.Random(7)
    for _ in range(int(70*min(1, k*3)*(1-k*.6))):
        t = rd.random(); v = rd.uniform(8, 34)*k; x, y = ALVO-16+t*34, CH-16-t*22; an = rd.uniform(-2.8, -.3); d.point((x+math.cos(an)*v, y+math.sin(an)*v+18*k*k), fill=rd.choice(((106, 79, 166), (150, 110, 255), (30, 20, 52))))
def cena(bg, pose, x, t, inteiro=True, corte=0, k=0, onda=0, ecos=(), clique=0):
    im = bg.copy()
    if corte: im = Image.blend(im, Image.new('RGB', im.size, (10, 6, 30)), .5*corte)
    if inteiro: q = quadro('cangaceiro', 3 if corte else 0, int(t*4) % 4 if not corte else 0).transpose(Image.FLIP_LEFT_RIGHT); im.paste(q, (ALVO-50, CH-70), q)
    else: metades(im, k)
    for ex, al in ecos: poe(im, corpo(POSE['avanco']), ex, CH, 1, al, (116, 74, 220))
    poe(im, corpo({**pose, 'onda': onda}), x, CH); d = ImageDraw.Draw(im)
    if corte and inteiro: d.line((ALVO-26, CH-14, ALVO+28, CH-38), fill=tuple(int(v*(.45+.55*corte)) for v in (214, 200, 255)))
    if clique: luz(im, x+4, CH-26, 22*clique, (200, 210, 255), 1); d.line((x+4-30*clique, CH-26, x+4+30*clique, CH-26), fill=(245, 245, 255)); d.line((ALVO-60*clique, CH+1, ALVO+62*clique, CH-53), fill=(250, 246, 255))
    return im
def main(arq, gif, folha=None):
    bg = fundo(arq, 60, 270-18-A, W, A, .2); Q = []; t = 0
    def q(ms, *a, marca=False, **k):
        nonlocal t; Q.append((cena(bg, *a, **{'t': t, 'onda': t*7, **k}), ms, marca)); t += ms/1000
    for _ in range(8): q(80, EMPE, INI)
    for i in range(5): q(40, mistura(EMPE, {**POSE['recuo'], 'vento': 2.9}, suave((i+1)/5)), INI-i, marca=i == 4)
    q(130, {**POSE['recuo'], 'vento': 2.9}, INI-5)
    for i, x in enumerate((58, 102, 134)): q(30, CORTE, x, corte=1, ecos=[(x-16*j, .4/j) for j in (1, 2, 3)], marca=i == 1)
    for i in range(5): q(40, CORTE, FIM-6+i*1.5, corte=1, ecos=[(FIM-20-8*j, .3/j*(1-i/5)) for j in (1, 2, 3)])
    q(140, CORTE, FIM, corte=1)
    for i in range(5): q(40, mistura(CORTE, SACODE, suave((i+1)/5)), FIM, corte=.9)
    q(150, SACODE, FIM, corte=.9, marca=True)
    for i in range(5): q(40, mistura(SACODE, GIRA, suave((i+1)/5)), FIM, corte=.85)
    g0 = guarda(B0, 26)
    for i in range(4): q(40, {**mistura({**GIRA, 'esp': -1.5}, {**g0, 'esp': DIR-math.tau}, suave((i+1)/5)), 'n': None}, FIM, corte=.85)
    for i in range(13):                          # entra devagar...
        k = suave(i/12); b = tuple(p+(r-p)*k for p, r in zip(B0, B1)); q(60, guarda(b, round(26-20*k)), FIM, corte=.85, marca=i == 6)
    for _ in range(5): q(80, guarda(B1, 6), FIM, corte=.85)      # ...para antes do fim
    for i in range(4): q(45, guarda(B1, 0), FIM, inteiro=False, k=.02+i*.03, clique=(1, .8, .5, .2)[i], corte=.5-i*.12, marca=i == 0)      # ...e fecha seco
    for i in range(16): q(55, mistura({**guarda(B1, 0), 'arma': 'bainha'}, EMPE, suave(min(1, i/7))), FIM, inteiro=False, k=.12+i*.058, marca=i == 5)
    for _ in range(8): q(90, EMPE, FIM, inteiro=False, k=1)
    z = [i.resize((W*4, A*4), Image.NEAREST) for i, _, _ in Q]; pal = z[0].quantize(200); base = Image.new('RGB', (W*4, A*8)); base.paste(z[18], (0, 0)); base.paste(z[-26], (0, A*4)); d = ImageDraw.Draw(base)
    for i, cor in enumerate(((168, 28, 50), (212, 48, 69), (116, 16, 29), (88, 60, 90), (112, 24, 52), (176, 160, 166), (159, 228, 255))): d.rectangle((i*120, 0, i*120+119, 110), fill=cor)
    pal = base.quantize(255)
    f = [i.quantize(palette=pal, dither=0) for i in z]; f[0].save(gif, save_all=True, append_images=f[1:], duration=[m for _, m, _ in Q], loop=0, optimize=False); print(len(Q), 'quadros', sum(m for _, m, _ in Q)/1000, 's')
    if folha:
        M = [i for i, _, m in Q if m]; o = Image.new('RGB', (W*3*3, A*3*math.ceil(len(M)/3)))
        for i, m in enumerate(M): o.paste(m.resize((W*3, A*3), 0), (i % 3*W*3, i//3*A*3))
        o.save(folha)
main(*sys.argv[1:])
