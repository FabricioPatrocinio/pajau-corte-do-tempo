# 3. Combate e animação

## Princípios

- Golpes legíveis: o braço e a espada fazem arcos grandes, para o jogador ver e achar bonito.
- Tronco gira junto com o golpe.
- Rastro de corte na ponta da lâmina mostrando o arco.
- Balanço (movimento secundário): casaco, cachecol, cabelo e fita da espada reagem com atraso ao movimento.

## Combo base (protótipo)

1. Corte diagonal de cima para baixo.
2. Corte horizontal.
3. Corte vertical de cima para baixo, com pausa no fim.

## Movimento realista e estiloso

- Os movimentos precisam ser fisicamente plausíveis, mas rápidos e estilosos.
- Braços com articulação (ombro, cotovelo, mão) via IK: as mãos seguem o cabo e a bainha de verdade.
- Sacar (protótipo v6): mão direita no cabo e mão esquerda na boca da bainha; o tronco gira; a bainha é puxada para trás enquanto a lâmina desliza pra fora, acelerando; o arco grande do braço vira um corte horizontal; depois uma sacudida da lâmina e a guarda com as duas mãos.
- Guardar: a ponta volta até a boca da bainha, entra devagar e fecha rápido no final.
- Ao sacar, sai uma energia da bainha/lâmina (efeito a definir: faísca, onda roxa, rastro).
- Lâmina reduzida para 0,95 (bainha acompanha) para o braço alcançar o saque de forma realista.

## Combos por sequência de botões

- Cada combo é disparado por uma sequência de botões própria (ex.: ataque, ataque, ataque = combo base; variações com segurar, pausar entre toques ou direção mudam o combo).
- A ult é um desses movimentos, com sua própria entrada.
- Definir: lista de combos, entradas de cada um e janela de tempo entre toques.

## Técnica

- Animação por poses-chave com easing.
- Balanço com molas (spring) movidas pela velocidade de giro do corpo e do braço.
- Rastro: histórico das posições da ponta e do meio da lâmina, formando uma faixa que some aos poucos.
- No Godot: AnimationPlayer/AnimationTree para as poses, física simples ou script de mola para o balanço, mesh dinâmica para o rastro.
