#!/usr/bin/env python3
"""Lê movimentos 3D (glb da Universal Animation Library, Quaternius, CC0) e guarda as juntas vistas de lado.

python3 -I ferramentas/movimentos.py biblioteca1.glb biblioteca2.glb   grava assets/terceiros/quaternius-movimentos/movimentos.json
Cada quadro: {junta: [x para a frente, y para cima, z para perto]} em metros; 30 quadros por segundo.
"""
import json, math, struct, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
QUER = ['Idle_Loop', 'Sword_Idle', 'Walk_Loop', 'Jog_Fwd_Loop', 'Sprint_Loop', 'Jump_Start', 'Jump_Loop', 'Jump_Land', 'Roll', 'Death01', 'Hit_Chest', 'Hit_Head', 'Fixing_Kneeling', 'Sword_Attack', 'NinjaJump_Start', 'NinjaJump_Idle_Loop', 'NinjaJump_Land', 'LayToIdle', 'Hit_Knockback', 'Slide_Start', 'Slide_Loop', 'Slide_Exit', 'Sword_Block', 'Sword_Dash_RM', 'Sword_Regular_A', 'Sword_Regular_A_Rec', 'Sword_Regular_B', 'Sword_Regular_B_Rec', 'Sword_Regular_C', 'Sword_Regular_Combo', 'Consume', 'Zombie_Idle_Loop', 'Zombie_Scratch', 'Zombie_Walk_Fwd_Loop']
JUNTAS = {'Head': 'cab', 'neck_01': 'pesc', 'pelvis': 'quad', 'spine_03': 'peito'}
for l, n in (('r', 'p'), ('l', 'l')):                        # p = lado perto da câmera (direito, o da espada); l = longe
    JUNTAS.update({'upperarm_'+l: 'omb_'+n, 'lowerarm_'+l: 'cot_'+n, 'hand_'+l: 'mao_'+n, 'middle_01_'+l: 'ded_'+n, 'index_01_'+l: 'ind_'+n, 'pinky_01_'+l: 'min_'+n, 'thigh_'+l: 'coxa_'+n, 'calf_'+l: 'joe_'+n, 'foot_'+l: 'tor_'+n, 'ball_'+l: 'pe_'+n})
    L = l.upper(); JUNTAS.update({'DEF-upper_arm.'+L: 'omb_'+n, 'DEF-forearm.'+L: 'cot_'+n, 'DEF-hand.'+L: 'mao_'+n, 'DEF-f_middle.01.'+L: 'ded_'+n, 'DEF-f_index.01.'+L: 'ind_'+n, 'DEF-f_pinky.01.'+L: 'min_'+n, 'DEF-thigh.'+L: 'coxa_'+n, 'DEF-shin.'+L: 'joe_'+n, 'DEF-foot.'+L: 'tor_'+n, 'DEF-toe.'+L: 'pe_'+n})
JUNTAS.update({'DEF-head': 'cab', 'DEF-neck': 'pesc', 'DEF-hips': 'quad', 'DEF-spine.003': 'peito'})      # a biblioteca 1 usa outros nomes
def qm(a, b): x, y, z, w = a; X, Y, Z, W = b; return (w*X+x*W+y*Z-z*Y, w*Y-x*Z+y*W+z*X, w*Z+x*Y-y*X+z*W, w*W-x*X-y*Y-z*Z)
def gira(q, v): x, y, z, w = q; t = (2*(y*v[2]-z*v[1]), 2*(z*v[0]-x*v[2]), 2*(x*v[1]-y*v[0])); return (v[0]+w*t[0]+y*t[2]-z*t[1], v[1]+w*t[1]+z*t[0]-x*t[2], v[2]+w*t[2]+x*t[1]-y*t[0])
def le(f):
    b = open(f, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20+n]); B = b[20+n+8:]
    def ac(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; k = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}[a['type']]; o = v.get('byteOffset', 0)+a.get('byteOffset', 0)
        assert a['componentType'] == 5126; d = struct.unpack_from('<%df' % (a['count']*k), B, o); return d if k == 1 else [d[i:i+k] for i in range(0, len(d), k)]
    N = j['nodes']; pai = {c: i for i, m in enumerate(N) for c in m.get('children', ())}; saida = {}
    for A in j['animations']:
        if A['name'] not in QUER: continue
        tr = {(c['target']['node'], c['target']['path']): (ac(A['samplers'][c['sampler']]['input']), ac(A['samplers'][c['sampler']]['output'])) for c in A['channels']}; dur = max(t[-1] for t, _ in tr.values()); L = []
        for q in range(round(dur*30)+1):
            T = min(dur, q/30); mundo = {}
            def val(i, p, d):
                if (i, p) not in tr: return tuple(N[i].get(p, d))
                t, v = tr[i, p]
                if T <= t[0]: return v[0]
                for k in range(len(t)-1):
                    if T <= t[k+1]:
                        f = (T-t[k])/(t[k+1]-t[k]); a, b = v[k], v[k+1]
                        if p == 'rotation' and sum(x*y for x, y in zip(a, b)) < 0: b = tuple(-x for x in b)
                        r = tuple(x+(y-x)*f for x, y in zip(a, b)); m = math.sqrt(sum(x*x for x in r)) if p == 'rotation' else 1; return tuple(x/m for x in r)
                return v[-1]
            def w(i):
                if i in mundo: return mundo[i]
                t, r, s = val(i, 'translation', (0, 0, 0)), val(i, 'rotation', (0, 0, 0, 1)), val(i, 'scale', (1, 1, 1))
                if i in pai: P, R, E = w(pai[i]); v = gira(R, tuple(a*b for a, b in zip(t, E))); t = tuple(a+b for a, b in zip(P, v)); r = qm(R, r); s = tuple(a*b for a, b in zip(E, s))
                mundo[i] = (t, r, s); return mundo[i]
            d = {}
            for i, m in enumerate(N):
                if m.get('name') in JUNTAS: p = w(i)[0]; d[JUNTAS[m['name']]] = [round(p[2], 4), round(p[1], 4), round(-p[0], 4)]
            L.append(d)
        saida[A['name']] = L
    return saida
if __name__ == '__main__':
    R = {}
    for f in sys.argv[1:]: R.update(le(f))
    o = RAIZ/'assets/terceiros/quaternius-movimentos'; o.mkdir(parents=True, exist_ok=True); (o/'movimentos.json').write_text(json.dumps(R, separators=(',', ':')))
    (o/'LEIA.md').write_text('# Movimentos\n\nUniversal Animation Library 1 e 2 (Standard), de Quaternius. Licença CC0: livre até para vender, crédito opcional.\nhttps://quaternius.com/packs/universalanimationlibrary.html e https://quaternius.com/packs/universalanimationlibrary2.html\n\n`movimentos.json` guarda só as juntas, tiradas por `ferramentas/movimentos.py`. Os modelos 3D não estão aqui.\n'); print({k: len(v) for k, v in R.items()}, (o/'movimentos.json').stat().st_size//1024, 'KB')
