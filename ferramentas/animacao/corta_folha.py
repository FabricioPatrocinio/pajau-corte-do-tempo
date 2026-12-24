"""Recorta as poses de uma folha da IA: tira o fundo liso e a linha do chão, separa cada pose, alinha pés e quadril. Uso: corta_folha.py folha.png saida_prefixo linha_do_chao escala [poses]
linha_do_chao: primeira linha (y) da sombra embaixo dos pés; escala 0.73 deixa o Pajau na altura do jogo (DP=4)."""
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB'); pre = sys.argv[2]; CH = int(sys.argv[3]); Z = float(sys.argv[4]); N = int(sys.argv[5]) if len(sys.argv) > 5 else 6
W, H = im.size; px = im.load(); bg = px[5, 5]
m = bytearray(W*H)
for y in range(CH):
    for x in range(W):
        if sum(abs(px[x, y][i]-bg[i]) for i in range(3)) > 22: m[y*W+x] = 1
comp = []; vis = bytearray(W*H)
for s in range(W*H):
    if not m[s] or vis[s]: continue
    g = [s]; vis[s] = 1
    for p in g:
        x, y = p % W, p//W
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            X, Y = x+dx, y+dy
            if 0 <= X < W and 0 <= Y < H and m[Y*W+X] and not vis[Y*W+X]: vis[Y*W+X] = 1; g.append(Y*W+X)
    comp.append(g)
comp.sort(key=len, reverse=True); big = comp[:N]
small = comp[N:]
# pedaços soltos (cabelo, fiapos) vão para a pose mais próxima
cx = [sum(p % W for p in g)/len(g) for g in big]
for g in small:
    if len(g) < 4: continue
    x = sum(p % W for p in g)/len(g); big[min(range(N), key=lambda i: abs(cx[i]-x))].extend(g)
big.sort(key=lambda g: min(p % W for p in g))
Q = []
for g in big:
    xs = [p % W for p in g]; ys = [p//W for p in g]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    c = Image.new('RGBA', (x1-x0+1, y1-y0+1)); C = c.load()
    for p in g: C[p % W-x0, p//W-y0] = (*px[p % W, p//W], 255)
    # quadril: média x das colunas nas linhas do tronco e coxas (sem a espada fina)
    band = [p % W for p in g if y1-170 < p//W < y1-90]
    hip = sum(band)/len(band)-x0
    Q.append((c, hip, y1-y0))
S = 900; o = []
for c, hip, fy in Q:
    c = c.resize((round(c.width*Z), round(c.height*Z)), Image.LANCZOS)
    f = Image.new('RGBA', (S, round(560*Z)+40)); f.alpha_composite(c, (round(S/2-hip*Z), f.height-20-c.height)); o.append(f)
bb = None
for f in o:
    b = f.getbbox(); bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
o = [f.crop(bb) for f in o]
for i, f in enumerate(o): f.save(f'{pre}_{i}.png')
G = []
for f in o:
    g = Image.new('RGB', f.size, (58, 52, 66)); g.paste(f, (0, 0), f); G.append(g.resize((g.width*2, g.height*2), Image.NEAREST))
G[0].save(pre+'.gif', save_all=True, append_images=G[1:], duration=110, loop=0)
print(len(o), o[0].size)
