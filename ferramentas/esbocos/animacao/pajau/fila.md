# Fila de pedidos de arte do Pajau

Um pedido por dia, quando der. Como fazer:

1. Abra uma conversa nova no ChatGPT (ou no Gemini) e anexe `assets/personagens/pajau3/referencia.png`.
2. Cole o **cabeçalho** e, logo abaixo, o pedido do dia.
3. Se o personagem sair diferente, peça: "mantenha exatamente o personagem da referência".
4. Salve a imagem em Downloads com o nome `pajau-<ação>.png` (ex.: `pajau-correr.png`) e marque `[x]` aqui.

Depois, Claude recorta com `ferramentas/animacao/corta_folha.py`, confere com a prancha e só coloca no jogo com o seu "pode".

## Cabeçalho (cole sempre)

> Use o personagem desta imagem como referência exata: mesmo rosto magro e cansado, cabelo branco comprido e bagunçado, terno preto rasgado e sujo de terra, camisa clara aberta, calça e botas pretas, pano vermelho na cintura. Mesmo estilo de pixel art e mesma proporção. Crie UMA imagem com as poses lado a lado, todas vistas de lado, virado para a direita, corpo inteiro, mesmo tamanho e pés na mesma linha, com espaço entre elas. Fundo cinza liso, sem cenário, sem texto, sem efeitos, sem capa. Nunca desenhe espada nem bainha: quando ele estiver armado, as mãos ficam fechadas como se segurassem um cabo (o jogo desenha a lâmina). Cada pose deve mudar de verdade (ombros, mãos, cabeça, cabelo, abas do casaco); não estique nem incline a figura inteira.

## Pedidos

- [x] **Combo, primeiro teste** (2026-12-24): 6 poses, em `combo/fontes/folha-6-poses.png`. Provou que o ChatGPT mantém o Pajau entre poses. Não entra no jogo assim: a espada vem desenhada na mão (o jogo desenha a dele, com raios e rastro) e as poses não batem com os 4 golpes do combo (`GOLPES` em `jogo/js/pajau.js`).
- [ ] **Combo, golpes 1 e 2**: 6 poses, mãos fechadas como se segurassem um cabo, **SEM espada** (o jogo põe a dele). Golpe 1, corte de baixo para cima: 1 mãos baixas atrás do quadril, corpo torcido; 2 braços subindo na frente do peito; 3 braços no alto à frente, corpo esticado. Golpe 2, corte de cima para baixo: 4 mãos acima da cabeça; 5 mãos descendo na frente do corpo; 6 mãos embaixo, na frente dos joelhos, corpo curvado.
- [ ] **Combo, golpes 3 e 4**: igual, **SEM espada**. Golpe 3, corte horizontal largo: 1 mãos atrás, à altura da cintura, ombros virados para trás; 2 braço esticado à frente na altura do peito; 3 braço passou para o outro lado, corpo girado. Golpe 4, golpe final no chão: 4 salta com as duas mãos acima da cabeça; 5 no ar, mãos descendo com força; 6 aterrissa agachado, mãos batendo no chão à frente.
- [ ] **Parado**: 6 poses. Em pé, exausto, respirando com dificuldade: o peito sobe e desce, os ombros acompanham, a cabeça cede um pouco e volta, uma mão abre e fecha. Sem espada.
- [ ] **Correr**: 8 poses. Ciclo de corrida completo, corpo inclinado para a frente, braços soltos, abas do casaco e pano vermelho voando para trás. Sem espada. A pose 8 emenda na 1.
- [ ] **Pular e cair**: 6 poses. 1 agacha para pegar impulso; 2 sobe esticado; 3 no alto, pernas encolhidas; 4 começa a cair; 5 cai com as pernas abertas; 6 aterrissa agachado.
- [ ] **Saque (iaidô)**: 6 poses. 1 parado, mão sobre o lado da cintura, sem espada; 2 abaixa o corpo; 3 a mão fecha num cabo já em movimento; 4 corte horizontal longo, braço todo esticado; 5 continua, corpo torcido; 6 para, mão baixa.
- [ ] **Defesa**: 4 poses. Os dois punhos juntos na frente do peito, como se segurassem uma espada na vertical; a 2 e a 3 recuam um pouco como se aparassem um golpe forte; a 4 volta.
- [ ] **Levar golpe**: 4 poses. Golpe vindo da frente: tronco joga para trás, cabeça vira, um pé escorrega, e ele se recompõe.
- [ ] **Morrer**: 6 poses. Cai de joelhos, apoia uma mão no chão, tomba de lado e fica imóvel. Sem sangue exagerado.
- [ ] **Guardar a espada**: 6 poses. A mão faz um giro curto, como se girasse uma espada, e abre devagar; o corpo relaxa e endireita.
- [ ] **Avanço**: 4 poses. 1 agachado, mãos fechadas para trás; 2 e 3 corpo quase na horizontal, deslizando rápido para a frente com o braço esticado; 4 freia, corpo jogado para trás, pés derrapando.
- [ ] **Teleporte**: 4 poses. Ele se curva e o corpo começa a se desfazer em fumaça escura, de baixo para cima; a 4 é quase só fumaça.
- [ ] **Abertura: rastejar**: 6 poses. De bruços na terra, a mão crava no chão e puxa o corpo; ciclo de rastejar.
- [ ] **Abertura: levantar**: 6 poses. De quatro, apoia um joelho, falha, sobe curvado e fica em pé.
- [ ] **Abertura: lavar**: 6 poses. Ajoelhado na beira da água, junta água nas mãos e lava o rosto; a 6 levanta a cabeça.
