# Pajau novo, cenário e barra de vida (no jogo desde 2026-12-19)

O modelo 3D e os esboços feitos por código foram **reprovados**. O que vale é a prancha que o usuário escolheu (camisa rasgada, casaco em tiras, feita por IA): `assets/personagens/pajau3/referencia.png`. Nunca redesenhar o personagem do zero por código: recortar e animar a arte dele.

## Como funciona

| Parte | Gerador | Jogo |
|---|---|---|
| Pajau | `ferramentas/gerar_pajau3.py` (recorta a folha e gira cada peça em volta da junta) | `pajau2-dados.js`, `heroi2.js` |
| Espada | `ferramentas/gerar_espada.py` (recorta a da prancha, endireita, afina e escurece) | `espada-dados.js`; `fazLamina` em `heroi2.js` só gira a textura |
| Cenário dos capítulos 1 e 2 | `ferramentas/gerar_cenario1.py` | `cenario1-dados.js`, `cenario1.js` |
| Barra de vida e dos chefes | nenhum | `hud2.js` |

- **Dobro de pontos:** `DP=2` em `base.js`. A lógica continua em 480x270; tela, personagem, chão e barra têm 960x540 pontos. Quem lê `buf` multiplica a origem por `DP`.
- `heroi2.js` troca `ancora`, `desenhaQuadro`, `desenhaHeroi`, `lamina` e `desenhaSumico`. `escolheQuadro` segue igual, e `quadro2` traduz o quadro antigo para o novo. No golpe, o braço segue o ângulo da lâmina.
- **Espada sem bainha (usuário):** enorme, surge do nada no golpe e se desfaz depois. Os tempos antigos de embainhar agora são a espada sumindo. O alcance dos golpes subiu junto (`GOLPES`).
- **Cenário:** pack Gothicvania Cemetery, CC0, com a paleta fria do jogo. Listas `FUNDO1`, `FRENTE1`, `FUNDO2`, `FRENTE2` dizem onde fica cada peça. A lua vermelha do pack não é usada (vermelho é do capítulo final).

## Animações da abertura (refeitas em 2026-12-19)

O usuário reprovou o rastejar (era uma pose parada deslizando) e a espada feita por código. Agora:

- `Rasteja` (12 quadros): estica o braço, crava a mão, puxa o corpo. `braco_ik` acha o cotovelo. **O corpo só anda enquanto a mão está cravada, e anda o que a marca `m` de cada quadro diz** (`puxada` em `abertura.js`): a mão nunca escorrega.
- `Escora` (2): apoiado, olhando a espada. `Ergue` (10): mão no chão, falha uma vez, curvado, de pé. `Lava` (6): mergulha, volta, joga a cabeça para trás.
- `dobra(lado, alt)` curva o corpo com os pés no lugar. Usar isso em vez de girar a figura inteira, que tira o pé do chão.
- A lama é crosta de barro sobre roupa escura; a sombra é mole (`sombraMole`).
- **Câmera da abertura (Codex, 2026-12-19):** removido o recorte de 320 px que ampliava o mundo em 1,5× e deixava os pixels irregulares. A abertura mantém o foco narrativo, mas usa a vista base de 480 px.
- **Limite do método:** há poucas poses na prancha. Golpes ainda usam uma base só. O próximo salto vem de mais poses desenhadas dele, no mesmo estilo.

## Animação contínua (2026-12-19)

- São **438 quadros** (eram 92). Cada animação é uma função do tempo em `gerar_pajau3.py`; a quantidade está na lista `N`. A folha é compacta: `r` de cada quadro = [x, y, largura, altura, desvio x, desvio y].
- `quadro2(a, q)` recebe o andamento (0 a 1, ou voltas nos ciclos), não mais o número do quadro. Corrida e passo manco seguem a distância andada (`passo2`), e a troca de pose some em 80 ms (`troca2`).
- `baixo()` é um boneco só para rastejar, apoiar, se lavar e levantar.
- **Movimentos 3D livres (CC0), ainda fora do jogo:** `ferramentas/movimentos.py` tira as juntas e `ferramentas/pajau_movido.py` veste com as peças do Pajau (combo de espada, avanço, levantar, zumbi para monstros). Falta: cabo da espada menor, braço que falha em alguns quadros, casaco com balanço.
- **Próximo salto de qualidade:** desenhar em Full HD. Hoje o Pajau usa metade do detalhe da prancha.

## Membros inteiros e Full HD (2026-12-19)

Pedido do usuário: "pontas dos pés e braços desmembrados" na abertura. Causa: pernas cortadas retas na linha do chão e antebraço como peça solta.

- `Membro` em `gerar_pajau3.py`: braço e perna são **um desenho só, da raiz à ponta**, que dobra por uma linha curva. Não há emenda para abrir. A perna vem da pose andando, o braço com mão aberta vem da pose agachada, ambos da prancha. Nunca voltar a peças giradas com corte reto.
- O braço da cena é o de longe: nasce atrás do peito, o ombro nunca aparece solto. `perna_ik` e `braco_ik` recebem onde o pé e a mão tocam; joelho não entra no chão.
- Poses novas: `Agarra` (bate na beira), `Sai` (mão presa, o corpo sobe), `Tomba` (passa a beira e cai; o jogo anda o corpo com `queda(t)`), `Sobe` (do chão ao apoio). 506 quadros.
- `mistura` funde cores e troca o contorno no meio: sem pontilhado.
- `DP=4` em `base.js` e `DEN=4` no gerador: 1920x1080, Pajau no tamanho real da prancha. Quem desenha em tela própria deve usar `DP`, nunca `2`.
- Pontilhado removido de `luz`, `nevoa`, vinheta e neblina. Céu da tarde é imagem lisa (`CT1.ceu`); fundo da tarde tem 4 pontos por unidade; peças do chão (`CN1`) continuam com 2.
- Lama mais clara e rala, para o desenho dele ler.
- Verificado em Chrome com a placa de vídeo: abertura inteira até se lavar, R estágio 3, capítulos 2 a 5 abrindo, sem erro de JS, 60 quadros por segundo na abertura. Não verificado: som e controle físico. Aguarda retorno.

## Próximos passos, um de cada vez

1. Retorno do usuário jogando: peso dos golpes, alcance e dificuldade com a espada maior.
2. Rua e capela do capítulo 2, com o pack da igreja (opengameart.org, gothicvania-church-pack, CC0).
3. Capítulos 3, 4 e 5 no mesmo nível, e inimigos comuns com o dobro de pontos.
4. Variar as poses de golpe: hoje todos usam a mesma base, só muda o braço.
5. R de corte fino (começo de `docs/04-ult.md`).

## Antes de publicar ou vender

- **Sons sem origem registrada:** os MP3 de `assets/audio/` (veja `assets/audio/README.md`). Achar a licença ou trocar. Isso bloqueia a venda.
- `sword-swing-samsterbirdies.mp3` e `assets/inspiracoes/` (arte de terceiros) não podem ir no pacote.
- A música exige manter os avisos de `assets/audio/licenses/`, e o pacote dela foi feito com ajuda de IA.
- A folha do Pajau veio de IA: conferir se os termos da ferramenta usada permitem vender.
- A Steam tem perguntas sobre uso de IA no conteúdo: conferir a regra vigente ao preencher e responder a verdade.
- Escolher a licença do código. Tirar do texto do jogo e da loja nomes de outros jogos.

## Aguardando escolha do usuário (2026-12-19)

- Opções de cenário dos capítulos 2 a 5, com letras: `docs/conceitos/opcoes-cenario-1.png` e `opcoes-cenario-2.png`. Nada disso está no jogo. Packs, scripts e licenças (todas CC0) em `opcoes-arte/`, só nesta máquina, fora do Git.
- Regra de cor: vida e sangue são roxos nos inimigos e vermelhos no Pajau. Tons em `ROXOS` (`sangue.js`), hoje no A.
- Espada: comprida, fina, reta e escura, com raios leves (`fazLamina`). K solta rajada que cruza a tela; dois golpes matam inimigo comum.
