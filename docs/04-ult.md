# 4. Ult: Corte Congelante (nome provisório)

Inspirada na sensação do corte que para a tela, com identidade própria.

Sensação do corte: limpo, preciso e elegante, na pegada dos cortes do Vergil (DMC), sem copiar golpes, poses ou efeitos específicos dele.

A ult começa com a espada embainhada: o corte é o próprio saque, e o risco atravessa a tela bem no meio, na horizontal. A V10 mantém uma implementação jogável simplificada para servir de referência.

## Sequência

1. O personagem ergue a espada (pose de ult).
2. O tempo congela: inimigos e também pessoas ao redor (aliados, NPCs) ficam travados no lugar.
3. Uma energia enche o ambiente, como uma onda que cobre todos os personagens e a sala (não é água literal, é energia preenchendo o espaço).
4. A cor de todo o ecossistema muda: cenário e personagens assumem outra paleta enquanto o tempo está parado.
5. O personagem dá um corte fino em forma de lâmina, orientado pela mira e limitado pelo alcance.
6. A cena escura retorna à paleta normal, o tempo volta e o dano aparece. Evitar um clarão branco que esconda o desenho do corte.

## Ideias técnicas

- Congelamento: pausar a animação e a física dos outros personagens (time scale local), mantendo o personagem e os efeitos ativos.
- Preenchimento de energia: shader de pós-processamento com uma frente de onda que se espalha a partir do personagem e troca a paleta por onde passa.
- Troca de cor: color grading / LUT trocado durante a ult.
- Corte na tela: lâmina 2D estreita e pontuda que cresce ao longo da linha de mira, com borda metálica e contorno escuro; não desenhar como um feixe grosso ou clarão.

## Em aberto

- Qual cor a energia deixa o mundo (roxo do personagem? outra cor exclusiva da ult?).
- Aliados ficam travados ou ganham algum efeito?
