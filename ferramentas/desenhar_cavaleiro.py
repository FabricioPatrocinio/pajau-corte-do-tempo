#!/usr/bin/env python3
"""Desenha o Sineiro, cavaleiro do capítulo 4 (arte própria do projeto).

Uso: python3 ferramentas/desenhar_cavaleiro.py [pasta-da-folha-de-conferência]     (precisa de Pillow)
Saída: assets/gerados/cavaleiro.png (atlas das duas fases) e jogo/js/cavaleiro-dados.js. Nunca edite a saída à mão.

Mesmo método do Pajau (desenhar_pajau.py), com três coisas a mais:
  · as poses são escritas em coordenadas de CHÃO. 'r' é a raiz: quanto o corpo já andou. O jogo soma r à posição do chefe,
    então o pé que está apoiado não escorrega nem um pixel.
  · as duas mãos seguram a arma de verdade: a mão da frente corre pela haste até onde o braço alcança.
  · lona e tiras de couro são simuladas quadro a quadro, então chegam atrasadas em relação ao corpo.
(0,0) é o chão entre os pés, x para a frente (direita), y negativo para cima. 1 m = 29 px: ele tem 2,3 m, fora a argola do sino.
"""
import json, math, random, sys
from pathlib import Path
from PIL import Image, ImageDraw

RAIZ = Path(__file__).resolve().parent.parent
S, C, PI, TAU = math.sin, math.cos, math.pi, math.tau
def h(s): return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), 255)
def pal(s): return [h(c) for c in s.split()]
# do escuro para o claro; o último tom é o fio de luz
FERRO = pal('0f1015 1f2128 363942 5a5e66 a9a699')
FERRO_F = pal('0a0a0e 13141a 202229 333640 565a64')          # lado de longe
BRONZE = pal('16130f 2e281b 544629 80693a c9b478')           # o sino que ele usa de elmo
LATA = pal('1c2329 37434d 566773 7d919b c4d2d2')             # capô de carro que virou ombreira
COURO = pal('0f0b0a 211815 382922 54402f 7a6146')
LONA = pal('17150f 2b271c 453d2b 655a3e 8d7f57')             # lona de caminhão
FERRUGEM, FERRUGEM_C, ZINABRE = h('5c2f1d'), h('93502c'), h('4d6f5f')
PAU = pal('120d0b 2a1f18 463528 6d553d')
BRASA = {1: pal('3a0a0c 8a1a1c ff4a3c ffd0b0'), 2: pal('6a1a10 d8401c ff9a45 fff0c8')}
COXA, CANELA, BRACO, ANTE = 17, 17, 12.5, 13
L0, L1, LAM = 25, 38, 30            # haste atrás e à frente da mão de perto; lâmina

def ik(a, b, l1, l2, lado):
    dx, dy = b[0]-a[0], b[1]-a[1]; d = max(.01, min(math.hypot(dx, dy), l1+l2-.05)); ang = math.atan2(dy, dx)
    c = max(-1, min(1, (l1*l1+d*d-l2*l2)/(2*l1*d))); m = ang+lado*math.acos(c)
    return (a[0]+C(m)*l1, a[1]+S(m)*l1), (a[0]+C(ang)*d, a[1]+S(ang)*d)

class Tela:
    def __init__(s): s.p = {}
    def px(s, x, y, c):
        if c: s.p[(math.floor(x+.5), math.floor(y+.5))] = c
    def linha(s, a, b, c, e=1):
        n = int(max(abs(b[0]-a[0]), abs(b[1]-a[1])))+1
        for i in range(n+1):
            for k in range(e): s.px(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n+k, c)
    def quad(s, pts, c):
        ys = [p[1] for p in pts]
        for y in range(math.ceil(min(ys)-.5), math.floor(max(ys)+.5)+1):
            xs = sorted(x0+(y+.01-y0)*(x1-x0)/(y1-y0) for (x0, y0), (x1, y1) in zip(pts, pts[1:]+pts[:1]) if (y0 <= y+.01) != (y1 <= y+.01))
            for a, b in zip(xs[::2], xs[1::2]):
                for x in range(math.ceil(a-.5), math.floor(b+.5)+1): s.p[(x, y)] = c(x, y) if callable(c) else c
    def forma(s, o, eu, ev, caixa, f):
        """Peça rígida: percorre os pixels e pergunta a cor em (u, v), o sistema da própria peça. Assim o desenho gira junto com ela."""
        det = eu[0]*ev[1]-eu[1]*ev[0]
        if abs(det) < 1e-3: return
        u0, u1, v0, v1 = caixa; q = [(o[0]+eu[0]*u+ev[0]*v, o[1]+eu[1]*u+ev[1]*v) for u in (u0, u1) for v in (v0, v1)]
        for y in range(math.floor(min(p[1] for p in q)), math.ceil(max(p[1] for p in q))+1):
            for x in range(math.floor(min(p[0] for p in q)), math.ceil(max(p[0] for p in q))+1):
                dx, dy = x-o[0], y-o[1]; u = (dx*ev[1]-dy*ev[0])/det; v = (eu[0]*dy-eu[1]*dx)/det
                if u0 <= u <= u1 and v0 <= v <= v1:
                    c = f(u, v)
                    if c: s.p[(x, y)] = c
    def placa(s, a, b, la, lb, T, marcas=(), aba=True):
        """Peça de armadura entre duas juntas. Luz de cima e da frente; a aba clara no começo separa uma placa da outra."""
        d = math.hypot(b[0]-a[0], b[1]-a[1]) or 1; eu = ((b[0]-a[0])/d, (b[1]-a[1])/d); ev = (-eu[1], eu[0]); lado = 1 if ev[0]*.62-ev[1]*.78 > 0 else -1
        def f(u, v):
            t = u/d; l = la+(lb-la)*t
            if abs(v) > l: return None
            k = v*lado/l
            for (mt, mk, r, c) in marcas:
                if math.hypot((t-mt)*d, (k-mk)*l) < r: return c
            if aba and u < 1: return T[4] if k > -.2 else T[2]
            return T[4] if k > .72 else T[3] if k > .3 else T[2] if k > -.25 else T[1] if k > -.7 else T[0]
        s.forma(a, eu, ev, (0, d, -max(la, lb), max(la, lb)), f)

# ---------- peças ----------
def elmo(T, o, ang, fase, olho):
    """Um sino de bronze rachado, de boca para baixo. A fenda dos olhos foi cortada nele."""
    ca, sa = C(ang), S(ang); B = BRASA[fase]
    def larg(v): return 9.6-v*.7 if v < 2.4 else 7.9-(v-2.4)*.12 if v < 11 else 6.9*math.sqrt(max(0, 1-((v-11)/5.4)**2))
    def f(u, v):
        if v > 15.6:                                         # argola por onde o sino ficava pendurado
            r = math.hypot(u, v-17.4); return (BRONZE[4] if u > 0 else BRONZE[2]) if 1.1 < r < 2.5 else None
        w = larg(v)
        if abs(u) > w: return None
        k = u/w
        if 5.4 < v < 8.2 and u > .6:                         # fenda dos olhos
            if u > w-1.2: return BRONZE[1]
            return B[3] if 3.4 < u < 5.4 and 5.9 < v < 7.6 and olho else B[1] if 2 < u and olho else h('0a0506')
        fr = 3.4-(v-8)*.62+(1.1 if 10 < v < 12.2 else 0)      # rachadura que sobe da fenda
        if v >= 8.2 and v < (12.6 if fase == 1 else 16) and abs(u-fr) < (.55 if fase == 1 else .8): return BRONZE[0] if fase == 1 else B[2]
        fb = 3+.9*S(v*2.3)
        if v <= 5.4 and abs(u-fb) < (.5 if fase == 1 else .75) and (fase == 2 or v > 2.4): return B[2] if fase == 2 else BRONZE[0]
        if fase == 2 and abs(u-(fr-2.4-(v-9)*.2)) < .6 and 9.5 < v < 13: return B[1]
        if v < 1.1: return BRONZE[4] if k > -.1 else BRONZE[3]
        if v < 2.2: return BRONZE[2] if k > .2 else BRONZE[0]
        if 3.2 < v < 4.2: return BRONZE[4] if k > .35 else BRONZE[3] if k > -.5 else BRONZE[2]      # friso do sino
        if fase == 1 and -.8 < k < -.3 and 5 < v < 11 and (v*1.7+u) % 6 < 2.6: return ZINABRE
        return BRONZE[4] if .5 < k < .74 and v > 8 else BRONZE[3] if k > .05 else BRONZE[2] if k > -.45 else BRONZE[1] if k > -.85 else BRONZE[0]
    T.forma(o, (ca, sa), (sa, -ca), (-10, 10, 0, 20), f)
    return (o[0]+ca*4.4+sa*6.8, o[1]+sa*4.4-ca*6.8)

def ombreira(T, o, ang):
    """Pedaço de capô batido a martelo: a aba sobe do lado do pescoço. É o que faz a silhueta dele ser torta."""
    ca, sa = C(ang), S(ang)
    def f(u, v):
        topo = 6.2*math.sqrt(max(0, 1-(u/8.8)**2))+(max(0, 3-abs(u+5.4))*.9 if u < -2 else 0); base = -4.6+abs(u+1)*.3
        if v > topo or v < base or abs(u) > 8.6: return None
        if v < base+1.4: return LATA[1] if (u*1.3) % 3 < 2 else FERRUGEM
        if v > topo-1.3: return LATA[4]
        if math.hypot(u-4.5, v-.5) < 2.1 or (u < -4 and v < 1): return FERRUGEM if (u+v*2) % 3 < 1.6 else FERRUGEM_C
        if abs(v-1.6-u*.12) < .5: return LATA[0]                # vinco
        k = v/8+u*.045; return LATA[3] if k > .55 else LATA[2] if k > .05 else LATA[1]
    T.forma(o, (ca, sa), (sa, -ca), (-10, 10, -5, 13), f)

def lamina(u, v):
    """Foice de roçar de cabo longo, forjada de mola de caminhão. v positivo = lado do fio. O bico volta para o fio: é um gancho."""
    if u < 5: return FERRO[4 if v > .8 else 2 if v > -1 else 0] if abs(v) < 2.6 else None       # encaixe
    costas = -2.6-(4.6*(1-abs(u-12)/3) if abs(u-12) < 3 else 0)                                  # esporão nas costas
    fio = 3.1+(u-5)*.05 if u < 17 else 3.7+((u-17)/9)**1.7*8.6 if u < 26 else 12.3-((u-26)/4)**2*13
    dentro = -9 if u < 22 else -9
    if v < costas or v > fio or (u > 26 and v < -2.6+(u-26)*1.6): return None
    if u < 24 and v > 7.2 and v < 4+(24-u)*1.6: return None                                      # vão entre o bico e a lâmina
    if v > fio-1.25: return h('f1ead2') if u > 7 else FERRO[4]
    if v > fio-2.3: return h('a9a496')
    if (u*.9+v*2.1) % 9 < 1.5: return FERRUGEM
    return FERRO[3] if v > .3 else FERRO[2] if v > costas+1.1 else FERRO[1]

class Arma:
    """Haste + lâmina + badalo. a = ângulo; ch achata o giro (golpe que vem na direção da tela); rot inclina esse giro; desl corre a haste para a frente."""
    def __init__(s, P):
        s.g = P['arma']; a, ch, rot = P['a'], P.get('ch', 1), P.get('rot', 0); x, y = C(a), S(a)*ch
        s.v = (x*C(rot)-y*S(rot), x*S(rot)+y*C(rot)); s.k = math.hypot(*s.v); s.desl = P.get('desl', 0); s.gume = 1 if P.get('gume', 1) >= 0 else -1
        k = max(s.k, .05); s.n = (-s.v[1]/k*s.gume, s.v[0]/k*s.gume)
    def em(s, u, v=0): return (s.g[0]+s.v[0]*(u+s.desl)+s.n[0]*v, s.g[1]+s.v[1]*(u+s.desl)+s.n[1]*v)
    def desenha(s, T, chao=None):
        a, b = s.em(-L0), s.em(L1); d = math.hypot(b[0]-a[0], b[1]-a[1]) or 1; n = int(d*1.5)+1
        ox, oy = (0, 1) if abs(b[0]-a[0]) > abs(b[1]-a[1]) else (1, 0)
        for i in range(n+1):
            t = i/n; x, y = a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t; q = int(t*(L0+L1))
            T.px(x-ox, y-oy, PAU[3] if q % 13 > 2 else FERRO[4]); T.px(x, y, PAU[2] if q % 13 > 2 else FERRO[2]); T.px(x+ox, y+oy, PAU[0])
        # badalo: a peça que batia dentro do sino virou o contrapeso
        def bad(u, v):
            r = 1.4 if u < 3 else 3.7*math.sqrt(max(0, 1-((u-6.4)/3.9)**2)); 
            return None if abs(v) > r else FERRO[4] if v < -r*.45 else FERRO[2] if v < r*.4 else FERRO[0]
        k = max(s.k, .3); e = (s.v[0]/max(s.k, .05), s.v[1]/max(s.k, .05)); T.forma(a, (-e[0]*k, -e[1]*k), (e[1], -e[0]) if e[0] > 0 else (-e[1], e[0]), (0, 10.4, -4, 4), bad)
        T.forma(b, (e[0]*k, e[1]*k), s.n, (0, LAM+.5, -8, 13), lamina)

def rastro(T, fila, r, fase):
    """Quadro de borrão: a lâmina pinta o caminho por onde acabou de passar. fila = armas da mais velha para a mais nova."""
    cor = pal('2a2630 5c5044 cfc2a0 fff6e2') if fase == 1 else pal('3a1214 a8321a ff9a4c fff3dc'); n = len(fila)-1; m = lambda p: (p[0]-r, p[1])
    for i in range(n):
        a, b = fila[i], fila[i+1]
        if math.hypot(a.em(L1+LAM)[0]-b.em(L1+LAM)[0], a.em(L1+LAM)[1]-b.em(L1+LAM)[1]) < .3: continue
        f0, f1 = i/n, (i+1)/n; larg = lambda t: LAM*(.1+.62*t**.8)
        for c, x0, x1, corta in ((0, 1, .62, 0), (1, .7, .3, .12), (2, .42, .12, .36), (3, .16, 0, .5)):      # de dentro para fora
            if f1 < corta: continue
            z = lambda t: max(0, (t-corta)/(1-corta))**.5 if corta else 1; e = lambda t, x: L1+LAM-larg(t)*x*z(t)
            T.quad([m(a.em(e(f0, x0))), m(a.em(e(f0, x1))), m(b.em(e(f1, x1))), m(b.em(e(f1, x0)))], cor[c])

# ---------- panos: correntes com peso e atraso ----------
class Panos:
    LON, COU = 6, 5
    def __init__(s): s.c = None; s.t = 0; s.rnd = random.Random(7)
    def passo(s, anc, dt, fase, sub=5):
        n = [10]*s.LON+[5]*s.COU; seg = [4.3 if fase == 1 else 3.5]*s.LON+[3.1]*s.COU
        if s.c is None: s.c = [[[a[0]-k*g*.25, a[1]+k*g*.95]*2 for k in range(m)] for a, m, g in zip(anc, n, seg)]; s.ant = anc
        for q in range(sub):
            s.t += dt/sub; e = dt/sub; u = (q+1)/sub
            for i, c in enumerate(s.c):
                lona = i < s.LON; a = [s.ant[i][j]+(anc[i][j]-s.ant[i][j])*u for j in (0, 1)]; c[0][0:2] = a; ar = .004**(e*(1.6 if lona else 2.2))
                for k in range(1, len(c)):
                    p = c[k]; vx, vy = (p[0]-p[2])*ar, (p[1]-p[3])*ar; p[2], p[3] = p[0], p[1]
                    vento = -(120+80*S(s.t*2.1-k*.5+i*.35)) if lona else -12+8*S(s.t*2-k)
                    p[0] += vx+vento*e*e; p[1] += vy+(620 if lona else 700)*e*e+(S(s.t*3.7-k*.8+i)*60*e*e if lona else 0)
                for _ in range(4):
                    for k in range(1, len(c)):
                        A, p = c[k-1], c[k]; dx, dy = p[0]-A[0], p[1]-A[1]; d = math.hypot(dx, dy) or 1; f = (d-seg[i])/d; pa = 0 if k == 1 else .35
                        A[0] += dx*f*pa; A[1] += dy*f*pa; p[0] -= dx*f*(1-pa); p[1] -= dy*f*(1-pa)
                        if lona: p[1] = max(p[1], c[0][1]-1-k*.7); p[0] = min(p[0], c[0][0]+3)      # não vira do avesso nem passa para a frente dele
                        if p[1] > -.5: p[1] = -.5; p[2] += (p[0]-p[2])*.5
        s.ant = anc
    def lona(s, T, r, fase):
        cs = s.c[:s.LON]
        for i in range(s.LON-1):
            a, b = cs[i], cs[i+1]; m = len(a)-1; fim = m-(i*7 % 3)*.8-(1 if fase == 2 else 0)
            for k in range(m):
                if k >= fim: continue
                q = [(a[k][0]-r, a[k][1]), (b[k][0]-r, b[k][1]), (b[k+1][0]-r, b[k+1][1]), (a[k+1][0]-r, a[k+1][1])]; dob = S(i*2.1+k*.45+s.t*1.4)
                def cor(x, y, i=i, k=k, dob=dob):
                    if fase == 2 and k > fim-2.2 and (x*3+y*5) % 7 < 3: return BRASA[2][1 if (x+y) % 2 else 2] if k > fim-1.3 else LONA[0]
                    if k >= m-3 and (x*5+y*3+i) % 7 < 1: return None
                    if k in (5, 6) and i != 2: return h('6f6a58') if dob > -.2 else h('45423a')                      # faixa clara, quase apagada
                    return LONA[4] if i == s.LON-2 and dob > .2 else LONA[3] if dob > .45 else LONA[2] if dob > -.25 else LONA[1] if dob > -.8 else LONA[0]
                novo = Tela(); novo.quad(q, cor)
                for p, c in novo.p.items():
                    if c: T.p[p] = c
    def tiras(s, T, r, quais):
        for i in quais:
            c = s.c[s.LON+i]
            for k in range(1, len(c)):
                a, b = (c[k-1][0]-r, c[k-1][1]), (c[k][0]-r, c[k][1])
                for o, t in ((-1.4, 1), (-.5, 2), (.5, 2), (1.3, 4 if i >= 3 else 3)): T.linha((a[0]+o, a[1]), (b[0]+o*(1-.12*k), b[1]), COURO[t] if k < len(c)-1 or o < 1 else COURO[1])
                if k == 2: T.px(b[0], b[1], FERRO[4])

# ---------- o corpo ----------
def corpo(P):
    ln = P.get('inc', .08); hip = P['hip']; u, f = (S(ln), -C(ln)), (C(ln), S(ln)); q = lambda alt, fr: (hip[0]+u[0]*alt+f[0]*fr, hip[1]+u[1]*alt+f[1]*fr)
    gi = P.get('gira', 0); return q, q(19, 3.4-gi), q(18.6, -2.6+gi)
def ancoras(P):
    q, _, _ = corpo(P); n = Panos.LON; return [q(21.5-6*i/(n-1)*(1-i/(n-1)*.4), 1.5-10*i/(n-1)) for i in range(n)][::-1]+[q(-1, -5+2.4*i) for i in range(Panos.COU)]

def segura(P, ombro_l, ombro_p):
    """Encosta a arma nas mãos: se o punho ficou longe, ela vem; e a mão da frente corre pela haste até onde o braço dá."""
    A = Arma(P); m1 = A.em(-A.desl); dx, dy = m1[0]-ombro_p[0], m1[1]-ombro_p[1]; d = math.hypot(dx, dy); lim = BRACO+ANTE-.6
    if d > lim: P = dict(P, arma=(ombro_p[0]+dx/d*lim, ombro_p[1]+dy/d*lim)); A = Arma(P); m1 = A.em(-A.desl)
    if 'mao2' in P: return A, m1, P['mao2']
    alvo = P.get('d', 18); melhor = min((abs(k*.5-alvo)+max(0, math.hypot(A.em(k*.5-A.desl)[0]-ombro_l[0], A.em(k*.5-A.desl)[1]-ombro_l[1])-lim)*40, k*.5) for k in range(-30, 64) if abs(k*.5) > 5)[1]
    return A, m1, A.em(melhor-A.desl)

def desenha(P, panos, fase, fila=None):
    T = Tela(); r = P.get('r', 0); P = dict(P); 
    for c in ('hip', 'arma', 'mao', 'mao2'):
        if c in P: P[c] = (P[c][0]-r, P[c][1])
    P['pes'] = [(p[0]-r,)+tuple(p[1:]) for p in P['pes']]
    q, ol, op = corpo(P); hip, ln = P['hip'], P.get('inc', .08); tem = 'arma' in P
    if tem: A, m1, m2 = segura(P, ol, op)
    else: A, m1, m2 = None, P['mao'], P['mao2']
    panos.lona(T, r, fase)
    atras = P.get('atras', 0) > .5
    # braço de longe
    cot, mao2 = ik(ol, m2, BRACO, ANTE, P.get('cot2', 1))
    T.placa(ol, cot, 3.4, 2.7, FERRO_F); T.placa(cot, mao2, 2.9, 2.2, FERRO_F)
    if tem and atras: A.desenha(T)
    pe_xy = []
    def perna(pe, des, F, perto):
        g = pe[2] if len(pe) > 2 else 0; qd = (hip[0]+des, hip[1]+1); torn = (pe[0]-1.5-S(g)*1.5, pe[1]-3.6-abs(S(g))*2.5)
        jo, to = ik(qd, torn, COXA, CANELA, -1); pe_xy.append(to)
        T.placa(qd, jo, 4.9, 3.6, F, ((.45, -.2, 1.4, FERRUGEM),) if perto else ()); T.placa((jo[0], jo[1]), to, 3.7, 2.5, F, ((.62, .1, 1.3, FERRUGEM), (.3, -.5, .9, FERRUGEM_C)) if perto else ())
        d = math.atan2(to[1]-qd[1], to[0]-qd[0]); T.forma(jo, (-S(d), C(d)), (C(d), S(d)), (-4.8, 4.8, -4, 4), lambda a, b: None if abs(a)/4.7+abs(b)/4.3 > 1 else F[4] if b < -.8 and a < 1.5 else F[3] if b < 1 else F[1])      # joelheira
        cg, sg = C(g), S(g); eu, ev = (cg, sg), (-sg, cg)
        def bota(a, b):
            topo = -1.2 if a < 2 else -1.2+(a-2)*.42
            return None if b < topo or b > 3.4 or a > 8.8-(b < 1.4)*1.2 else F[0] if b > 2.4 else F[4] if b < topo+.9 else F[2] if (a+20) % 3 < 2 else F[1]
        T.forma(to, eu, ev, (-3.6, 9, -2, 3.6), bota)
    fl, fp = P['pes']; bac = P.get('bacia', 0); perna(fl, 2.2-bac, FERRO_F, False); panos.tiras(T, r, (0, 1)); perna(fp, -1.6+bac, FERRO, True); panos.tiras(T, r, (2, 3, 4))
    if fila and P.get('atras', 0) <= .5 and P.get('rast_tras'): rastro(T, fila, r, fase)
    # tronco: malha na barriga, peito de ferro amassado, faldas
    LIM = lambda a: 6.4-a*.02 if a < 0 else 5.6+(.3*a if a < 5 else 0) if a < 5 else 7+(a-5)*.3 if a < 13 else 9.4-(a-13)*.22 if a < 19 else 8.1-(a-19)*1.5
    def tronco(fr, a):
        l = LIM(a); fr2 = fr-(.6 if a > 6 else 0)
        if abs(fr2) > l: return None
        k = fr2/l
        if a < 0: return FERRO[4] if a > -1.2 and k > -.3 else FERRO[3 if k > .35 else 2 if k > -.4 else 1] if (a+9) % 3 > .9 else FERRO[0]
        if a < 1.6: return COURO[3] if abs(k-.3) > .13 else FERRO[4]
        if a < 6: return FERRO[3 if (math.floor(fr)+math.floor(a)) % 2 and k > -.2 else 1]
        if a < 7: return FERRO[4] if k > -.5 else FERRO[2]
        if abs(fr2-3.2) < .55 and a < 17: return FERRO[4]                                                        # quina do peito
        if math.hypot(fr+1.5, a-12) < 1.9: return FERRO[0] if fr < -1 else FERRO[1]                                # amassado
        if (fr-a*.5+30) % 11 < 1.1 and 8 < a < 16: return BRASA[2][2] if fase == 2 else FERRUGEM                     # rachadura
        return FERRO[4] if k > .82 else FERRO[3] if k > .45 else FERRO[2] if k > -.3 else FERRO[1] if k > -.75 else FERRO[0]
    e0, e1 = q(0, 1), q(1, 0); T.forma(q(0, 0), (e0[0]-hip[0], e0[1]-hip[1]), (e1[0]-hip[0], e1[1]-hip[1]), (-11, 11, -5.5, 23), tronco)
    for i in range(12):                                         # corrente do sino, atravessada no peito
        t = i/11; x, y = q(17-13*t, -4.5+9*t); T.px(x, y+S(t*PI)*1.6, FERRO[4] if i % 2 else FERRO[1])
    cab = P.get('cab', 0); T.placa(q(17, .8), q(23, 1.6), 5, 3.6, FERRO, aba=False); o = q(21.4, 2.2); olho = elmo(T, o, ln*.55+cab, fase, P.get('olho', 1) > .5)
    if fila and not P.get('rast_tras'): rastro(T, fila, r, fase)
    if tem and not atras: A.desenha(T)
    def punho(m, F, d):
        T.forma(m, (C(d), S(d)), (-S(d), C(d)), (-3, 3.2, -3, 3), lambda a, b: None if abs(a) > 2.9 or abs(b) > 2.6 else F[4] if b < -1.4 else F[3] if (a+9) % 2 < 1 else F[1])
    punho(mao2, FERRO_F, math.atan2(mao2[1]-cot[1], mao2[0]-cot[0]))
    cot1, mao1 = ik(op, m1, BRACO, ANTE, P.get('cot', 1))
    T.placa(op, cot1, 3.8, 3, FERRO, ((.6, 0, 1.2, FERRUGEM),)); T.placa(cot1, mao1, 3.2, 2.4, FERRO, ((.5, .3, 1.1, FERRUGEM_C),))
    T.forma(cot1, (1, 0), (0, 1), (-3.4, 3.4, -3.4, 3.4), lambda a, b: None if a*a+b*b > 10 else FERRO[4] if b < -1.3 else FERRO[3] if b < .6 else FERRO[1])
    punho(mao1, FERRO, math.atan2(mao1[1]-cot1[1], mao1[0]-cot1[0]))
    da = math.atan2(cot1[1]-op[1], cot1[0]-op[0])-PI/2; ombreira(T, (op[0]-1.6, op[1]+1.2), ln*.5+max(-.8, min(.8, da))*.28)
    an = {'c': olho, 'p1': pe_xy[1], 'p2': pe_xy[0], 'm1': mao1, 'm2': mao2, 's': (o[0], o[1]-10)}
    if tem: an['t'] = A.em(L1+LAM*.9); an['b'] = A.em(-L0-8)
    return T, an

# ---------- movimento ----------
def ease(k, e): return k*k*(3-2*k) if e == 'io' else k**2.2 if e == 'in' else 1-(1-k)**2.4 if e == 'out' else k
def entre(ch, t):
    """ch = [(t, pose, curva de chegada)]. Pé que muda de lugar sai do chão sozinho e volta a pisar."""
    ch = [c if len(c) > 2 else (*c, 'io') for c in ch]
    if t <= ch[0][0]: return dict(ch[0][1])
    for (t0, a, _), (t1, b, e) in zip(ch, ch[1:]):
        if t <= t1: break
    k0 = max(0, min(1, (t-t0)/((t1-t0) or 1))); k = ease(k0, e)
    def m(x, y):
        if isinstance(x, bool) or isinstance(x, str): return x if k < .5 else y
        if isinstance(x, (int, float)): return x+(y-x)*k
        x, y = tuple(x)+(0,)*(len(y)-len(x)), tuple(y)+(0,)*(len(x)-len(y)); return tuple(m(p, q) for p, q in zip(x, y))
    P = {}
    for c in {**a, **b}:
        if c == 'pes': 
            P[c] = []
            for p, q in zip(a[c], b[c]):
                p, q = tuple(p)+(0,)*(3-len(p)), tuple(q)+(0,)*(3-len(q)); dx = abs(q[0]-p[0]); f = m(p, q); s = S(PI*k)*min(6.5, dx*.3) if dx > 2.5 else 0
                P[c].append((f[0], f[1]-s, f[2]+(S(PI*2*k)*.35 if dx > 2.5 and q[0] > p[0] else 0)))
        elif c in a and c in b: P[c] = m(a[c], b[c])
        elif c == 'mao2': 
            if (k >= .5) == (c in b): P[c] = b.get(c, a.get(c))
        else: P[c] = a.get(c, b.get(c)) if c != 'arma' else (a.get(c) or b.get(c))
    return P
def anda_pose(P, dx): 
    Q = dict(P, r=P.get('r', 0)+dx, pes=[(p[0]+dx,)+tuple(p[1:]) for p in P['pes']])
    for c in ('hip', 'arma', 'mao', 'mao2'):
        if c in Q: Q[c] = (Q[c][0]+dx, Q[c][1])
    return Q

GUARDA = dict(r=0, hip=(0, -33.4), inc=.1, gira=0, bacia=0, cab=0, pes=[(13, 0, 0), (-12, 0, 0)], arma=(-1, -35), a=-.86, ch=1, rot=0, d=18, desl=0, gume=1)
def g(**k): return dict(GUARDA, **k)
def g_em(r, **k): return anda_pose(g(**k), r)

def parado(p):
    b = S(p*TAU); b2 = S(p*TAU-.9)
    return g(hip=(.3*b2, -33.4+.75*b), inc=.1+.018*b2, gira=.35*b, cab=.03*S(p*TAU-1.6), arma=(-1+.3*b2, -35+1.1*b2), a=-.86+.022*S(p*TAU-1.3))
PASSADA_ANDA, PASSADA_CORRE = 50, 88
def pisada(p, passo, apoio, alto):
    """Pé no trilho: no apoio anda para trás igual ao chão; no ar, dobra e avança."""
    p %= 1; meio = passo*apoio/2
    if p < apoio: k = p/apoio; x = meio-passo*apoio*k; return (x, 0, -.32*max(0, 1-k*9)+.5*max(0, (k-.82)/.18)**1.5) if k < .82 else (x, -2.2*((k-.82)/.18)**1.5, .55*((k-.82)/.18)**1.4)
    k = (p-apoio)/(1-apoio); e = k*k*(3-2*k); return (-meio+2*meio*e, -2.2*(1-k)-S(PI*k**.85)*alto, .55*(1-k)**1.5-.32*k**3)
def andar(p):
    f = p*TAU; b = C(2*(f-.55)); gi = C(f)                       # pés tocam o chão em 0 (perto) e .5 (longe); o peso cai logo depois
    return g(hip=(.8*S(2*f), -32.6-1.5*-b*-1), inc=.16+.03*C(2*f-.4), gira=1.7*gi, bacia=-1*gi, cab=-.04+.03*C(2*f-1.2), pes=[pisada(p+.5, PASSADA_ANDA, .62, 5.5), pisada(p, PASSADA_ANDA, .62, 5.5)],
             arma=(-1+1.6*gi, -34.8-1.1*C(2*f-1)), a=-.86+.05*C(2*f-1.3)+.03*gi)
ARRASTA = dict(hip=(0, -28.5), inc=.52, gira=-3, cab=-.28, arma=(-9, -29), a=-3.52, ch=1, d=14, gume=-1, atras=0)
def correr(p):
    f = p*TAU; b = C(2*(f-.75)); gi = C(f)
    return g(**dict(ARRASTA, hip=(0, -28.6-2.1*b), inc=.52+.05*C(2*f), gira=-3+1.2*gi, bacia=-1.6*gi, pes=[pisada(p+.5, PASSADA_CORRE, .36, 11), pisada(p, PASSADA_CORRE, .36, 11)], arma=(-9+1.2*gi, -29-1.6*b), a=-3.52-.03*b, cab=-.3+.05*C(2*f-1)))

# Golpes: preparo, golpe, volta. Tempo em quadros; ver ANIMS. Todos saem da guarda e voltam a ela.
CEIFA = [(0, g()),
    (3, g(hip=(-3, -32), inc=.02, gira=-1.5, arma=(-6, -42), a=-1.9, ch=.9, gume=-1, d=14)),
    (7, g(hip=(-7, -29.5), inc=-.02, gira=-4, bacia=-1.5, cab=.1, arma=(-14, -41), a=-3.0, ch=.55, rot=.1, gume=-1, d=9, atras=1), 'io'),
    (10, g(hip=(-8, -28.6), inc=.0, gira=-4.6, bacia=-1.8, cab=.14, arma=(-16, -40), a=-3.22, ch=.5, rot=.12, gume=-1, d=9, atras=1), 'out'),
    (12.4, g(r=16, hip=(12, -28), inc=.24, gira=1.5, bacia=1, cab=-.02, pes=[(38, 0, 0), (-12, 0, .1)], arma=(18, -36), a=-4.9, ch=.42, rot=.06, gume=-1, d=10), 'in'),
    (15, g(r=26, hip=(24, -27), inc=.36, gira=4.5, bacia=1.8, cab=-.12, pes=[(38, 0, 0), (-9, -1.5, .5)], arma=(38, -37), a=-6.45, ch=.5, rot=0, gume=-1, d=12), 'out'),
    (17, g(r=27, hip=(25, -26.4), inc=.4, gira=5, bacia=1.8, cab=-.14, pes=[(38, 0, 0), (-9, -1.5, .5)], arma=(37, -38), a=-6.72, ch=.6, rot=0, gume=-1, d=12), 'out'),
    (21, g(r=27, hip=(25, -29), inc=.25, gira=2.5, bacia=1, cab=-.05, pes=[(39, 0, 0), (2, 0, .2)], arma=(29, -40), a=-7.0, ch=.85, gume=-1, d=16)),
    (26, anda_pose(g(a=-.86-TAU, gume=-1), 27))]
# segunda volta da foice: ele não freia o giro, só espera um instante a mais
CEIFA2 = [(0, CEIFA[5][1]),
    (4, g(r=30, hip=(26, -31), inc=.12, gira=0, bacia=0, pes=[(39, 0, 0), (9, 0, .1)], arma=(25, -46), a=-8.2, ch=.9, gume=-1, d=12)),
    (8, g(r=30, hip=(20, -27.5), inc=-.03, gira=-4.4, bacia=-1.6, cab=.12, pes=[(43, 0, 0), (12, 0, 0)], arma=(12, -34), a=-9.55, ch=.7, rot=-.12, gume=-1, d=9, atras=1), 'out'),
    (10.4, g(r=50, hip=(44, -28), inc=.2, gira=1.5, bacia=1, pes=[(70, 0, 0), (14, 0, .1)], arma=(50, -34), a=-11.2, ch=.42, rot=-.3, gume=-1, d=10), 'in'),
    (13, g(r=58, hip=(55, -32.5), inc=.06, gira=4.4, bacia=1.6, cab=-.2, pes=[(70, 0, 0), (26, -2.5, .6)], arma=(64, -50), a=-13.4, ch=.8, rot=-.2, gume=-1, d=12), 'out'),
    (15, g(r=59, hip=(56, -32.8), inc=.03, gira=4.6, bacia=1.6, cab=-.22, pes=[(70, 0, 0), (27, -2.5, .6)], arma=(62, -53), a=-13.75, ch=.95, rot=-.1, gume=-1, d=12), 'out'),
    (24, anda_pose(g(a=-.86-TAU*2, gume=-1), 58))]
RACHA = [(0, g()),
    (4, g(hip=(-5, -31), inc=-.04, gira=-2, cab=.05, arma=(-9, -48), a=-1.6, d=15)),
    (8, g(hip=(-3, -34.8), inc=-.22, gira=-3.4, bacia=-1, cab=-.12, pes=[(12, -7, -.35), (-12, 0, 0)], arma=(-9, -66), a=-2.45, d=14, atras=1, cot=-1)),
    (12, g(hip=(-3.6, -35), inc=-.27, gira=-3.8, bacia=-1, cab=-.16, pes=[(13, -9, -.4), (-12, 0, 0)], arma=(-11, -67), a=-2.62, d=14, atras=1, cot=-1), 'out'),
    (13.6, g(r=14, hip=(12, -31), inc=.2, gira=1, cab=0, pes=[(33, 0, 0), (-12, -1, .3)], arma=(21, -58), a=-1.2, d=13, cot=-1), 'in'),
    (15, g(r=26, hip=(22, -25), inc=.72, gira=4.4, bacia=1.6, cab=.05, pes=[(36, 0, 0), (-10, -2, .6)], arma=(42, -31), a=.46, d=13), 'lin'),
    (17, g(r=26, hip=(22, -23.4), inc=.8, gira=4.6, bacia=1.6, cab=.14, pes=[(36, 0, 0), (-10, -2, .6)], arma=(42, -28.5), a=.47, d=13), 'out')]
_PR = RACHA[-1][1]                                             # presa no asfalto
def presa(p):                                                  # dois puxões: o corpo vai para trás e a lâmina não vem
    k = max(0, S(p*TAU*2-.6))**1.6; return dict(_PR, hip=(22-5*k, -23.4-1.6*k), inc=.8-.24*k, cab=.14-.2*k, gira=4.6-3*k, arma=(42-1.1*k, -28.5-.4*k), pes=[(36, 0, 0), (-10+1*k, -2+2*k, .6-.6*k)])
ARRANCA = [(0, _PR), (3, g(r=26, hip=(12, -24.5), inc=.34, gira=.5, cab=0, pes=[(37, 0, -.15), (-10, 0, 0)], arma=(37, -30), a=.45, d=13), 'io'),
    (5, g(r=26, hip=(14, -29), inc=.06, gira=-2, cab=-.1, pes=[(38, 0, 0), (-3, 0, 0)], arma=(27, -44), a=-.55, d=15), 'out'), (9, g_em(26))]
GANCHO = [(0, g()),
    (4, g(hip=(-4, -31), inc=.06, gira=-2, arma=(-12, -42), a=-.5, d=16)),
    (8, g(hip=(-9, -28), inc=.12, gira=-4.6, bacia=-1.6, cab=.02, arma=(-24, -43), a=-.03, d=22, desl=-8, cot=-1), 'io'),
    (10, g(hip=(-10, -27.4), inc=.13, gira=-5, bacia=-1.8, cab=.04, arma=(-25, -43), a=-.02, d=22, desl=-9, cot=-1), 'out'),
    (12, g(r=18, hip=(17, -26), inc=.42, gira=5, bacia=1.8, cab=-.12, pes=[(45, 0, 0), (-12, -1.5, .5)], arma=(40, -40), a=.03, d=10, desl=17), 'out'),
    (13.5, g(r=18, hip=(18, -25.6), inc=.44, gira=5, bacia=1.8, cab=-.14, pes=[(45, 0, 0), (-12, -1.5, .5)], arma=(41, -39), a=.1, d=10, desl=18), 'lin'),
    (17, g(r=16, hip=(6, -28), inc=.02, gira=-3.6, bacia=-1, cab=.05, pes=[(42, 0, -.1), (-12, 0, 0)], arma=(-2, -41), a=.12, d=20, desl=4, cot=-1), 'io'),
    (20, g(r=16, hip=(8, -30), inc=.05, gira=-2, pes=[(36, 0, 0), (-8, 0, 0)], arma=(4, -41), a=-.35, d=18, desl=0)), (25, g_em(16))]
OMBRO = [(0, g()), (4, g(hip=(-6, -28), inc=.2, gira=-2, cab=.12, arma=(-11, -36), a=-1.25, d=17)), (7, g(hip=(-8, -26.4), inc=.3, gira=-1, cab=.18, arma=(-12, -35), a=-1.35, d=17), 'out'),
    (9, g(r=30, hip=(32, -27), inc=.62, gira=5.5, bacia=2, cab=-.05, pes=[(46, 0, 0), (2, -2, .6)], arma=(24, -38), a=-1.9, d=15), 'out'),
    (11, g(r=32, hip=(35, -27), inc=.66, gira=6, bacia=2, cab=-.05, pes=[(46, 0, 0), (4, -2, .6)], arma=(26, -38), a=-1.95, d=15), 'out'), (18, g_em(32))]
BAIXA = [(0, g()), (4, g(hip=(-3, -33), inc=.0, gira=-1.5, arma=(-7, -46), a=-2.1, d=13, gume=-1)), (8, g(**dict(ARRASTA, hip=(-4, -28), inc=.36, cab=-.1, a=-3.5, pes=[(15, 0, 0), (-14, 0, 0)]))), (11, g(**dict(ARRASTA, hip=(-6, -26), inc=.42, cab=-.2, pes=[(15, 0, 0), (-15, 0, 0)])), 'out')]
SOBE = [(0, g(**dict(ARRASTA, pes=[(20, 0, 0), (-16, -2, .4)]))), (3, g(**dict(ARRASTA, r=16, hip=(10, -25), inc=.34, gira=-5, cab=-.12, pes=[(38, 0, 0), (-14, 0, .2)], arma=(-2, -29), a=-3.56)), 'out'),
    (5.2, g(r=30, hip=(26, -29), inc=.14, gira=0, pes=[(40, 0, 0), (-10, -1, .4)], arma=(34, -36), a=-5.3, ch=.62, d=11, gume=-1), 'in'),
    (7.4, g(r=38, hip=(35, -36), inc=-.14, gira=4.6, bacia=1.6, cab=-.3, pes=[(42, 0, .1), (6, -3, .7)], arma=(40, -57), a=-7.75, ch=.95, d=12, gume=-1), 'out'),
    (10, g(r=38, hip=(34, -36.4), inc=-.2, gira=4.6, bacia=1.6, cab=-.34, pes=[(42, 0, .1), (7, -3, .7)], arma=(36, -60), a=-8.2, d=12, gume=-1), 'out'), (18, anda_pose(g(a=-.86-TAU, gume=-1), 38))]
_AL = g(hip=(-1, -36), inc=-.12, cab=-.2, pes=[(10, 0, 0), (-10, 0, 0)], arma=(9, -59), a=-1.6, d=10, desl=9)
_BA = g(hip=(1, -27), inc=.36, gira=1.5, cab=.22, pes=[(14, 0, 0), (-13, 0, 0)], arma=(15, -24.5), a=-1.6, d=12, desl=9)
DOBRE_A = [(0, g()), (5, dict(_BA, hip=(0, -31), inc=.12, arma=(9, -34), cab=.05)), (10, _AL), (12, dict(_AL, hip=(-1, -36.4), arma=(9, -60.5)), 'out')]
DOBRE_K = [(0, _AL), (1.2, _BA, 'in'), (2.4, dict(_BA, hip=(1, -25.8), inc=.4, cab=.3), 'out'), (5, dict(_BA, hip=(0, -29), inc=.24, arma=(13, -32), cab=.1)), (8, _AL)]
DOBRE_R = [(0, _BA), (2, dict(_BA, hip=(1, -24.5), inc=.46, cab=.4), 'out'), (8, dict(_BA, hip=(1, -25.5), inc=.42, cab=.32)), (13, g())]
BLOQ = [(0, g()), (1.5, g(hip=(-4, -30), inc=.02, gira=-1, cab=.1, arma=(9, -29), a=-1.62, d=22), 'out'), (3, g(hip=(-6, -29.4), inc=-.04, gira=-1.5, cab=.12, arma=(6, -30), a=-1.72, d=22), 'out'), (5, g(hip=(-3, -30.4), inc=.04, cab=.08, arma=(9, -30), a=-1.6, d=22)), (9, g())]
REPELE = [(0, g(hip=(-2, -32), inc=-.1, gira=-2, cab=-.2, arma=(4, -50), a=-1.2, d=14)), (2, g(r=-14, hip=(-14, -31), inc=-.36, gira=-4, cab=-.35, pes=[(4, -4, -.4), (-22, 0, 0)], arma=(-17, -62), a=-2.35, d=12, cot=-1, atras=1), 'out'),
    (5, g(r=-22, hip=(-22, -28.5), inc=-.3, gira=-4.4, cab=-.2, pes=[(-6, 0, 0), (-38, 0, 0)], arma=(-30, -55), a=-2.7, d=11, cot=-1, atras=1), 'out'),
    (9, g(r=-22, hip=(-23, -27.6), inc=.05, gira=-2, cab=.25, pes=[(-7, 0, 0), (-37, 0, 0)], arma=(-28, -44), a=-2.1, d=13)), (14, g_em(-22))]
_JO = dict(r=0, hip=(-4, -17.5), inc=.34, gira=0, bacia=0, cab=.5, pes=[(12, 0, 0), (-19, -1, .9)], arma=(17, -31), a=-1.53, ch=1, rot=0, d=11, desl=-2, gume=1)
AJOELHA = [(0, g(hip=(-3, -31), inc=-.1, cab=-.3, arma=(2, -44), a=-1.2, d=15)), (4, g(hip=(-5, -27), inc=.2, cab=.1, arma=(12, -38), a=-1.45, d=14)), (7, dict(_JO, hip=(-4, -15.6), inc=.5, cab=.75), 'in'), (10, _JO)]
def joelho(p): b = S(p*TAU); return dict(_JO, hip=(-4, -17.5+.7*b), inc=.34+.035*S(p*TAU-.5), cab=.5+.06*S(p*TAU-1.2), gira=.4*b)
LEVANTA = [(0, _JO), (4, dict(_JO, hip=(-1, -18.5), inc=.62, cab=.3)), (8, g(hip=(1, -27), inc=.4, cab=.2, arma=(14, -36), a=-1.45, d=13, pes=[(13, 0, 0), (-15, 0, .2)])), (12, g())]
# de joelhos na ponte, como coisa largada: a cabeça baixa, a lâmina fincada
_ES = dict(_JO, hip=(-5, -15.8), inc=.56, cab=.78, olho=0)
def espera(p): b = S(p*TAU); return dict(_ES, inc=.56+.012*b, hip=(-5, -15.8+.25*b))
DESPERTA = [(0, _ES), (4, _ES), (8, dict(_ES, cab=.1, inc=.5, olho=1), 'out'), (14, dict(_ES, cab=-.02, inc=.46, olho=1)), (19, dict(_JO, hip=(0, -18), inc=.68, cab=.1)), (25, g(hip=(1, -27), inc=.42, cab=.05, arma=(15, -37), a=-1.45, d=13, pes=[(14, 0, 0), (-15, 0, .2)])),
    (30, g(hip=(0, -34.6), inc=.02, cab=-.12, arma=(9, -39), a=-1.4, d=16, pes=[(13, 0, 0), (-12, 0, 0)])), (34, g(hip=(-1, -33), inc=-.02, arma=(-5, -47), a=-1.75, d=14)), (38, g(hip=(1, -31.6), inc=.18, arma=(-3, -36), a=-.9), 'in'), (42, g())]
VIRA = [(0, g(hip=(-4, -31), inc=-.2, cab=-.4, arma=(0, -46), a=-1.6, d=14)), (5, dict(_JO, cab=.8, inc=.5), 'in'), (9, dict(_JO, hip=(-4, -16.4), cab=.6, inc=.56, mao2=(8, -40))), (14, dict(_JO, hip=(-4, -16.4), cab=.72, inc=.6, mao2=(10, -41))),
    (18, dict(_JO, hip=(-2, -19), inc=.4, cab=.2, mao2=(11, -46))), (22, g(hip=(0, -30), inc=.1, cab=-.2, arma=(8, -40), a=-1.5, mao2=(16, -56))), (25, g(hip=(-1, -36), inc=-.24, gira=-2, cab=-.5, arma=(-15, -46), a=-2.2, mao2=(20, -62), pes=[(14, 0, 0), (-13, 0, 0)]), 'out'),
    (31, g(hip=(-1, -35.6), inc=-.22, gira=-2, cab=-.46, arma=(-15, -45.4), a=-2.16, mao2=(20, -61), pes=[(14, 0, 0), (-13, 0, 0)])), (36, g())]
GIRA = [(0, g()), (2, g(hip=(2, -31.6), inc=.06, gira=2, pes=[(9, 0, 0), (-8, 0, 0)], arma=(0, -38), a=-1.3, d=15)), (4, g(hip=(1, -31), inc=.02, gira=0, pes=[(3, 0, 0), (-4, 0, 0)], arma=(4, -38), a=-1.57, d=14)),
    (6, g(hip=(-2, -31.6), inc=.0, gira=-2, pes=[(9, 0, 0), (-8, 0, 0)], arma=(0, -39), a=-1.4, d=15)), (8, g())]
def preso(p, k=1):
    b = S(p*TAU); return dict(r=0, hip=(0, -34+.4*b), inc=.02+.02*b, gira=0, cab=.42+.05*S(p*TAU-1), pes=[(7+.6*S(p*TAU-.7), 1, .8), (-8+.8*S(p*TAU-1.1), 2.5, .95)], mao=(-25, -58-.6*b), mao2=(25, -59-.6*b), cot=-1, cot2=1)

def quadros(ch, n0, n1): return [entre(ch, i) for i in range(n0, n1)]
def passos(ch, n):                                             # n quadros igualmente espalhados na linha de tempo inteira
    fim = ch[-1][0]; return [entre(ch, fim*i/(n-1)) for i in range(n)]
# nome: (poses, segundos por quadro, repete?, (quadros de aviso, de golpe) ou None, chaves para o borrão)
def golpe(ch, av, at, rc, ta, tk, tr):
    """av/at/rc = até que instante da linha vai cada parte, e quantos quadros ela ganha."""
    (a1, na), (k1, nk), (r1, nr) = av, at, rc; ts = [a1*i/na for i in range(na)]+[a1+(k1-a1)*(i+.6)/nk for i in range(nk)]+[k1+(r1-k1)*(i+.5)/nr for i in range(nr)]
    ts[-1] = r1; return dict(poses=[entre(ch, t) for t in ts], dts=[ta/na]*na+[tk/nk]*nk+[tr/nr]*nr, ts=ts, ch=ch, corte=(na, nk, nr))
def solto(poses, dur, laco=False): return dict(poses=poses, dts=[dur/len(poses)]*len(poses), laco=laco)
ANIMS = {
    'Parado': solto([parado(i/14) for i in range(14)], 2.6, True), 'Anda': solto([andar(i/16) for i in range(16)], 1.05, True), 'Corre': solto([correr(i/12) for i in range(12)], .44, True),
    'ceifa': golpe(CEIFA, (10.4, 13), (15.4, 6), (26, 11), .95, .26, .85), 'ceifa2': golpe(CEIFA2, (8.4, 9), (13.4, 6), (24, 11), .62, .26, .95),
    'racha': golpe(RACHA, (12.2, 15), (15.2, 5), (17, 3), 1.15, .22, .3), 'Presa': solto([presa(i/16) for i in range(16)], 1.7), 'Arranca': solto(passos(ARRANCA, 9), .7),
    'gancho': golpe(GANCHO, (10.2, 12), (17, 8), (25, 9), .9, .46, .75), 'ombro': golpe(OMBRO, (7.2, 8), (10, 4), (18, 9), .55, .18, .7),
    'investe': solto(passos(BAIXA, 13), .9), 'sobe': golpe(SOBE, (3.1, 4), (8, 6), (18, 11), .3, .26, 1),
    'DobreA': solto(passos(DOBRE_A, 14), 1), 'DobreK': solto([entre(DOBRE_K, i*8/10) for i in range(10)], .8, True), 'DobreR': solto(passos(DOBRE_R, 13), 1.2),
    'Bloqueia': solto(passos(BLOQ, 8), .5), 'Repele': solto(passos(REPELE, 13), .95), 'Ajoelha': solto(passos(AJOELHA, 9), .55), 'Joelho': solto([joelho(i/12) for i in range(12)], 1.6, True), 'Levanta': solto(passos(LEVANTA, 10), .7),
    'Espera': solto([espera(i/12) for i in range(12)], 3, True), 'Desperta': solto(passos(DESPERTA, 40), 4.2), 'Vira': solto(passos(VIRA, 30), 2.6), 'Gira': solto(passos(GIRA, 8), .42), 'Preso': solto([preso(i/12) for i in range(12)], 1.9, True)}
FASES = {1: [a for a in ANIMS if a not in ('ceifa2', 'investe', 'Corre', 'sobe', 'DobreA', 'DobreK', 'DobreR')], 2: [a for a in ANIMS if a not in ('Espera', 'Desperta')]}

def fase2(P):                                                  # depois da virada ele luta mais baixo e mais para a frente
    if 'arma' not in P: return P
    return dict(P, inc=P.get('inc', 0)+.07, cab=P.get('cab', 0)-.07, hip=(P['hip'][0]+.8, min(-15, P['hip'][1]+1.4)))

def rende(nome, fase):
    A = ANIMS[nome]; poses = [fase2(P) if fase == 2 else P for P in A['poses']]; pn = Panos(); saida = []
    anc = lambda P: ancoras(P)
    passada = {'Anda': PASSADA_ANDA, 'Corre': PASSADA_CORRE}.get(nome, 0); voltas = 3 if A.get('laco') else 1; n = len(poses); base = 0
    for _ in range(50): pn.passo([(x+base, y) for x, y in anc(poses[0])], .05, fase)
    for v in range(voltas):
        for i, P in enumerate(poses):
            dx = base+passada*i/n; pn.passo([(x+dx, y) for x, y in anc(P)], A['dts'][i], fase)
            if v < voltas-1: continue
            fila = None
            if 'corte' in A and nome != 'gancho' and A['corte'][0] <= i < A['corte'][0]+A['corte'][1]+1:
                na = A['corte'][0]; t = A['ts'][i]; t0 = max(A['ts'][na]-1.3, A['ts'][max(0, i-2)]-.2)
                if t > t0:
                    fila = []
                    for k in range(37):
                        Q = entre(A['ch'], t0+(t-t0)*k/36); Q = fase2(Q) if fase == 2 else Q; _, ol, op = corpo(Q); fila.append(segura(Q, ol, op)[0])
            D = dict(P); D['r'] = P.get('r', 0); px = Panos(); px.t = pn.t; px.c = [[[p[0]-dx, p[1]] for p in c] for c in pn.c]
            T, an = desenha(D, px, fase, fila); an['r'] = P.get('r', 0); saida.append((T, an))
        base += passada
    return saida

def arma_sozinha():
    T = Tela(); A = Arma(dict(_JO, arma=(0, -31))); A.desenha(T); return T, {'t': A.em(L1+LAM*.9)}

def main():
    quadro, dados = [], {1: {}, 2: {}}
    for fase in (1, 2):
        for nome in FASES[fase]:
            dados[fase][nome] = []
            for T, an in rende(nome, fase): quadro.append((T, dados[fase][nome], an))
    T, an = arma_sozinha(); dados['arma'] = []; quadro.append((T, dados['arma'], an))
    itens = []
    for i, (T, l, an) in enumerate(quadro):
        T.p = {k: c for k, c in T.p.items() if c and k[1] <= 3}; xs = [p[0] for p in T.p]; ys = [p[1] for p in T.p]; itens.append((max(ys)-min(ys)+1, max(xs)-min(xs)+1, min(xs), min(ys), i))
    LG = 2048; x = y = alt = 0; pos = {}
    for hh, ww, mx, my, i in sorted(itens, reverse=True):
        if x+ww > LG: x = 0; y += alt+1; alt = 0
        pos[i] = (x, y, ww, hh, mx, my); x += ww+1; alt = max(alt, hh)
    img = Image.new('RGBA', (LG, y+alt)); p = img.load()
    for i, (T, l, an) in enumerate(quadro):
        X, Y, ww, hh, mx, my = pos[i]
        for (a, b), c in T.p.items(): p[X+a-mx, Y+b-my] = c
        l.append(dict(q=[X, Y, ww, hh, mx, my], **{k: [round(v[0]), round(v[1])] if isinstance(v, tuple) else round(v, 2) for k, v in an.items()}))
    cores = sorted({c for T, _, _ in quadro for c in T.p.values()}); idx = {c: i+1 for i, c in enumerate(cores)}      # poucas cores: cabe em paleta, e o arquivo cai para um terço
    P = Image.new('P', img.size, 0); P.putpalette([0, 0, 0]+[v for c in cores for v in c[:3]]); P.putdata([idx[c] if c[3] else 0 for c in img.get_flattened_data()])
    P.save(RAIZ/'assets/gerados/cavaleiro.png', optimize=True, transparency=0)
    cortes = {n: A['corte'] for n, A in ANIMS.items() if 'corte' in A}
    with open(RAIZ/'jogo/js/cavaleiro-dados.js', 'w') as f:
        f.write('// GERADO por ferramentas/desenhar_cavaleiro.py — não editar à mão.\n// q = recorte no atlas e deslocamento até o pé · c olho · m1/m2 mãos · p1/p2 pés · s sino · t ponta da lâmina · b badalo · r quanto o corpo já andou.\n')
        f.write('const SINE_Q='+json.dumps({**{str(k): v for k, v in dados.items()}, 'cortes': cortes, 'passada': {'Anda': PASSADA_ANDA, 'Corre': PASSADA_CORRE}}, separators=(',', ':'))+';\n')
    print('ok:', len(quadro), 'quadros,', img.size)
    if len(sys.argv) > 1: conferencia(Path(sys.argv[1]), quadro, dados)

def conferencia(pasta, quadro, dados):
    """Uma folha por animação, ampliada, com a linha do chão. É para olhar, não vai para o jogo."""
    pasta.mkdir(parents=True, exist_ok=True); it = iter(quadro); E = 2; CX, CY = 190, 136
    for fase in (1, 2):
        for nome in FASES[fase]:
            qs = [next(it) for _ in dados[fase][nome]]; col = 7; lin = math.ceil(len(qs)/col); f = Image.new('RGBA', (CX*col, CY*lin), h('6b7880')); d = ImageDraw.Draw(f); p = f.load()
            for i, (T, _, an) in enumerate(qs):
                ox, oy = (i % col)*CX+72, (i//col)*CY+CY-8; d.line((ox-72, oy+1, ox-73+CX, oy+1), fill=h('3b3d40')); d.line((ox-72, oy-CY+8, ox-72, oy+8), fill=h('55626a')); d.text((ox-68, oy-CY+10), str(i), fill=h('ffffff'))
                for (a, b), c in T.p.items():
                    if 0 <= ox+a < f.width and 0 <= oy+b < f.height: p[ox+a, oy+b] = c
            f.resize((f.width*E, f.height*E), Image.NEAREST).crop((0, 0, f.width*E, f.height*E)).convert('RGB').save(pasta/f'{fase}-{nome}.png')

if __name__ == '__main__': main()
