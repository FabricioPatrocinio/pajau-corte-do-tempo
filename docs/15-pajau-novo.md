# Pajau novo, cenário e barra de vida (no jogo desde 2026-12-19)

O modelo 3D e os esboços feitos por código foram **reprovados**. O que vale é a prancha que o usuário escolheu (camisa rasgada, casaco em tiras, feita por IA): `assets/personagens/pajau3/referencia.png`. Nunca redesenhar o personagem do zero por código: recortar e animar a arte dele.

## Como funciona

| Parte | Gerador | Jogo |
|---|---|---|
| Pajau | `ferramentas/gerar_pajau3.py` (recorta a folha e gira cada peça em volta da junta) | `pajau2-dados.js`, `heroi2.js` |
| Espada | desenhada em `fazLamina` (`heroi2.js`) | `LAMINA=88` em `efeitos.js` |
| Cenário dos capítulos 1 e 2 | `ferramentas/gerar_cenario1.py` | `cenario1-dados.js`, `cenario1.js` |
| Barra de vida e dos chefes | nenhum | `hud2.js` |

- **Dobro de pontos:** `DP=2` em `base.js`. A lógica continua em 480x270; tela, personagem, chão e barra têm 960x540 pontos. Quem lê `buf` multiplica a origem por `DP`.
- `heroi2.js` troca `ancora`, `desenhaQuadro`, `desenhaHeroi`, `lamina` e `desenhaSumico`. `escolheQuadro` segue igual, e `quadro2` traduz o quadro antigo para o novo. No golpe, o braço segue o ângulo da lâmina.
- **Espada sem bainha (usuário):** enorme, surge do nada no golpe e se desfaz depois. Os tempos antigos de embainhar agora são a espada sumindo. O alcance dos golpes subiu junto (`GOLPES`).
- **Cenário:** pack Gothicvania Cemetery, CC0, com a paleta fria do jogo. Listas `FUNDO1`, `FRENTE1`, `FUNDO2`, `FRENTE2` dizem onde fica cada peça. A lua vermelha do pack não é usada (vermelho é do capítulo final).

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
