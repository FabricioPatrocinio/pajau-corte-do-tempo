#!/usr/bin/env python3
"""Esboço parado das roupas do Pajau (ideia do usuário, 2026-12-19): lavada, sem camisa, camisa preta.
python3 ferramentas/esbocos/roupas.py  grava docs/conceitos/roupas-pajau.png. Só troca a cor da camisa na figura de frente da prancha."""
import math, sys
from PIL import Image, ImageDraw
sys.path.insert(0, __file__.rsplit('/', 1)[0]); import abertura_nova as N
src = (N.R/'ferramentas/gerar_pajau3.py').read_text().split('# ---------- composição')[0]; ns = {'__file__': str(N.R/'ferramentas/gerar_pajau3.py'), '__name__': 'x'}; exec(src, ns); poli, perto, rec = ns['poli'], ns['perto'], ns['recorta']
lam = perto([(24, 498), (80, 458), (138, 396)], 7); cruz = poli([(126, 376), (134, 376), (150, 396), (146, 404), (132, 392)]); punho = poli([(152, 372), (170, 350), (172, 362), (158, 380)]); ponta = perto([(250, 405), (268, 462)], 5)
FR, BX = rec((90, 205, 280, 544), lambda x, y, c: lam(x, y) or cruz(x, y) or punho(x, y) or ponta(x, y) or (y > 535 and (x < 139 or x > 254 or 169 < x < 210)) or y > 541, segura=poli([(188, 228), (212, 228), (218, 262), (236, 272), (240, 330), (230, 400), (226, 440), (226, 520), (214, 520), (206, 390), (186, 420), (172, 520), (158, 520), (166, 420), (178, 330), (172, 300), (160, 270), (180, 262)]), furos=((198, 500), (198, 525), (192, 515), (167, 335), (165, 325)))
tronco = poli([(189, 254), (206, 258), (212, 262), (217, 284), (219, 310), (219, 337), (191, 337), (190, 300), (189, 276)])
gola = poli([(181, 248), (193, 248), (194, 262), (190, 278), (181, 277)]); gola2 = poli([(206, 255), (214, 258), (221, 271), (212, 274)]); aba = poli([(211, 275), (219, 280), (219, 290), (214, 290)])
barra = poli([(186, 340), (206, 338), (212, 336), (232, 354), (230, 366), (222, 372), (212, 352), (206, 350), (199, 366), (186, 356)])
def rampa(l, cs): t = max(0, min(.999, l/225))*(len(cs)-1); i = int(t); t -= i; return tuple(int(a+(b-a)*t) for a, b in zip(cs[i], cs[i+1]))
PELE = [(38, 22, 30), (75, 67, 73), (119, 106, 115), (148, 132, 143), (160, 143, 155)]; PANO = [(3, 3, 5), (7, 7, 10), (13, 12, 17), (21, 20, 27), (44, 42, 54)]; CASACO = [(8, 7, 11), (20, 18, 25), (30, 28, 36), (40, 37, 46), (52, 48, 58)]; CALCA = [(8, 7, 11), (18, 17, 23), (26, 25, 32), (32, 31, 39), (36, 34, 42)]
decote = poli([(192, 262), (212, 262), (212, 284), (207, 299), (196, 289), (193, 280)])
def corpo(x, y):
    """sombra do peito e da barriga: meio, peitoral, costelas, gomos; luz vem da esquerda"""
    m = 205+(y-280)*.02; u = (x-m)/13; s = .84-.42*abs(u)**2.2-.12*u-.0016*(y-290)
    def risco(v, w): return max(0, 1-abs(v)/w)
    if y > 290: s -= .34*risco(x-m, 1.6)
    s -= .3*risco(y-(299-4*abs(math.sin(u*3))), 2.4)*(1 if abs(u) > .12 else .3)
    if y > 303:
        for Y in (309, 318, 327): s -= .22*risco(y-Y-1.5*abs(u), 1.5)*(1 if abs(u) < .62 else 0)
        for Y in (306, 312, 318): s -= .2*risco(y-Y-(abs(u)-.8)*9, 1.4)*(1 if abs(u) > .62 else 0)
    return s
def veste(tipo):
    o = FR.copy(); p = o.load()
    for y in range(o.height):
        for x in range(o.width):
            if not p[x, y][3]: continue
            X, Y = x+BX[0], y+BX[1]; c = p[x, y]; l = sum(c[:3])/3; fim = None
            if tipo == 'lavada': continue
            if tipo == 'nu':
                if barra(X, Y) and l > 44: fim = rampa(l, CALCA)
                elif tronco(X, Y) and Y >= 274 and not (decote(X, Y) and (l < 178 or Y < 280)):
                    if l > 40 or 193 < X < 217: fim = rampa(205*corpo(X, Y)*.9+l*.1, PELE)
                elif (gola(X, Y) or gola2(X, Y) or aba(X, Y)) and l > 70: fim = rampa(l, CASACO)
                elif tronco(X, Y) and l > 150: fim = rampa(l*.95, PELE)
            elif (barra(X, Y) or gola(X, Y) or gola2(X, Y) or aba(X, Y) or (tronco(X, Y) and (not decote(X, Y) or l > 182))) and l > 44: fim = rampa(l, PANO)
            if fim: p[x, y] = fim+(255,)
    return o
def quadro():
    C = N.cena(480, 226, 37, -230, 280); N.pe(C, N.arvore('tree-3'), 60, 462); N.pe(C, N.ImageOps.mirror(N.arvore('tree-2')), 920, 456); N.chao(C, 458, lambda x: 3*math.sin(x/27))
    for i, t in enumerate(('lavada', 'nu', 'preta')):
        m = N.contraluz(N.viva(N.clareia(veste(t), .58), 1.4), -1 if i else 1, -1, N.OURO, 2, 1.); N.pe(C, m, 200+i*280, 462)
    N.escurece(C, 470, 540, .7); return C.convert('RGB').crop((0, 40, N.W, 500))
if __name__ == '__main__': quadro().resize((1920, 920), 0).save(N.R/'docs/conceitos/roupas-pajau.png'); print('ok')
