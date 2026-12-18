# 4. Ult: Corte Congelante (nome provisório)

Inspirada na sensação do corte que para a tela, com identidade própria.

Sensação do corte: limpo, preciso e elegante, na pegada dos cortes do Vergil (DMC), sem copiar golpes, poses ou efeitos específicos dele.

A ult começa com a espada embainhada. A implementação simplificada da V10 serve apenas de referência; a sequência abaixo é a direção nova para validar no protótipo.

## Sequência proposta para o próximo protótipo

1. **Preparação curta:** Pajau leva a mão à bainha e saca a espada; o cenário escurece e o som/pose deixam claro que a ult começou.
2. **Primeira passagem:** seguindo a direção capturada do cursor e dentro do alcance, ele atravessa o alvo com um corte fino. O movimento deve ler como deslocamento rápido do personagem, não como teleporte sem causa.
3. **Pausa de impacto:** atrás do inimigo, a ação segura por poucos quadros. Um risco fino marca o primeiro corte no corpo do alvo.
4. **Corte de retorno:** Pajau cruza de volta para o lado de onde partiu com um segundo corte. Esse golpe conclui a combinação e divide a sombra pela linha do corte; Pajau termina em pose firme com a espada.
5. **Confirmação:** uma segunda pausa curta deixa o impacto assentar; então voltam a cor e o ritmo normais. Evitar clarão branco ou um feixe grosso que esconda os personagens.

### Regras de leitura e controle

- R continua ativando a ult e o cursor define a direção. Capturar a mira no início para a sequência não girar de forma inesperada.
- Priorizar um inimigo alinhado à mira e dentro do alcance. Sem alvo válido, executar a sequência na direção da mira sem reposicionamento mágico.
- O escurecimento deve manter a silhueta de Pajau, do inimigo e da lâmina visíveis.
- As pausas são hit-stop curto nos impactos; não congelar a animação inteira da ult. O jogador deve enxergar saque, ida, retorno e conclusão.
- Bloquear movimento e outros ataques durante a animação. Respeitar chão e paredes para evitar atravessar obstáculos.
- O dano e a derrota devem acompanhar os dois cortes e a divisão visual, sem deixar pedaços cobrindo o cenário por muito tempo.
- Validar primeiro duração, direção e legibilidade. Cor, energia ambiente e detalhes de câmera podem ser refinados depois.

## Ideias técnicas

- Fazer primeiro com animações, deslocamento e efeitos simples do Canvas; não exigir shader ou sistema de pós-processamento.
- Manter a lâmina 2D estreita e pontuda, com borda metálica e contorno escuro.
- Congelar brevemente os quadros no momento de cada acerto para reforçar o impacto.

## Em aberto

- Qual cor a energia deixa o mundo (roxo do personagem? outra cor exclusiva da ult?).
- Aliados ficam travados ou ganham algum efeito?
- A ult deve acertar apenas o alvo principal ou também inimigos atravessados no caminho?
