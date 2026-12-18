# 14. Novo visual do Pajau (em discussão)

**Nada disto está no jogo.** Aguarda a escolha do usuário. Imagem: [pajau-conceitos-1.png](conceitos/pajau-conceitos-1.png). Desenho: `ferramentas/conceito_pajau.py`.

## Pedido do usuário (2026-12-18)

O boneco atual está "animado e redondo demais". Quer algo sério e adulto, com o estilo de DMC e o peso de Blasphemous: mais dark, calça preta, sapato, **sem capa**. A espada é boa, mas exagerada. Raios e efeitos ficam como estão. Fazer o conceito junto, com calma.

## O que deixa o atual infantil

Cabeça com quase 1/4 da altura, contorno preto em volta de tudo, membros em tubo, abas do paletó em balão e espada do tamanho do corpo.

## Regras propostas para qualquer opção

- Cabeça com cerca de 1/7 da altura, ombros marcados, cintura fina, base aberta.
- Sem contorno preto: a forma sai de um fio de luz da lua.
- Formas em ângulo e cores apagadas. Vermelho só no pano dela.
- Espada reta, fina e cerca de 30% menor, sem dourado brilhante.

## Opções

- **A, O Enterrado:** camisa suja de terra, colete preto, pano amarrado no punho da espada.
- **B, O Luto:** terno preto justo, cabelo branco liso sobre um olho, pano cobrindo a boca.
- **C, O Penitente:** camisa aberta, cicatriz no peito, pano vendando os olhos.

Recomendação do Claude: A com o cabelo branco de B. Mangas claras deixam o golpe legível na noite.

## Segunda rodada (2026-12-18)

Imagem: [pajau-conceitos-2.png](conceitos/pajau-conceitos-2.png). Continua fora do jogo, aguardando aprovação. O script atual gera esta folha; o da primeira está no commit `637df1f`.

**Decidido pelo usuário:** base é a opção **B**, com tronco mais fino. Espada um pouco maior que a da primeira folha e bainha na mesma proporção. O pano sai do pescoço e vai para a bainha ou para a mão. Respeitar a proporção de tela entre personagem e inimigos.

**Como ficou:** altura de 54 px, a mesma do atual; lâmina e bainha de 43 px (eram 47 no jogo e 37 na primeira folha). Recomendação do Claude: pano na bainha, porque ele reage a cada dash e deixa as mãos livres.

### Golpes pedidos pelo usuário (ainda não implementados)

- **Recuo:** dash para trás.
- **Avanço:** segurar o triângulo (Y / botão direito) e soltar.
- **R totalmente carregado:** finalização especial, com uma execução própria para cada monstro. Exemplos do usuário: cortar ao meio; espadas negras no céu descendo com raios.

### Finalizações, uma por monstro (proposta do Claude)

| Inimigo | Finalização |
|---|---|
| Lobo | salta e é aberto ao meio no ar; Pajau passa por baixo |
| Cangaceiro | um corte só, e ele se parte quando a espada volta à bainha |
| Penitente | a lâmina atravessa a porta e quem está atrás dela |
| Carpideira | espadas negras a prendem no ar e o raio desce por elas |
| Luzeiro | todas as espadas do céu, como a noite devolvendo a queda dele |

Ordem sugerida: sprite novo (parado, correr, golpes), recuo, avanço, finalizações. Uma fatia por commit. Conferir em `04-ult.md` e `03-combate.md` antes de mudar o R.
