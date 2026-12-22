"""Corpos da espada (issue #29): saques, corte no ar, contra-corte, revide, corte final, R e teleporte.

São só poses; quem desenha é desenhar_pajau.py. Quem escolhe o quadro e põe a lâmina na mão é jogo/js/corpo-espada.js:
o número de quadros de cada trecho precisa bater com o de lá.
braco=False: o jogo desenha o braço da espada (só vale quando ele também desenha a lâmina).
empunha=True: a mão fica no cabo com a espada guardada.
"""
def P(hip, inc, pes, **k):
    """Pose completa: todo campo tem valor, para entre() interpolar sem salto."""
    return dict(dict(hip=hip, inc=inc, pes=[tuple(p)+(0,)*(3-len(p)) for p in pes], gira=0, bacia=0, cab=0, an_b=2.72, segura=True), **k)

def anims(entre):
    def corpo(n, *ch, solto=False, **k):                                # solto = espada na mão (braço do jogo)
        fixo = dict(braco=False, cabo=False) if solto else dict(empunha=True)
        return [dict(entre(list(ch), i), onda=i*.9, **fixo, **k) for i in range(n)]

    # ---------- saques (K): 0-1 puxa da bainha · 2-4 corta · 5-6 segura · 7-10 volta à bainha · 11-13 assenta ----------
    ACHA = P((-1, -20.5), .3, [(-11, 0), (10, 0)], gira=3, cab=.35)              # a ponta acha a boca: tronco e ombro vão até ela
    ENTRA = P((-2, -19.5), .34, [(-11, 0), (10, 0)], gira=1.5, cab=.5)
    def saque(*ch, acha=ACHA, entra=ENTRA):
        q = corpo(14, *ch, (8, acha), (10, entra), (13, P((-1, -22), .18, [(-9, 0), (9, 0)], cab=.15)), solto=True)
        for i in (11, 12, 13): q[i].update(braco=True, cabo=True, empunha=True)
        return q
    # de lado: rente ao chão, a perna de trás inteira esticada, o tronco todo atrás do fio
    SAQUE1 = saque((0, P((-3, -19), .5, [(-11, 0), (9, 0)], gira=2.5, cab=.4)), (1, P((-2, -17), .6, [(-12, 0), (11, -2, -.2)], gira=3, cab=.4, an_b=2.78)),
        (3, P((6, -14), .5, [(-16, -1.5, .4), (17, 0)], gira=-1, bacia=1, an_b=2.95)), (4, P((8, -13), .38, [(-15, -2, .5), (19, 0)], gira=-3, bacia=1.5, cab=-.1, an_b=3.05)),
        (6, P((8, -13.5), .3, [(-15, -2, .5), (19, 0)], gira=-3, bacia=1.5, cab=-.2, an_b=3.05)), acha=P((4, -17), .36, [(-15, -1, .3), (15, 0)], gira=3, cab=.3), entra=P((1, -19), .34, [(-12, 0), (12, 0)], gira=1.5, cab=.5))
    # subindo: do fundo do agachamento à ponta do pé, joelho no alto, peito aberto para o céu
    SAQUE2 = saque((0, P((-2, -15), .62, [(-10, 0), (9, 0)], gira=2.5, cab=.5)), (1, P((-1, -13), .72, [(-10, 0), (9, 0)], gira=3.5, cab=.4, an_b=2.7)),
        (3, P((3, -24), .02, [(-7, -1, .4), (9, -5, .1)], gira=-1.5, bacia=1, cab=-.3, an_b=2.5)), (4, P((4, -26.5), -.24, [(-5, -3, .8), (12, -13, .35)], gira=-3, bacia=1.5, cab=-.6, an_b=2.42)),
        (6, P((4, -26.8), -.28, [(-5, -3.2, .85), (12, -14, .4)], gira=-3, bacia=1.5, cab=-.7, an_b=2.4)), acha=P((1, -22.5), .16, [(-8, 0), (11, -2, -.1)], gira=3.4, cab=.35), entra=P((-1, -21), .3, [(-9, 0), (10, 0)], gira=1.5, cab=.5))
    # de volta: o corpo senta na perna de trás e gira para longe; a da frente fica estendida no calcanhar
    SAQUE3 = saque((0, P((1, -21), .4, [(-9, 0), (10, 0)], gira=2, cab=.3)), (1, P((4, -20), .34, [(-10, -1, .3), (12, 0)], gira=-2, cab=.1, an_b=2.8)),
        (3, P((-2, -18), -.02, [(-11, 0), (14, 0, -.1)], gira=1, cab=.05, an_b=2.66)), (4, P((-7, -15), -.3, [(-13, 0), (14, 0, -.45)], gira=4, bacia=-1.5, cab=.35, an_b=2.5)),
        (6, P((-8, -14.5), -.36, [(-13, 0), (14, 0, -.5)], gira=4, bacia=-1.5, cab=.4, an_b=2.48)), acha=P((-6, -17), .12, [(-13, 0), (12, 0, -.25)], gira=4, cab=.4), entra=P((-4, -19), .28, [(-12, 0), (10, 0)], gira=2, cab=.5))
    # cruz: cresce inteiro com a espada atrás da cabeça e desaba num joelho só
    SAQUE4 = saque((0, P((-2, -21), .3, [(-9, 0), (8, 0)], gira=1.5, cab=.2)), (1, P((-1, -23), .16, [(-9, -1, .3), (8, -2, 0)], gira=2.5, cab=0, an_b=2.7)), (2, P((0, -26.5), -.26, [(-8, -3, .6), (9, -8, .1)], gira=-3, cab=-.4, an_b=2.5)),
        (3, P((3, -18), .55, [(-14, -2, .6), (14, 0)], gira=2, bacia=1, cab=.3, an_b=2.95)), (4, P((3, -11), .86, [(-17, -1, 1.1), (13, 0)], gira=3.5, bacia=1, cab=.3, an_b=3.2)),
        (6, P((3, -10.5), .92, [(-17, -1, 1.1), (13, 0)], gira=3.5, bacia=1, cab=.2, an_b=3.22)), acha=P((0, -13), .5, [(-16, -1, 1), (11, 0)], gira=2.5, cab=.5), entra=P((-1, -14.5), .42, [(-15, -1, .9), (10, 0)], gira=1.5, cab=.6))

    # ---------- cortes do botão de ataque: 3 de preparo, 3 de corte, 4 de volta (quadroGolpe, pajau.js) ----------
    # meia-lua no ar: arqueia para trás de joelhos recolhidos e fecha como tesoura em volta da lâmina
    CORTE_AR = corpo(10, (0, P((0, -28), -.12, [(-9, -9, .7), (7, -11, .2)], gira=-2, cab=-.2, segura=False, mao2=(9, -45), an_b=2.8)),
        (2, P((-1, -30), -.42, [(-13, -11, 1.1), (4, -13, .5)], gira=-3, cab=-.5, segura=False, mao2=(6, -52), an_b=2.6)),
        (4, P((1, -29), .5, [(-14, -11, 1.2), (12, -9, -.2)], gira=2, bacia=1, cab=.2, segura=False, mao2=(-5, -42), an_b=3.1)),
        (6, P((1, -28), .98, [(-10, -18, 1.4), (10, -17, .3)], gira=3.5, bacia=1.5, cab=.2, segura=False, mao2=(-7, -38), an_b=3.45)),
        (9, P((0, -27), .25, [(-8, -8, .5), (6, -4, .1)], cab=.1, segura=False, mao2=(-8, -34), an_b=3.1)), solto=True)
    # contra-corte: a defesa vira estocada do corpo inteiro; o braço livre é jogado para trás e o peito se abre
    CONTRA = corpo(10, (0, P((-4, -18), .3, [(-11, 0), (8, 0)], gira=3, cab=.3)), (2, P((-1, -15), .62, [(-14, -1, .3), (12, -4, -.3)], gira=3.5, cab=.4, an_b=2.85)),
        (4, P((9, -13), .22, [(-13, -3, .7), (20, 0)], gira=-2, bacia=1.5, cab=-.1, segura=False, mao2=(-7, -24), an_b=3.05)),
        (6, P((10, -14), -.26, [(-12, -4, .9), (20, 0)], gira=-4, bacia=2, cab=-.6, segura=False, mao2=(-14, -36), an_b=3.2)),
        (9, P((3, -21), .05, [(-10, -.5, .2), (12, 0)], gira=-1, cab=-.1, segura=False, mao2=(-8, -25), an_b=2.85)), solto=True)
    # pose depois do Instante, do revide e da corrente: lâmina estendida, o corpo desce do avanço e se recompõe
    POSE = corpo(6, (0, P((7, -14), .28, [(-15, -2, .5), (17, 0)], gira=-2.5, bacia=1, cab=-.1, segura=False, mao2=(-10, -30), an_b=3.05)),
        (2, P((6, -14.8), .2, [(-15, -1.5, .4), (17, 0)], gira=-2.5, bacia=1, cab=-.1, segura=False, mao2=(-9, -29), an_b=3)),
        (5, P((1, -22), .1, [(-9, 0), (10, 0)], gira=-.5, segura=False, mao2=(-4, -25), an_b=2.8)), solto=True)

    # ---------- revide: 0-3 arma no alto · 4-7 paira · 8-9 desce · 10-15 crava e levanta ----------
    PAIRA = P((0, -31), .34, [(-11, -17, 1), (5, -19, .4)], gira=-2, cab=.6, segura=False, mao2=(4, -50), an_b=2.9)
    REVIDE = corpo(16, (0, P((0, -28), .5, [(-6, -20, .8), (6, -20, .5)], gira=1, cab=.4, segura=False, mao2=(8, -38), an_b=2.8)),
        (3, dict(PAIRA, inc=.1, cab=.2)), (4, PAIRA), (6, dict(PAIRA, hip=(0, -30), inc=.42, pes=[(-12, -15, 1.1), (5, -17, .3)], an_b=3)), (7, dict(PAIRA, hip=(0, -30.5), inc=.38)),
        (8, P((1, -29), .3, [(-12, -20, 1.4), (-3, -17, 1)], gira=1, cab=.4, segura=False, mao2=(6, -47), an_b=3.3)), (9, P((2, -26), .85, [(-15, -19, 1.5), (-6, -16, 1.2)], gira=3, cab=.3, segura=False, mao2=(9, -33), an_b=3.6)),
        (10, P((0, -10), 1, [(-16, -1, 1), (12, 0)], gira=3.5, bacia=1, cab=.2, segura=False, mao2=(-9, -23), an_b=3.3)), (12, P((0, -10.5), .92, [(-16, -1, 1), (12, 0)], gira=3.5, bacia=1, cab=.5, segura=False, mao2=(-9, -22), an_b=3.2)),
        (15, P((4, -15), .4, [(-15, -1.5, .5), (15, 0)], gira=0, bacia=1, cab=0, segura=False, mao2=(-9, -28), an_b=3.05)), solto=True)

    # ---------- corte final: 0-4 encolhe com a mão no cabo · 5-8 atravessa ----------
    FINDA = corpo(9, (0, P((-1, -22), .25, [(-9, 0), (9, 0)], gira=1, cab=.2)), (2, P((-4, -17), .55, [(-13, 0), (10, 0)], gira=3, cab=.45)), (4, P((-5, -15), .72, [(-15, 0), (9, -1.5, -.2)], gira=3.5, cab=.4)),
        (5, P((3, -16), .95, [(-15, -3, .8), (12, -5, -.1)], gira=2, bacia=1, cab=-.1, an_b=2.85)), (6, P((4, -17), 1.02, [(-18, -8, 1.3), (16, -6, -.1)], gira=0, bacia=1.5, cab=-.4, an_b=3)),
        (8, P((5, -14.5), .45, [(-15, -2, .5), (17, 0, -.1)], gira=-3, bacia=1.5, cab=-.1, an_b=3.05)), solto=True)

    # ---------- R ----------
    # concentrar: 0-5 abre a base e baixa até a mão fechar no cabo · 6-11 o corpo treme de segurar
    C0, C1 = P((-2, -17.5), .46, [(-14, 0), (12, 0)], gira=2.5, cab=.5), P((-3, -16.2), .54, [(-14, 0), (12, 0)], gira=3.2, cab=.62, an_b=2.76)
    ULT_CARGA = corpo(12, (0, P((0, -24), .06, [(-7, 0), (8, 0)], cab=0)), (2, P((-1, -21.5), .1, [(-11, -1.5, .2), (9, 0)], gira=1, cab=-.1)), (5, C0), (6, C0), (8, C1), (9, C1), (12, C0), solto=True)
    # sacar: 0-2 a lâmina sai inteira · 3-5 vai à linha da mira · 6-7 o corpo arma o bote
    ULT_SACA = corpo(8, (0, C1), (2, P((-1, -18), .36, [(-14, 0), (12, 0)], gira=3.5, cab=.3)), (5, P((-2, -20), -.06, [(-13, 0), (11, -1, -.15)], gira=-3, bacia=1, cab=-.2, an_b=2.6)),
        (7, P((-5, -15), .5, [(-15, 0), (9, -2, -.25)], gira=-1, cab=.1, an_b=2.8)), solto=True)
    ULT_TRAVESSA = corpo(5, (0, P((2, -18), .8, [(-15, -3, .9), (9, -7, 0)], gira=-1, cab=-.1, an_b=2.9)), (1, P((3, -21), 1.15, [(-19, -12, 1.5), (13, -10, .1)], gira=-2, bacia=1.5, cab=-.5, an_b=3.1)),
        (2, P((3, -21), 1.2, [(-20, -14, 1.6), (6, -11, .5)], gira=-2, bacia=1, cab=-.6, an_b=3.15)), (3, P((5, -17), .7, [(-16, -5, .9), (17, -2, -.2)], gira=-2, bacia=1.5, cab=-.2, an_b=3.05)),
        (4, P((3, -14), .12, [(-15, -1, .3), (17, 0, -.2)], gira=-3, bacia=1.5, cab=0, an_b=2.95)), solto=True)
    # passadas: três corpos de 4 quadros; ida e volta usam o mesmo, espelhado (simetria é regra do usuário)
    ULT_PASSA = corpo(4, (0, P((5, -17), .9, [(-16, -6, 1), (15, -4, -.1)], gira=-2, bacia=1, cab=-.3, an_b=3.1)), (3, P((5, -12.5), .3, [(-16, -1.5, .5), (18, 0)], gira=-3, bacia=1.5, cab=-.1, an_b=3)), solto=True) \
        + corpo(4, (0, P((2, -25), .5, [(-14, -12, 1.3), (9, -14, .2)], gira=-1, bacia=1, cab=-.2, an_b=2.7)), (3, P((1, -26), -.2, [(-6, -2, .6), (11, -13, .3)], gira=-3.5, bacia=1.5, cab=-.4, an_b=2.45)), solto=True) \
        + corpo(4, (0, P((0, -19), .15, [(-10, -7, .9), (15, -7, -.5)], gira=1, bacia=1, cab=0, an_b=2.7)), (3, P((-6, -11.5), -.32, [(-13, 0, .2), (17, 0, -.5)], gira=-3, bacia=1.5, cab=.3, an_b=2.52)), solto=True)
    # guardar: 0-2 a ponta procura a boca · 3-10 entra devagar, ele se fecha em volta dela · 11 clique · 12-14 levanta
    ULT_GUARDA = corpo(15, (0, P((1, -16), .5, [(-15, -1, .5), (12, 0)], gira=1, cab=.1, an_b=2.95)), (2, P((0, -19), .3, [(-12, 0), (11, 0)], gira=3, cab=.35)), (3, P((0, -20), .28, [(-11, 0), (11, 0)], gira=3, cab=.4)),
        (7, P((-1, -17.5), .36, [(-12, 0), (11, 0)], gira=2, cab=.6)), (10, P((-2, -14.5), .44, [(-14, -.5, .5), (10, 0)], gira=1, cab=.8)), (11, P((-2, -13.2), .5, [(-14, -.5, .6), (10, 0)], gira=.5, cab=.85)),
        (12, P((-1.5, -16), .4, [(-13, 0, .3), (10, 0)], cab=.6)), (14, P((0, -23.5), .08, [(-7, 0), (8, 0)], cab=.1)), solto=True)
    for i in range(11, 15): ULT_GUARDA[i].update(braco=True, cabo=True, empunha=True)
    # a sombra gigante no fogo (chama.js): 0-4 ergue a espada com as duas mãos · 5-7 desaba. Só a silhueta aparece
    a = lambda m, p, *r, **k: P(*r, mao=m, mao2=(m[0]-1, m[1]+2), segura=False, cot=p, **k)
    ULT_SOMBRA = [dict(q, cabo=False) for q in (entre([(0, a((8, -24), 1, (0, -22), .3, [(-10, 0), (9, 0)], cab=.4)), (2, a((14, -40), -1, (0, -23), .05, [(-12, 0), (11, 0)], gira=-1)), (4, a((7, -60), -1, (-1, -24), -.16, [(-13, 0), (11, 0)], gira=-2, cab=-.3)),
        (5, a((20, -44), -1, (3, -20), .35, [(-15, -1, .3), (14, 0)], gira=1, an_b=2.9)), (6, a((20, -20), -1, (5, -15), .7, [(-16, -2, .5), (16, 0)], gira=2, an_b=3.05)), (7, a((14, -9), 1, (5, -13), .82, [(-16, -2, .5), (16, 0)], gira=3, an_b=3.1))], i) for i in range(8))]

    # ---------- teleporte: mão no cabo do começo ao fim ----------
    TELE_SAI = corpo(6, (0, P((-2, -18), .4, [(-10, 0), (8, 0)], gira=1, cab=.3)), (2, P((2, -18), .8, [(-15, -2, .7), (11, -5, -.1)], gira=2, bacia=1, cab=0, an_b=2.9)),
        (5, P((5, -20), 1.28, [(-22, -13, 1.6), (4, -11, .7)], gira=2, bacia=1, cab=-.6, an_b=3.15)))
    TELE_CHEGA = corpo(7, (0, P((4, -17), .8, [(-14, -5, 1), (13, -4, -.1)], gira=1, bacia=1, cab=-.2, an_b=3.1)), (1, P((-4, -15), -.28, [(-13, 0), (15, 0, -.55)], gira=-1, bacia=1, cab=.2, an_b=2.52)),
        (3, P((-3, -13.5), .3, [(-13, 0), (13, 0, -.1)], gira=1, cab=.5, an_b=2.68)), (6, P((0, -23), .08, [(-7, 0), (8, 0)], cab=.05)))
    TELE_RECUA = corpo(7, (0, P((-5, -18), -.3, [(-14, -5, -.2), (9, -6, -.4)], gira=-2, cab=.2, an_b=2.5)), (1, P((-6, -14), .5, [(-14, 0, .3), (14, 0)], gira=2.5, cab=.1, an_b=2.9)),
        (3, P((-5, -13.5), .62, [(-15, 0, .2), (14, 0)], gira=3, cab=.1, an_b=2.95)), (6, P((0, -23), .12, [(-7, 0), (8, 0)], cab=.05)))
    TELE_ACIMA = corpo(7, (0, P((0, -26), 1, [(-3, -17, 1), (6, -20, .8)], gira=2, cab=.5, an_b=3.3)), (2, P((0, -29), .1, [(-14, -13, 1.1), (9, -17, .2)], gira=-1, bacia=1, cab=.3, an_b=2.7)),
        (4, P((0, -29), .28, [(-12, -11, 1), (7, -14, .2)], cab=.6, an_b=2.85)), (6, P((0, -27.5), .12, [(-8, -8, .6), (6, -6, .1)], cab=.3, an_b=2.95)))
    return [('Saque1', SAQUE1), ('Saque2', SAQUE2), ('Saque3', SAQUE3), ('Saque4', SAQUE4), ('CorteAr', CORTE_AR), ('CorteContra', CONTRA), ('Pose', POSE), ('Revide', REVIDE), ('Finda', FINDA),
            ('UltCarga', ULT_CARGA), ('UltSaca', ULT_SACA), ('UltTravessa', ULT_TRAVESSA), ('UltPassa', ULT_PASSA), ('UltGuarda', ULT_GUARDA), ('UltSombra', ULT_SOMBRA),
            ('TeleSai', TELE_SAI), ('TeleChega', TELE_CHEGA), ('TeleRecua', TELE_RECUA), ('TeleAcima', TELE_ACIMA)]
