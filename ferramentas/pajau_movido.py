"""Veste os movimentos 3D (movimentos.json) com as peças da prancha do Pajau. Usado por gerar_pajau3.py e para teste.

python3 ferramentas/pajau_movido.py saida.png Movimento=quadros ...
"""
import json, math, sys
import gerar_pajau3 as G
from PIL import Image
MOV = json.loads((G.RAIZ/'assets/terceiros/quaternius-movimentos/movimentos.json').read_text()); ESPADA = Image.open(G.RAIZ/'assets/gerados/espada.png').convert('RGBA')
COMP = {'coxa': (52, .39), 'joe': (44, .42), 'omb': (42, .26), 'cot': (54, .26), 'tronco': (1, .60)}
def mede(a, b): return b[0]-a[0], a[1]-b[1], b[2]-a[2]      # tela: y para baixo
def osso(a, b, real): dx, dy, dz = mede(a, b); c = math.sqrt(dx*dx+dy*dy+dz*dz) or 1; return math.degrees(math.atan2(dy, dx)), math.hypot(dx, dy)/c
def membro(q, peca, junta, natural, em, ang, r=1., k=1., esc=1.):
    """peça com o eixo em `natural`: vira para `ang` e encurta por `r` quando o membro aponta para a câmera"""
    im, b = peca
    if esc != 1: im = Image.merge('RGBA', [c.point(lambda v: int(v*esc)) for c in im.split()[:3]]+[im.getchannel('A')])
    a, n = math.radians(ang), math.radians(natural); ca, sa, cn, sn = math.cos(a), math.sin(a), math.cos(n), math.sin(n); X, Y = q.o[0]+em[0], q.o[1]+em[1]; jx, jy = junta[0]-b[0], junta[1]-b[1]
    # inversa: tela -> eixo do membro -> desfaz o encurtamento -> peça
    A, B, C, D = ca/(r*k), sa/(r*k), -sa/k, ca/k; a1, b1, c1, d1 = cn*A-sn*C, cn*B-sn*D, sn*A+cn*C, sn*B+cn*D
    q.im.alpha_composite(im.convert('RGBa').transform((q.Z, q.Z), Image.AFFINE, (a1, b1, jx-a1*X-b1*Y, c1, d1, jy-c1*X-d1*Y), Image.BICUBIC).convert('RGBA'))
def soma(p, ang, l): a = math.radians(ang); return p[0]+math.cos(a)*l, p[1]+math.sin(a)*l
maoA = G.poli([(404, 866), (418, 866), (446, 890), (446, 920), (418, 920), (404, 890)]); TRONCO_A = G.parte(G.CORPO_A, lambda x, y, c: not (x > 408 and y > 862 and not (x < 418 and y < 872)))
TIPOS = {'A': (TRONCO_A, (404, 868), 18, (4, -72), 384), 'R': (G.TRONCO, (672, 874), 46, (46, -35), 650)}
def veste(Q, tipo=None, f=0., espada=True, folga=0.):
    """Q = juntas de um quadro. Devolve o Quadro e a altura do ponto mais baixo"""
    q = G.Quadro(); H = (0, -100); inc, rt = osso(Q['quad'], Q['pesc'], 0); inc += 90; tipo = tipo or ('A' if inc < 30 else 'R'); peca, junta, nat, omb, x1 = TIPOS[tipo]; giro = inc-nat; baixo = []
    O = G.ponto(omb, H, giro)
    def perna(l, esc, dx):
        a, r = osso(Q['coxa_'+l], Q['joe_'+l], 0); b, s = osso(Q['joe_'+l], Q['tor_'+l], 0); r, s = max(.45, r), max(.45, s); P = (H[0]+dx, H[1]); J = soma(P, a, 52*r); T = soma(J, b, 44*s); c, _ = osso(Q['tor_'+l], Q['pe_'+l], 0); c = (c-30+180) % 360-180; c = max(-60, min(80, c))
        membro(q, G.COXA, (668, 878), 135, P, a, r, 1, esc); membro(q, G.BOTA, (181, 954), 0, T, c, 1, 1, esc); membro(q, G.CANELA, (631, 915), 133, J, b, s, 1, esc); baixo.append(T[1]+24*math.cos(math.radians(c))+max(0, math.sin(math.radians(c)))*24)
    def braco(l, esc, d):
        a, r = osso(Q['omb_'+l], Q['cot_'+l], 0); b, s = osso(Q['cot_'+l], Q['mao_'+l], 0); r, s = max(.4, r), max(.4, s); P = (O[0]+d, O[1]); C = soma(P, a, 42*r); membro(q, G.BSUP, (978, 846), 38, P, a, r, 1.18, esc); membro(q, G.BINF, (1002, 861), -6, C, b, s, 1.18, esc); return soma(C, b, 54*s)
    def lamina(M):
        a, r = osso(Q['min_p'], Q['ind_p'], 0); e = 1/(G.K/2); t = max(.55, r); im = (ESPADA, (0, 0)); m = G.Quadro(); membro(m, im, (104-34, 48), 0, M, a, 1, 1) if 0 else None
        w = ESPADA.resize((round(ESPADA.width/4*e*t), round(ESPADA.height/8*e)), Image.LANCZOS); membro(q, (w, (0, 0)), (16*e*t, w.height/2), 0, M, a); return a
    braco('l', .55, 6); perna('l', .62, -4); tras = Q['mao_p'][2] < Q['peito'][2]
    T = G.Quadro(); im = G.onda(f*G.TAU, x1, 0, 4, .03, True)(*peca); membro(T, (im, peca[1]), junta, nat-90, H, inc-90, max(.7, min(1, rt+.1)))
    if tras: braco('p', 1., 0)
    perna('p', 1., 4) if tipo == 'R' else None; q.im.alpha_composite(T.im); perna('p', 1., 4) if tipo == 'A' else None
    a, r = osso(Q['omb_p'], Q['cot_p'], 0); b, s = osso(Q['cot_p'], Q['mao_p'], 0); M = soma(soma(O, a, 42*max(.4, r)), b, 54*max(.4, s)); ang = osso(Q['min_p'], Q['ind_p'], 0)[0]
    if espada: lamina(M)
    if not tras: braco('p', 1., 0)
    q.marca('m', M); q.marca('o', O); q.marca('q', H); c = G.ponto((60, -58) if tipo == 'R' else (34, -106), H, giro); q.marca('c', c); q.marca('p', (c[0]-12, c[1]+10)); w = G.ponto((-6, -20), H, giro); q.marca('s', w); q.marca('b', w); q.ang = ang
    ar = min(Q['pe_p'][1], Q['pe_l'][1], Q['tor_p'][1]-.09, Q['tor_l'][1]-.09); return q, max(baixo)+max(0, ar)*125
def quadro(nome, u, **k): L = MOV[nome]; return veste(L[min(len(L)-1, round(u*(len(L)-1)))], f=u, **k)
if __name__ == '__main__':
    L = [(a.split('=')[0], i/(int(a.split('=')[1])-1), a.split('=')[1]) for a in sys.argv[2:] for i in range(int(a.split('=')[1]))]; c = 6; W, H = 310, 250; C = Image.new('RGB', (c*W, (len(L)+c-1)//c*H), (150, 130, 120))
    for j, (n, u, _) in enumerate(L):
        q, y = quadro(n, u); m = q.im.crop((q.o[0]-W//2, int(q.o[1]+y)-H+12, q.o[0]+W-W//2, int(q.o[1]+y)+12)); C.paste(m, (j%c*W, j//c*H), m)
    C.save(sys.argv[1])
