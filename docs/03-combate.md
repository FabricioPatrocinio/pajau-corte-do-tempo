# 3. Combate e animação

> **Histórico**, da época dos protótipos. O estado atual está em [12-jogo-base.md](12-jogo-base.md) e no [índice](00-contexto-compartilhado.md).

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
- Saque planejado: mão direita no cabo e mão esquerda na boca da bainha; o tronco gira; a bainha é puxada para trás enquanto a lâmina desliza pra fora, acelerando; o arco grande do braço vira um corte horizontal; depois uma sacudida da lâmina e a guarda com as duas mãos.
- Guardar: a ponta volta até a boca da bainha, entra devagar e fecha rápido no final.
- Ao sacar, sai uma energia da bainha/lâmina (efeito a definir: faísca, onda roxa, rastro).
- Lâmina reduzida para 0,95 (bainha acompanha) para o braço alcançar o saque de forma realista.

## Reação aos golpes

- Todo golpe gera reação no outro: recuo visível, atordoamento curto (hitstun) e som/efeito de impacto.
- Pulo existe no duelo: serve pra esquivar, passar por cima de golpes baixos e atacar de cima.
- Na V10, quicar na parede com pulo dispara um avanço aéreo com corte próprio; bater na parede durante o dash também emenda esse ataque. O golpe interrompe o combo atual, avança para longe da parede e pode acertar a sombra uma vez.
- Colisão entre personagens: eles se empurram e não atravessam um ao outro.
- Efeitos por golpe/poder: empurrão (joga o outro pra longe), lentidão ou só dano.
- Pajau: foco em dano puro e alto, sem empurrão nem lentidão. Compensa com risco (golpes que exigem timing).

## Som no protótipo V10

- Os efeitos de golpe são sintetizados localmente: corte próximo, golpe final, lâmina arremessada, impacto dividido e saque metálico têm timbres mais fortes e separados.
- Há uma camada ambiente baixa, sem melodia, para sustentar o cenário noturno. Ela é provisória e pode ser substituída pela música de guitarra do projeto.
- A tecla M alterna todos os sons.

## Combate e áudio na V12

- O pulo usa velocidade vertical e gravidade em unidades por segundo, com entrada única por pressionamento da tecla.
- O corte próximo e o corte arremessado são exclusivos durante suas janelas de ação; enquanto o projétil está no ar, o combo próximo espera. Isso mantém um intervalo visual entre os ataques.
- Sons separados acompanham corte próximo, pulo, lançamento, impacto, saque da ultimate e divisão da sombra. A música provisória `Pale Breath (Loop)` começa na primeira tecla/clique e pode ser alternada com M.
- A ultimate usa R segurado e solto: concentra por níveis (0–0,68 s = 2 passagens; 0,68–1,30 s = 4; 1,30 s ou mais = 6). O tempo do cenário congela durante a concentração e execução. Após o saque, Pajau avança na direção travada pela mira, alterna passagens de ida e volta com hit-stop curto e termina exatamente no ponto inicial. A V12 mostra o nível e a contagem de cortes no HUD.
- O HUD da V12 usa barras finas e curtas de vida e mana, com a mana representando a recarga da ultimate.

## Lâmina arremessada na V10

- O botão direito lança pelo ar um corte metálico apontado pelo cursor, com rastro e núcleo de lâmina claro.
- No impacto, a sombra se separa em duas metades orientadas pelo corte e volta a se juntar. Um golpe fatal derrota o inimigo após a animação.

## Timing dos golpes

O timing do combo precisa melhorar. Regras para as próximas versões:

- Cada golpe em 3 partes: preparação curta e legível, impacto rápido, recuperação.
- Golpe rápido (Q / Quadrado): preparação mínima, recuperação curta, encadeia fácil.
- Golpe forte (E / Triângulo): preparação mais longa (dá pra ler e defender), impacto pesado.
- Hit-stop: uma pausa de alguns quadros no impacto pra dar peso.
- Janela de encadeamento: apertar de novo perto do fim do golpe emenda o próximo, sem esperar a animação acabar.
- O próximo golpe do combo só sai se o botão for apertado; sem apertar, ele volta à guarda.

## Ataques com a espada embainhada

- Com a espada ainda na bainha, o Pajau luta usando a espada embainhada como bastão: golpes de impacto, leves e de alcance longo.
- É o estado padrão da luta: bate com a bainha, e só saca (Triângulo) quando quer o golpe cortante e a congelada.
- Ideia: esses golpes enchem a barra de energia e preparam o saque e a ult.

## Defesa e contra-ataque

A defesa é parte central do duelo (diferente de jogos de pura habilidade como LoL): defender bem recompensa, errar o tempo pune.

- Bloqueio (segurar defesa): segura golpes comuns, mas gasta uma barra de guarda. Guarda quebrada = atordoado por um instante.
- Defesa perfeita (apertar defesa no instante do golpe): desvia o golpe, não gasta guarda, enche a barra de energia e abre uma janela curta de contra-ataque.
- Contra-corte: atacar dentro dessa janela dá um golpe forte e estiloso, com um micro câmera lenta (combina com o tema do tempo).
- Errar o tempo: apertar defesa cedo ou tarde demais deixa uma brecha de recuperação; o adversário pode punir.
- Golpes pesados ou carregados quebram bloqueio comum, mas podem ser desviados com defesa perfeita.
- Inspiração na sensação do Onimusha (defender bem compensa, contra-ataque no tempo certo), com regras e nomes próprios.

## Combos por sequência de botões

- Cada combo é disparado por uma sequência de botões própria (ex.: ataque, ataque, ataque = combo base; variações com segurar, pausar entre toques ou direção mudam o combo).
- A ult é um desses movimentos, com sua própria entrada.
- Definir: lista de combos, entradas de cada um e janela de tempo entre toques.

## Técnica

- Animação por poses-chave com easing.
- Balanço com molas (spring) movidas pela velocidade de giro do corpo e do braço.
- Rastro: histórico das posições da ponta e do meio da lâmina, formando uma faixa que some aos poucos.
- No Godot: AnimationPlayer/AnimationTree para as poses, física simples ou script de mola para o balanço, mesh dinâmica para o rastro.
