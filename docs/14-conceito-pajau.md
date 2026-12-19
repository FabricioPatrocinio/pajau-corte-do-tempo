# 14. Novo visual do Pajau

**Já no jogo:** personagem, espada e bainha menores, pano na bainha, teleporte para cima, recuo, Corrente do Instante e monstros redesenhados. **Ainda não:** avanço carregado, guarda lenta, estágios do R e finalizações por monstro. Imagem: [pajau-conceitos-1.png](conceitos/pajau-conceitos-1.png). Desenho: `ferramentas/conceito_pajau.py`.

## Terceira rodada: issue 13 (2026-12-19), REPROVADA

**O usuário achou o cabelo e o aspecto horríveis.** Substituída pela folha do usuário: [15-pajau-novo.md](15-pajau-novo.md). O pedido abaixo continua valendo; o desenho, não.

Imagem: [pajau-conceitos-3.png](conceitos/pajau-conceitos-3.png). Desenho: `ferramentas/esbocos/pajau3.py`; cena: `ferramentas/esbocos/cena3.js`. **Ainda não está no jogo.**

**Do usuário:** o atual parece infantil. Ombros caídos, cabelo mais curto, preto e branco. Ele é um **magro forte**: ombro forte, **braços longos**, **1,84 m** (53 px na régua do jogo). Referência de acabamento: Blasphemous e jogos 2D bonitos de hoje (nível de detalhe, sem copiar).

**Opções de cabelo:** A, preto com a mecha da frente branca; B, branco por cima e raspado preto dos lados. Recomendação do Claude: A.

**Como foi desenhado:** luz calculada pela distância até a borda de cada peça, vincos no pano, fio de lua só em cima e na frente. Parado, o corpo pesa; em golpe, deve ficar firme.

**Falta se aprovado:** refazer todas as poses em `desenhar_pajau.py`, tirar o cabelo comprido em movimento (`passoCabelo`, `desenhaCabelo`), ajustar o braço desenhado pelo jogo (`desenhaBraco`), a sombra do R e as fotos do README.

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
- **Avanço:** segurar o triângulo (Y / botão direito) e soltar. Feito em 2026-12-19 (`jogo/js/avanco.js`).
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

## A espada sempre guardada (pedido do usuário, 2026-12-18)

Animação de estudo: [pajau-embainhar.gif](conceitos/pajau-embainhar.gif), feita por `ferramentas/conceito_embainhar.py`.

**Ideia do usuário:** como o Vergil, Pajau avança, corta e guarda a espada. Ela é poderosa demais e pode ferir inocentes, então fica sempre na bainha.

**Tempos da animação:** avanço em 0,1 s; lâmina solta, inimigo parado; a espada gira e acha a boca da bainha; entra devagar (0,8 s); para com 6 px para fora (0,4 s); fecha seco. **O corte só acontece no encaixe.** No jogo, o golpe comum usa a versão curta (cerca de 0,25 s, cancelável por esquiva e defesa); a versão inteira fica para fim de luta e finalização.

**Proposta do Claude para a história:** perto de gente, o botão de ataque não saca. Ele só segura o cabo, e a mão treme.

## Ultimate por estágios (feito em 2026-12-18; valores finais em `docs/04-ult.md`)

O estágio sobe com combos e acertos sem sofrer dano. Nome provisório do medidor: **Fome da espada**.

| Estágio | Pontos | O que o R faz |
|---|---|---|
| 1. Quieta | 0 | 2 cortes |
| 2. Inquieta | 8 | 4 cortes |
| 3. Acordada | 18 | 6 cortes |
| 4. Faminta | 30 | finalização própria do monstro |

- **Sobe:** acerto +1; golpe diferente do anterior +1 extra; encaixe no ritmo +2; defesa perfeita ou Corte do Instante +3.
- **Cai:** levar dano derruba um estágio, sem zerar. Longe de luta, desce devagar.
- **Gasta:** soltar o R volta ao estágio 1.
- **Segurar o R** percorre os estágios já conquistados; soltar antes usa menos.
- **Lascas da lua** continuam valendo: são o teto. Sem lasca, o teto é o estágio 1, como hoje. O estágio 4 abre ao vencer o Luzeiro.
- **Como aparece:** na própria espada, não só em número. A bainha treme, depois vaza luz violeta, depois raios; a música acompanha.

Isto substitui a escolha de nível só pelo tempo de carga (`04-ult.md`) **quando for implementado e aprovado**. Pontos de código: `nivelCarga()` em `ult.js`, `somaEstilo()` em `hud.js`, dano em `pajau.js`, `IAI` em `iaido.js`.
