#!/usr/bin/env python3
"""Sintetiza os seis sons de espada do jogo, do zero, sem usar gravação de ninguém.

Uso: python3 ferramentas/gerar_sons.py      (precisa de numpy, scipy e ffmpeg)
Saída: assets/audio/gerados/*.mp3. PROPOSTA: o jogo ainda usa os antigos (som.banco, em jogo/js/som.js) até o usuário ouvir e aprovar.
"""
import subprocess
from pathlib import Path
import numpy as np
from scipy.signal import butter, lfilter

TX = 44100
SAIDA = Path(__file__).resolve().parent.parent / 'assets/audio/gerados'
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(TX*d))/TX
def env(d, sobe, cai, pot=1.0):
    t = t_(d); return np.minimum(1, t/sobe)**pot*np.exp(-np.maximum(0, t-sobe)/cai)
def sopro(d, f, q, forma):
    """Ruído num filtro ressonante que muda de altura: f = pontos (instante, Hz). É o ar cortado."""
    n = int(TX*d); x = rng.standard_normal(n); fs = np.interp(t_(d), *zip(*f)); y = np.zeros(n); a = b = 0.0
    g = 2*np.sin(np.pi*np.minimum(fs, 9000)/TX); r = 1/q
    for i in range(n):
        a += g[i]*b; alto = x[i]-a-r*b; b += g[i]*alto; y[i] = b
    return y/np.abs(y).max()*forma
def aco(d, base, brilho=1.0, cai=.5, batida=3.0, n=34):
    """Lâmina vibrando: muitas parciais tortas, bem juntas (poucas soariam como sino); os agudos morrem antes."""
    t = t_(d); y = np.zeros_like(t); s = np.random.default_rng(int(base))
    for k in range(n):
        f = base*(1+k*.31+s.uniform(-.12, .12))
        if f > 15500: break
        v = brilho**(k*.25)*s.uniform(.35, 1)*np.exp(-((f-5200)/5200)**2)
        for lado in (-1, 1): y += v*np.sin(2*np.pi*(f+lado*batida*s.uniform(.5, 2))*t+s.uniform(0, 6.28))*np.exp(-t/(cai*s.uniform(.45, 1)/(1+k*.07)))
    return y/np.abs(y).max()
def filtra(x, tipo, f): b, a = butter(2, np.array(f)/(TX/2), tipo); return lfilter(b, a, x)
def baque(d, f0, f1, cai): t = t_(d); f = f1+(f0-f1)*np.exp(-t/.03); return np.sin(2*np.pi*np.cumsum(f)/TX)*np.exp(-t/cai)
def soma(d, *partes):
    y = np.zeros(int(TX*d))
    for em, v, x in partes: i = int(em*TX); x = x[:len(y)-i]; y[i:i+len(x)] += v*x
    return y
def sala(x, v=.12, d=.35):
    n = int(TX*d); r = rng.standard_normal(n)*np.exp(-t_(d)[:n]/(d/5)); r = filtra(r, 'lowpass', 4200); m = np.fft.irfft(np.fft.rfft(x, len(x)+n)*np.fft.rfft(r, len(x)+n)); m = m[:len(x)]
    return x+m/np.abs(m).max()*np.abs(x).max()*v

SONS = {
    # corte curto e seco: o ar abre, desce, e um fio de aço passa junto
    'golpe': lambda: soma(.3, (0, .9, sopro(.3, ((0, 500), (.05, 1500), (.3, 260)), 1.6, env(.3, .045, .055))), (.02, .35, sopro(.25, ((0, 3800), (.25, 1500)), 3, env(.25, .03, .04))), (.03, .06, aco(.25, 1450, .8, .08)), (0, .5, baque(.2, 170, 70, .05))),
    # onda lançada: sopro mais longo que se afasta, com zumbido
    'lanca': lambda: sala(soma(.55, (0, .9, sopro(.55, ((0, 700), (.06, 2400), (.55, 420)), 2.6, env(.55, .04, .14))), (0, .35, baque(.5, 240, 95, .13)), (.02, .13, aco(.5, 980, .75, .2, 7))), .16),
    # aço no corpo: estalo, corte molhado curto e a lâmina que fica soando
    'impacto': lambda: sala(soma(.62, (0, .9, filtra(rng.standard_normal(int(TX*.05)), 'highpass', 2500)*env(.05, .001, .008)*.5), (0, .9, baque(.3, 210, 58, .07)), (.004, .55, sopro(.2, ((0, 2600), (.2, 700)), 1.2, env(.2, .004, .04))), (.006, .5, aco(.6, 1180, .95, .2, 5))), .14),
    # o corpo se parte: peso no grave e um rasgo que vem depois
    'divide': lambda: sala(soma(.55, (0, 1, baque(.55, 130, 44, .17)), (.02, .5, sopro(.45, ((0, 1900), (.45, 300)), 1.5, env(.45, .02, .1))), (.1, .28, sopro(.3, ((0, 4200), (.3, 1600)), 2.5, env(.3, .06, .06))), (.01, .12, aco(.5, 760, .7, .16))), .2),
    # saque: a lâmina raspa a boca da bainha subindo, solta, e canta
    'saque': lambda: sala(soma(1.58, (0, .55, sopro(.34, ((0, 2300), (.3, 6200), (.34, 6800)), 7, np.linspace(.15, 1, int(TX*.34))**1.6*(.75+.25*np.sin(2*np.pi*46*t_(.34))))), (.31, .5, filtra(rng.standard_normal(int(TX*.03)), 'highpass', 3000)*env(.03, .001, .005)*.6), (.31, .8, aco(1.25, 1320, .97, .42, 2.2)), (.31, .25, sopro(.4, ((0, 3000), (.4, 700)), 1.8, env(.4, .03, .09)))), .22, .7),
    # passada: vem de longe, cruza e vai embora
    'corre': lambda: sala(soma(.99, (0, .95, sopro(.95, ((0, 380), (.12, 2100), (.3, 1300), (.95, 240)), 2.2, env(.95, .1, .17, 2))), (.04, .2, aco(.8, 890, .7, .18, 9)), (.02, .4, baque(.6, 190, 62, .16))), .2),
}
NIVEL = {'golpe': .125, 'lanca': .149, 'impacto': .194, 'divide': .17, 'saque': .126, 'corre': .117}      # volume médio dos antigos, para trocar sem remixar
if __name__ == '__main__':
    SAIDA.mkdir(parents=True, exist_ok=True)
    for nome, faz in SONS.items():
        x = faz(); n = int(.012*TX); x[-n:] *= np.linspace(1, 0, n); x = x/np.sqrt((x**2).mean())*NIVEL[nome]; x = np.tanh(x*1.05)*.97
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(TX), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-b:a', '160k', str(SAIDA / f'{nome}.mp3')], input=x.astype(np.float32).tobytes(), check=True)
        print(f'{nome}: {len(x)/TX:.2f} s, pico {np.abs(x).max():.2f}, médio {np.sqrt((x**2).mean()):.3f}')
