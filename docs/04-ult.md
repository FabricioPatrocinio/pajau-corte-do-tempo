# 4. Ult: Corte Congelante (nome provisório)

Inspirada na sensação do corte que para a tela, com identidade própria.

Sensação do corte: limpo, preciso e elegante, na pegada dos cortes do Vergil (DMC), sem copiar golpes, poses ou efeitos específicos dele.

A ult começa com a espada embainhada. A implementação simplificada da V10 serve apenas de referência; a sequência abaixo registra o comportamento atual da V12 e os pontos que ainda podem ser refinados.

## Um corte só (em `jogo/`, 2026-12-18)

Código em `jogo/js/issen.js`. Referências do usuário: a **Yamato** do Vergil (DMC) e o **issen** do Onimusha, com a forma oni. Só o método e a sensação, sem copiar golpe ou arte.

**Regra do usuário:** "forma geométrica" queria dizer **simetria**, não figura. Nada de cubo, estrela, cruz, pentagrama ou qualquer símbolo. Pajau não usa simbologia; quem gosta disso são o diabo e as bestas.

1. **Saque:** uma lua enorme nasce atrás do alvo. Todo mundo vira silhueta nela, e as espadas negras finalmente aparecem. Pajau toma a forma oni: cabelo que sobe, fumaça negra, olho que risca o ar. Sem chifre nem marca.
2. **Travessia** (0,20 s) pela linha da mira.
3. **Passadas:** 2, 4, 6 ou 8, cada uma espelho da anterior, cada vez mais rápidas. São rasas de propósito (`ISSEN.ang`, até 0,42 rad): linhas abertas demais no mesmo ponto virariam estrela.
4. **Silêncio:** ele para do outro lado, de costas para os inimigos, e começa a guardar a espada.
5. **Asas negras** (estágio 2 em diante): 6, 8 ou 12 espadas abrem dos dois lados, recuam e entram aos pares; no 4 há mais 4 por dentro. O alto e o chão ficam abertos, para nunca formar roda ou cruz. Fios pretos prendem mãos e pés (`desenhaFios`).
6. **O clique:** a espada encaixa na bainha e só então **todo o dano acontece** (`marca` anota, `cobra` aplica), a lua parte ao meio e a tela desliza no mesmo corte. Ele volta exatamente ao ponto de início.

No chefe, as asas dão lugar ao cerco (`juizo.js`), e o dano das passadas é cobrado antes de o cerco começar. Números em `ISSEN`, `ASAS` e `LUNA`. Dura cerca de 1,3 s no estágio 1 e 4,8 s no 4. Finalização do penitente: antes tinha duas linhas em cruz; agora é um corte inclinado.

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
