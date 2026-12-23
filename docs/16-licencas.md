# 16. Licenças e origem dos assets

Levantado em 2026-12-22, para a issue #15. **Isto é um inventário técnico, não um parecer jurídico.** Antes de vender, mostre a um advogado.

"Não confirmado" quer dizer que a prova não foi achada, não que o uso seja proibido.

## O que bloqueia a venda na Steam

1. **Seis efeitos de espada sem origem comprovada.** São usados pelo jogo e ninguém sabe a licença: `blade-swing`, `blade-throw`, `blade-impact`, `blade-split`, `sword-01-audione` e `sword-whizz-velcronator` (todos `.mp3`, em `assets/audio/`). **Ache a página de cada um ou troque os seis.**

É o único bloqueio encontrado em arquivos que vão no jogo. Falta resolver também, antes de publicar:

- **Página da música não conferida.** A licença copiada no repositório permite jogo comercial, mas a página do autor não pôde ser aberta nesta sessão.
- **Aviso MIT do SoundFont.** `THIRD_PARTY_LICENSES.txt` precisa ir junto com o jogo.
- **IA na ficha da Steam.** O pack da música declara ajuda de IA, e os desenhos e a música em código foram feitos com o Claude. A Steam pergunta sobre isso (detalhes abaixo).
- **Licença do código sem definição.** Não impede o dono de vender; deixa sem resposta o que os outros podem fazer com o repositório público.

## Inventário

São 56 arquivos de som e imagem em `assets/` e 6 imagens em `docs/`. "Mod." = permite modificar.

### Áudio (`assets/audio/`)

| Arquivo | Uso | Autor e origem | Licença | Comercial | Mod. | Atribuição | De onde veio a informação |
|---|---|---|---|---|---|---|---|
| `music-sertao.ogg` | jogo, V12 | "Pale Breath (Loop)", Elie Automata, [Dark Fantasy Orchestral Music](https://elie-automata.itch.io/dark-fantasy-orchestral-music) | própria do autor | sim | sim, dentro do projeto | opcional: "Music by Elie Automata" | `licenses/dark-fantasy-orchestral/LICENSE.txt` e README da pasta. Nome da faixa: só o README. **Página não aberta** |
| SoundFont dentro da música | embutido no som | MuseScore General 0.2, S. Christian Collins, Frank Wen, Michael Cowgill e outros | MIT | sim | sim | **obrigatória**: manter os avisos | `THIRD_PARTY_LICENSES.txt` |
| `blade-swing.mp3` | jogo, V12 | **não confirmado** | **não confirmado** | ? | ? | ? | metadados só dizem `Lavf62.3.100` (passou pelo ffmpeg) |
| `blade-throw.mp3` | jogo, V12 | **não confirmado** | **não confirmado** | ? | ? | ? | idem |
| `blade-impact.mp3` | jogo, V12 | **não confirmado** | **não confirmado** | ? | ? | ? | idem |
| `blade-split.mp3` | jogo, V12 | **não confirmado** | **não confirmado** | ? | ? | ? | idem |
| `sword-01-audione.mp3` | jogo, V12 | talvez "audione", só pelo nome | **não confirmado** | ? | ? | ? | metadados só dizem LAME 3.98; busca na web sem resultado |
| `sword-whizz-velcronator.mp3` | jogo, V12 | talvez "velcronator", só pelo nome | **não confirmado** | ? | ? | ? | metadados só dizem LAME 3.100; busca na web sem resultado |

**O histórico dos seis efeitos:**

- O commit `d74c407` registrou que eles foram achados sem licença e "não estão aprovados para redistribuição".
- O commit `2f32301`, do mesmo dia, passou a usá-los porque o dono os indicou como gratuitos. A origem continuou em branco.
- "Gratuito para baixar" não diz se pode vender. Falta, para cada um: página de origem, autor, licença e, se possível, a data do download. O histórico do navegador ou a pasta de downloads do dono é o melhor lugar para procurar.
- **Substitutos prontos, aguardando o dono ouvir (2026-12-22):** `assets/audio/gerados/*.mp3`, sintetizados por `ferramentas/gerar_sons.py`, sem gravação de terceiros. O jogo ainda usa os antigos; a troca é em `som.banco` (`jogo/js/som.js`).
- **Candidato a substituto**, já anotado em `d74c407`: Sword Slash – Free Pixel FX, de Skulitom, descrito lá como CC0. Confira a página antes.

**A licença da música proíbe** revender ou redistribuir os arquivos de música sozinhos ou em outro pack, e registrá-los em Content ID. Por isso ela não pode ficar sob a licença do código. Pergunte ao autor se o `.ogg` solto num repositório público é aceitável: o texto não trata disso.

Vento, passos, trovão, chefes, tema dela e o restante da trilha são sintetizados em `jogo/js/`; não há arquivo de som.

### Sprites do jogo (`assets/gerados/`)

| Arquivo | Uso | Origem | Licença | Comercial e mod. | De onde veio a informação |
|---|---|---|---|---|---|
| `pajau.png`, `pajau-sem.png` | jogo | desenhados por código em `ferramentas/desenhar_pajau.py` | do projeto, ainda não definida | sim, pelo dono | o próprio script e o git log |
| `cavaleiro.png` | jogo | desenhado por código em `ferramentas/desenhar_cavaleiro.py` | do projeto, ainda não definida | sim, pelo dono | o próprio script e o git log |
| `cangaceiro.png` | jogo | idem | do projeto, ainda não definida | sim, pelo dono | idem |
| `lobo.png` | jogo | `ferramentas/gerar_sprites.py`, a partir do Shadow Monster | base CC0; a transformação é do projeto | sim, se a CC0 da base se confirmar | o script e o `SOURCE.md` do pack |

### Packs de terceiros

| Arquivos | Uso | Autor e origem | Licença | Comercial | Mod. | Atribuição | De onde veio a informação |
|---|---|---|---|---|---|---|---|
| `assets/inimigos/shadow-monster/Monster/`: 32 PNG (`Run`, `Attack`, `Barking`) e 3 GIF | V11, V12 e base do `lobo.png` | Game2rise, [OpenGameArt](https://opengameart.org/content/shadow-monster) | CC0 | sim | sim | não | só `SOURCE.md`, escrito por este projeto. O pack não trouxe arquivo de licença. **Página não aberta** |
| `assets/personagens/martial-hero/`: 9 PNG e 1 GIF | V11 e V12; **não** vai no jogo atual | LuizMelo, [itch.io](https://luizmelo.itch.io/martial-hero), pela cópia de [gengen1988](https://github.com/gengen1988/unity-martial-hero) | CC0 | sim | sim | não | `LICENSE.txt` da pasta e `SOURCE.md`. **Páginas não abertas**; o texto da licença veio da cópia, não do autor |

### Imagens de documentação

| Arquivos | Uso | Origem | De onde veio a informação |
|---|---|---|---|
| `docs/imagens/titulo.png`, `capela.png`, `combate.png` | README | fotos do próprio jogo | commit `b9b0450` |
| `docs/conceitos/pajau-conceitos-1.png`, `-2.png` | estudo | geradas por `ferramentas/conceito_pajau.py` | o script e os commits `637df1f` e `3fad348` |
| `docs/conceitos/pajau-embainhar.gif` | estudo | gerado por `ferramentas/conceito_embainhar.py` | o script e o commit `b836018` |

### Fontes de letra e código de terceiros

- **Jogo:** nenhuma fonte externa. As letras são desenhadas em `GLIFOS` (`jogo/js/base.js`). O `index.html` não carrega biblioteca nem endereço de fora.
- **Protótipos:** `system-ui`, a fonte do aparelho de quem abre; nada é distribuído.
- **Ferramentas:** usam Pillow e Chrome, que não vão no jogo.

### Fora do Git

`assets/inspiracoes/` e `assets/audio/sword-swing-samsterbirdies.mp3` estão fora de propósito (`CLAUDE.md`) e não aparecem no histórico deste clone. **Não coloque nenhum dos dois no pacote da Steam** ao montar pela pasta local.

## IA e a ficha da Steam

- O [questionário da Steam](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) pede que se descreva o uso de IA e separa o que foi gerado antes (arte, código, som) do que é gerado durante o jogo. Quem publica também promete que o conteúdo não viola direitos.
- Em janeiro de 2026, segundo a [PC Gamer](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/), o foco passou a ser o que o jogador consome; ferramentas de produtividade ficaram fora. Leia o formulário na hora de preencher.
- Neste projeto entram na conta: a música do Elie Automata (o README registra ajuda de IA), os sprites desenhados por código escrito com o Claude, a trilha em código e os textos. O jogo não gera nada com IA enquanto roda.
- **Para o advogado:** quanto do material feito com IA é protegido por direito autoral varia por país.

## Semelhança com outras obras

Os documentos citam inspirações (Shadow of the Colossus, Blasphemous, Vergil e Dante, Zangetsu, Yamato). Não há arquivo dessas obras no inventário, e `docs/01-visao.md` proíbe copiar personagem, nome ou música. Este levantamento **não** comparou visual nem melodia. Não use esses nomes na página da loja.

## Licença do código: opções para o dono

Hoje não há arquivo `LICENSE`. Sem ele, o padrão é todos os direitos reservados: dá para ver no GitHub, mas ninguém tem permissão clara para reutilizar. **Nada foi escolhido aqui.**

| Opção | O que os outros podem fazer | Efeito na venda |
|---|---|---|
| Sem licença (todos os direitos reservados) | ver, não reutilizar | mais controle; não é open source |
| MIT | tudo, até vender um jogo igual, mantendo o aviso | permite; não segura cópias |
| Apache 2.0 | como a MIT, com cláusula de patentes e marca | permite; não segura cópias |
| GPL 3.0 | usar e vender, abrindo o código do que distribuir | o dono pode vender; contribuição de terceiros complica outra licença depois |
| Código aberto, arte e história reservadas | reutilizar o código, não o Pajau, os sprites e os textos | combinação comum em jogos comerciais abertos |

Seja qual for a escolha:

- Diga por escrito o que ela cobre. Música e packs mantêm a licença deles.
- Com contribuições de fora, combine antes os direitos sobre elas.
- O nome "Pajau: Corte do Tempo" é assunto de marca, separado da licença. Não foi pesquisado.

## Lista antes de vender

- [ ] Origem e licença dos seis MP3, ou troca.
- [ ] Abrir e salvar em PDF, com data, as páginas da música, do Shadow Monster e do Martial Hero.
- [ ] Levar `CREDITOS.md` e os dois arquivos de `assets/audio/licenses/dark-fantasy-orchestral/` no pacote.
- [ ] Tela de créditos no jogo.
- [ ] Preencher a parte de IA da Steam.
- [ ] Dono escolhe a licença do código.
- [ ] Revisão por advogado.
