# 4. Ult: Corte Congelante (nome provisório)

Inspirada na sensação do corte que para a tela, com identidade própria.

Sensação do corte: limpo, preciso e elegante, na pegada dos cortes do Vergil (DMC), sem copiar golpes, poses ou efeitos específicos dele.

A ult começa com a espada embainhada. A implementação simplificada da V10 serve apenas de referência; a sequência abaixo registra o comportamento atual da V12 e os pontos que ainda podem ser refinados.

## Direção nova: corte fino e sutil (usuário, 2026-12-19), esboço aguardando aprovação

**Do usuário:** o R ficou legal, porém exagerado, explosivo e com pouco estilo. "Pajau é um corte fino e sutil, mas com poder terrível, como o corte que fez na lua."

Esboço: [ultimate-corte-fino.png](conceitos/ultimate-corte-fino.png). Vale para todos os estágios, se aprovado:

- O mundo para e **perde a cor**. O pano dela é a única cor que fica.
- **Uma linha de 1 px** atravessa a tela. Sem clarão, sem explosão, sem raio.
- O que está acima da linha **escorrega alguns pixels**, como a lua. Só no clique da bainha os corpos se partem.
- Proposta para os estágios: cresce o que foi cortado, nunca o brilho (1, o inimigo; 2, todos na linha; 3, poucos cortes em silêncio; 4, a paisagem inteira).

O texto abaixo descreve o que está no jogo hoje.

## Quatro golpes, um por estágio (em `jogo/`, 2026-12-19; vale sobre o resto deste arquivo)

Pedido do usuário: o R estava "jogado"; cada etapa um golpe diferente, com estilo e prazer de usar (referência: as ultimates do Vergil no DMC5, só a sensação), com raios negros e, em alguns casos, chamas negras. Os fios que prendiam os inimigos eram feios: **corrente só se sair do chão e fizer sentido**; na dúvida, só espadas.

| Estágio | Golpe | O que acontece | Dano em cada alvo (chefe) |
|---|---|---|---|
| 1 | Travessia | um corte só, com raio negro correndo na linha | 2 |
| 2 | Chão Negro | ele crava a espada, a rachadura corre para os dois lados e lâminas negras rompem o chão, levantando cada inimigo | 28 (cerco) |
| 3 | Mil Cortes | ele some, 20 cortes enchem a tela cada vez mais rápido, com raios; tudo para; a tela se parte em faixas | 17 (cerco + 15) |
| 4 | Fome | fogo negro, correntes saem do chão e prendem, a sombra dele se levanta, ergue a espada e corta o mundo | mata (cerco + 14) |

- **Todos terminam igual:** silêncio, a espada entra devagar na bainha, o clique, e só então o dano (`marca` anota, `cobra` aplica) e a tela se parte (`desenhaRacha`).
- **Código:** `atos.js` (tabela `ATOS`, um passo por golpe em `PASSO_ATO`), `chama.js` (fogo, raio, corrente, espinho e sombra), `issen.js` (dano, centro, bainha, presença), `ult.js` (carga, travessia, racha).
- **Preto na noite só aparece com contorno:** tudo é pintado em três passadas (violeta, claro, preto).
- **O mundo para no R**, então o que é dele usa `oni.t`, nunca `amb.t`.
- **No chefe**, do estágio 2 em diante abre o cerco de espadas (`juizo.js`), agora com correntes do chão; no 3 e no 4 o golpe do estágio vem depois.
- **Regra do usuário:** simetria, nunca símbolo. Sem estrela, cruz ou pentagrama.
- **Corrigido:** monstros mortos reapareciam de pé durante o R, porque o desenho pulava o corpo desfeito enquanto o R estava ativo.

## Estágios e espadas negras (em `jogo/`, 2026-12-18)

Vale sobre o texto da V12 abaixo. Código em `jogo/js/fome.js`; números na tabela `FOME`.

| Estágio | Pontos | Segurar R | O que sai |
|---|---|---|---|
| 1 Quieta | 0 | toque | travessia + 2 passadas |
| 2 Inquieta | 8 | 0,68 s | travessia + 4 passadas + 6 espadas |
| 3 Acordada | 18 | 1,30 s | travessia + 6 passadas + 8 espadas |
| 4 Faminta | 30 | 1,85 s | travessia + 8 passadas + 16 espadas + finalização de cada monstro |

- **Sobe:** acerto +1; golpe diferente do anterior +1 extra; encaixe no ritmo +2; defesa perfeita, Instante e revide +3; guardar com calma +6.
- **Desce:** levar dano derruba um estágio; fora de luta, esvazia devagar depois de 8 s; usar o R zera.
- **Teto:** lascas da lua. Sem lasca vai até o 2, com uma até o 3, com duas até o 4 (simplifica a proposta do `docs/14`, que abria o 4 ao vencer o Luzeiro).
- **Na tela:** a bainha brilha, vaza luz e solta raios conforme o estágio; quatro marcas ao lado do R.
- **Finalizações (`FINAL`):** lobo aberto ao meio no ar; cangaceiro em fatias; penitente em quatro, com a porta; carpideira se desfaz para cima. Em chefes, as espadas circulam e entram (cerco), e a morte é uma execução com interrogatório: veja `docs/12-jogo-base.md`.

## Comportamento implementado na V12

1. **Concentração:** segurar R interrompe o tempo do cenário e carrega a ult. O cursor atualiza a direção enquanto Pajau prepara a espada.
> **Decisão do usuário (2026-12-18):** em `jogo/`, o R começa só com 2 cortes. Cada lasca da lua abre mais 2, até 6. Os tempos de carga não mudaram; `ult.max` é o limite atual.

2. **Níveis:** soltar R antes de 0,68 s executa o nível 1 (duas passagens); entre 0,68 s e 1,30 s, nível 2 (quatro); a partir de 1,30 s, nível 3 (seis).
3. **Passagens:** após o saque, Pajau avança pela linha da mira até o alvo alinhado e dentro do alcance, ou percorre a distância fixa na direção escolhida. Cada passagem seguinte inverte o sentido, alternando ida e volta.
   **Atualização (usuário, 2026-12-19):** enquanto atravessa, o corpo vira espectro e deixa o mesmo sumiço em fatias do dash, mais ecos curtos ao longo do percurso. No fim da passagem, ele reaparece; a espada e o risco continuam legíveis.
4. **Pausas e efeito:** cada passagem dura cerca de 0,42 s e termina com 0,15 s de hit-stop. A tela escurece durante a execução e cada movimento deixa um corte fino.
5. **Retorno:** ao fim da sequência, Pajau volta exatamente às coordenadas em que começou, com uma breve pose de conclusão.

### Regras de leitura e controle

- R é uma entrada de segurar e soltar; o cursor define a direção e o nível é travado ao soltar.
- Priorizar um inimigo alinhado à mira e dentro do alcance. Sem alvo válido, executar a sequência na direção da mira sem reposicionamento mágico.
- O escurecimento deve manter a silhueta de Pajau, do inimigo e da lâmina visíveis.
- O mundo, os inimigos e o ciclo do céu ficam congelados durante a concentração e a execução; a animação da ult continua.
- Bloquear movimento e outros ataques durante a animação. Respeitar chão e paredes para evitar atravessar obstáculos.
- O dano e a derrota devem acompanhar os dois cortes e a divisão visual, sem deixar pedaços cobrindo o cenário por muito tempo.
- A duração cresce com o nível: duas, quatro ou seis passagens. Validar duração, direção e legibilidade no jogo; cor, energia ambiente e câmera podem ser refinadas depois.

## Ideias técnicas

- Fazer primeiro com animações, deslocamento e efeitos simples do Canvas; não exigir shader ou sistema de pós-processamento.
- Manter a lâmina 2D estreita e pontuda, com borda metálica e contorno escuro.
- Congelar brevemente os quadros após cada passagem para reforçar o impacto.

## Em aberto

- Qual cor a energia deixa o mundo (roxo do personagem? outra cor exclusiva da ult?).
- Aliados ficam travados ou ganham algum efeito?
- A ult deve acertar apenas o alvo principal ou também inimigos atravessados no caminho?
