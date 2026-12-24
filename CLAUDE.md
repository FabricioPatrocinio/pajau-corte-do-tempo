# Contexto de trabalho para o Claude

Leia `docs/00-contexto-compartilhado.md` primeiro e depois o documento do sistema que pretende alterar. Este arquivo resume o estado mais recente; os documentos em `docs/` são a referência detalhada.

## Agora (usuário, 2026-12-19)

**Meta de publicação:** seguir `docs/16-plano-lancamento.md`, etapa 1, só o capítulo 1. Antes disso, cumprir a prioridade atual abaixo. A régua visual é `referencia.png`.

**Arte do Pajau agora (2026-12-24):** IA de imagem local e 3D testados e reprovados (`docs/17`). O caminho é uma folha de poses por ação no ChatGPT/Gemini, feita pelo usuário aos poucos: fila em `ferramentas/esbocos/animacao/pajau/fila.md`, recorte com `ferramentas/animacao/corta_folha.py`. As poses vêm **sem espada** (o jogo desenha a lâmina). O Pajau é hobby; a prioridade do usuário são os outros projetos dele. Eu faço commit e push.

**Prioridade anterior (usuário, 2026-12-19):** resolver animação com poses e frames completos gerados por IA, não deformar uma imagem. Leia `docs/18-animacao-por-frames.md`. O usuário tem ChatGPT Free para gerar imagens/GIFs (com limite) e Claude pago para código e contexto; não contratar outra ferramenta. Esta sessão Codex não tem geração de imagem integrada. Fazer primeiro uma ação do Pajau, trazer o GIF para `monta_folha.py`, revisar detalhes numa prancha e só depois integrar.

Pesquisa e protótipo de animação feitos pelo Codex em 2026-12-19: OpenBone foi testado fora do jogo; `.obone`, comparação e exports ficam em `ferramentas/esbocos/pajau-rig-openbone/`. Nada foi integrado. Leia `docs/17-fluxo-animacao-com-ia.md` antes de continuar o teste ou configurar MCP para Claude.

**Um capítulo por vez, e a abertura primeiro.** Não adiantar arte nem opções de capítulos futuros. Pedidos e esboço em "Abertura nova", no fim de `docs/13-historia.md`; **abertura e cenário do capítulo 1 já estão no jogo (2026-12-19), aguardando retorno.** Não passar para outro capítulo antes disso. 

**O mundo do jogo é igual ao mundo de hoje** (usuário, 2026-12-19). Lugar, árvore, casa, roupa, túmulo e objeto têm de existir na vida real. Os tokens vão para detalhe realista, não para invenção. De fantástico, só o que já faz parte da história: os demônios e o poder do Pajau. Antes de mostrar uma cena, perguntar: "isso existe num lugar de verdade?" Se não, trocar.

**A história se passa no Piauí, em alguma cidade** (usuário, 2026-12-19): campo limpo e aberto, carnaúba, cajueiro, morro baixo de topo reto, cerca, poste. Não precisa ser ao pé da letra. Nunca caricatura nem nome regional inventado: isso ofende quem é de lá.

## Como trabalhar (combinado com o usuário em 2026-12-19, para gastar menos tokens)

1. **Esboço antes de construir.** Chefe, cenário ou personagem novo: primeiro uma imagem parada na cena real (`ferramentas/esbocos/`). Só animar e programar a luta depois do "pode".
2. **Olhar para trás antes de entregar.** Conferir a foto contra o pedido e contra as regras deste arquivo. Se parecer preguiçoso, genérico ou desconexo, refazer antes de mostrar.
3. **Reaproveitar** peças do jogo antes de criar outras. Nada desconexo só porque é bonito.
4. O usuário escreve mensagens simples, sem comando pronto. Entender a intenção, perguntar só o que muda o resultado.
5. Uma conversa nova por capítulo ou tema: o contexto fica aqui e em `docs/`.

## Estado agora

- **A versão jogável atual é `jogo/index.html`.** Leia `docs/12-jogo-base.md`: mapa dos arquivos, decisões, como testar e próximos passos. Evolua essa base.
- Controle (Xbox e PlayStation) em `jogo/js/controle.js`; mapa em `docs/12-jogo-base.md`.
- Controles: J = combo, K = saques (iaidô), segurar K e soltar = avanço, L ou Shift = teleporte, Q = defesa, S = descer, R = ult; mouse opcional. Detalhes em `docs/12-jogo-base.md`.
- **100% teclado e 100% controle** (pedido do usuário): toda ação e todo menu precisam funcionar nos dois, sem mouse. Menus em `jogo/js/menu.js`; Start ou Esc pausa. No online futuro não haverá pausa (`jogo.online`).
- **Capítulo 2 pronto** (`cap2.js`, `penitentes.js`, `progresso.js`): estrada, capela e vigília. Leia "Capítulo 2 e mundo único" em `docs/12-jogo-base.md` antes de mexer em limites ou salvamento.
- **Chefe do capítulo 2 pronto** (`cabriola.js`): Cabriola, chupa-cabra misturado com a Cabra Cabriola. Vem depois da terceira onda. Leia "Chefe do capítulo 2" em `docs/12-jogo-base.md`. Corpo novo no jogo desde 2026-12-19 (`corpo2.js`, peças em `ossada.js`). Chefe novo se registra em `CHEFOES`.
- **Capítulo 3 pronto** (`brejo.js`, `cap3.js`, `arqueiro.js`): brejo, cachoeira, Serafim e cidade. Leia "Capítulo 3" em `docs/12-jogo-base.md`. Aguarda retorno do usuário.
- **Capítulo 4 pronto** (`estrada.js`, `cap4.js`, `fardo.js`): atalho, cães e Rafael com fome, estrada parada, ponte e o Fardo, gigante escalável. Leia "Capítulo 4" em `docs/12-jogo-base.md`. Corpo novo do Fardo no jogo desde 2026-12-19 (`corpo4.js`).
- **Som inspirado em Shadow of the Colossus** (usuário, 2026-12-18): caminho quase em silêncio, orquestra só no chefe, música que vira quando o jogador abre a guarda, morte triste. Regras e código em "Trilha dos gigantes" (`colosso.js`). Só o clima, nunca citar melodia.
- **Escala real:** 1 m = 29 px (`METRO` em `jogo/js/construcoes.js`). Toda construção, árvore ou objeto novo segue essa régua.
- Um commit por implementação, documentado, para poder regredir.
- História e roteiro em `docs/13-historia.md`: a base é do usuário, as falas são proposta.
- **Caderno de ideias da história em `docs/13-historia.md`:** o usuário conta aos poucos. Anote lá na hora, com data, e separe o que é dele do que é proposta.
- **Decisões de história:** o início lento é intencional, não acelerar. A amada é "a Menina Esquecida": ninguém lembra o nome dela, nunca dê um nome. O pano tem sangue, provavelmente dela: nunca confirmar. O pano era branco (revelado no capítulo 3). As pessoas sabem pouco e só dão pistas soltas (`docs/13-historia.md`).
- **Visual novo do Pajau já está no jogo** (`docs/14-conceito-pajau.md`): magro e acabado, terno preto rasgado e sujo de terra, sem capa, pano dela na bainha. Aguarda retorno do usuário.
- **Direção (usuário, 2026-12-18):** menos referência regional, mais cinematográfico. Cada fase tem um céu próprio (`ceus.js`); vermelho-sangue é do capítulo final.
- **Feito em 2026-12-18, aguarda retorno:** estágios do R, espadas negras e finalizações (`fome.js`, `docs/04-ult.md`); guardar a espada, aura e revide contra ataque de longe (`guardar.js`, `cratera.js`, `revide.js`, `docs/12`).
- **Abertura ao pôr do sol** (cena do usuário, `abertura.js` + `poente.js`): lenta, melódica, o jogador arrasta o Pajau. Não encurtar. Pular pede dois toques. O céu dourado é só dela; vermelho-sangue continua reservado.
- **Chefes são pesados, lentos e cinematográficos** (pedido do usuário): use `jogo/js/peso.js` em todo chefe novo. O usuário gostou muito da vibração; manter e caprichar.
- **História pé no chão:** demônios iniciaram o fim do mundo e pouco se sabe. Capítulos se ligam por névoa (`bruma.js`), nunca por portal.
- **Morte de chefe é execução** (`juizo.js`): espadas negras o prendem no ar, Pajau vai embora e elas terminam. **Interrogatório só no Luzeiro** (usuário, 2026-12-19, achou repetitivo); cada outro chefe termina do seu jeito. Chefe novo precisa de `INTERROGA` e `SUPLICA`, que podem ser `[]`.
- **Sem estereótipo nordestino** (usuário, 2026-12-19): o Nordeste fica no cenário, nunca em nome ou jeito de falar. A cidade grande fica a 120 km; antes dela, casas afastadas.
- **Não repetir a moça** nas falas. Como o Pajau morreu é segredo, está em `docs/13-historia.md`.
- **Pajau é sério e calado** (usuário, 2026-12-19): não ri, pensa antes de agir, frase curta ou silêncio. Nada de pergunta óbvia. Provocação curta em luta ("lento", "não tinha chance") pode, o usuário gosta.
- **O submundo é do capítulo final** (usuário, 2026-12-19): cena guardada em `docs/13-historia.md`. Não usar nem insinuar antes.
- **Símbolos proibidos (usuário):** nada de pentagrama, estrela de Davi ou símbolo religioso/esotérico no poder do Pajau; ele não acredita nos falsos mestres.
- **Pajau ficou três semanas enterrado** (usuário, 2026-12-18): magro, desnutrido e tomado de ódio; quem o conheceu diz que era um bom rapaz. A fumaça tapou o sol no dia seguinte ao enterro (DIA 1 dos relatos). Não existe mais o mistério dos "três dias".
- **O sol quase nunca aparece** (usuário, 2026-12-18): céu coberto de fumaça e cinza. Só há duas frestas, a abertura e o pé da serra do capítulo 3. Nada de "a noite venceu", "amanheceu" ou contar noites. Quantidade por céu em `FUMACA` (`fumaca.js`); céu novo precisa de um valor lá.
- **Falas (usuário, 2026-12-18):** poucas, pé no chão, português simples, sem linguajar inventado; a pessoa precisa acompanhar. Monstros e anjos caídos não falam da mulher. Cada fase tem um chefe diferente. Leia "Como escrever as falas" e "A linha da história" em `docs/13-historia.md` antes de escrever qualquer legenda.
- **Corte final (usuário, 2026-12-18, `bainha.js`):** K ou triângulo com monstro ferido. Corte com eles vivos, espada entrando devagar, e o clique da bainha os parte. Guardar a espada nunca é gesto solto. Aguarda retorno.
- **"Descansa. Tu também."** é a frase principal do Pajau: matar a besta é livrá-la do tormento. É o único "tu" do jogo.
- **Nunca há paz** (usuário): ele busca a noiva; monstros em todo lugar, cidades tomadas há dias, quem sobrou se esconde no mato. Gente em cena é exceção, e lugar calmo é interrompido sem aviso.
- **Eles eram noivos; o fim veio antes do casamento** (usuário). Ninguém confia no Pajau de cara. Conversa nunca durante a luta (`conversaEspera`, em `historia.js`).
- **Música avisa a situação:** lugar desconhecido, monstro perto e todos mortos têm sons diferentes (`musica.js`).
- **Avanço pronto (2026-12-19, `avanco.js`):** segurar K ou triângulo e soltar atravessa todos. Aguarda retorno. Perto de gente ele não saca: feito no capítulo 3 (`hist.paz`).
- Nunca ponha comentário `//` no meio de uma linha longa de JS; rode `node --check` em `jogo/js/*.js` após editar.
- **Capítulo 5 pronto** (`cidade.js`, `maquina.js`, `cap5.js`, `capataz.js`, 2026-12-19): avenida, prédios que se sobem com vista da cidade (pedido do usuário), primeira máquina e o Capataz, guindaste com pernas. Leia "Capítulo 5" em `docs/12-jogo-base.md`. Aguarda retorno.
- V10, V11 e V12 em `prototipos/` são referências; não apague nem altere sem pedido explícito.
- Sprites em `assets/gerados/` saem de `python3 ferramentas/gerar_sprites.py`; não edite à mão.
- Antes de entregar, rode `ferramentas/foto.mjs`, olhe as fotos e confirme que não há erros de JS.
- Cada etapa termina com contexto atualizado, commit e push, para não ficar meio trabalho quando os tokens acabarem.
- `assets/inspiracoes/` (arte de terceiros) e `assets/audio/sword-swing-samsterbirdies.mp3` estão fora do Git de propósito; só versionar se o usuário pedir.
- A V10 válida é a local (decisão do usuário em 2026-12-18). A variante do commit `b09a0c6`, com lagos de pântano e golpe com a bainha, ficou só no histórico do Git.
- **Issues do GitHub são pedidos do usuário:** confira as abertas no começo da conversa e a situação em `docs/05-ideias-abertas.md`. #9 e #10 feitas (ele fecha), #11 (mapas maiores) a fazer, #12 (cavaleiro das trevas) espera decisão dele.
- **Pajau, cenário e barra novos no jogo (2026-12-19):** arte da folha do usuário e pack CC0, dobro de pontos, espada enorme sem bainha que surge no golpe. Como funciona e próximos passos em `docs/15-pajau-novo.md`. Nunca redesenhar personagem por código: foi reprovado três vezes. Nada pago.
- **Espada e animações da abertura refeitas (2026-12-19):** rastejar com a mão cravada, levantar, lavar, e a espada da prancha. Regras em `docs/15-pajau-novo.md`. Aguarda retorno.
- **Pajau com centenas de quadros (2026-12-19):** motor contínuo, movimentos 3D livres prontos para usar depois; leia "Animação contínua" em `docs/15-pajau-novo.md`. Aguarda retorno. Meta combinada: só o capítulo 1, curto e muito bem feito. Antes de criar do zero, buscar ferramenta ou pack livre.
- **Full HD e membros inteiros (2026-12-19):** braços e pernas do Pajau são um desenho só que dobra (`Membro`), abertura refeita, céu liso, `DP=4`. Leia "Membros inteiros e Full HD" em `docs/15-pajau-novo.md`. Aguarda retorno.
- **Close do rosto no R (2026-12-19):** ideia do Codex levada ao jogo por Claude (`rosto.js`, `docs/conceitos/corte-raio.md`), só nos estágios 3 e 4. Aguarda retorno.
- **Não emendar ideias sem perguntar** (usuário, 2026-12-19): continuar o que está aberto, e perguntar antes de abrir frente nova.
- **R novo (esboço aguardando "pode"):** corte fino e sutil, sem explosão, como o corte da lua; começo de `docs/04-ult.md`. Só depois do Pajau.
- **Meta:** publicar grátis e vender por valor simbólico na Steam; ele fará vídeos e lives. Pendências de licença no fim de `docs/15-pajau-novo.md`.
- **README é a vitrine** (#10): fotos e animação do jogo atual em `docs/imagens/`, sem segredos da história.

## Ultimate V12: decisão e implementação

- **Em `jogo/`, cada estágio do R é um golpe** (refeito em 2026-12-19, `atos.js` e `chama.js`, tabela no começo de `docs/04-ult.md`): Travessia, Chão Negro, Mil Cortes, Fome. Raio e chama negros; corrente só saindo do chão. Dano só no clique da bainha. Simetria, nunca símbolo. Aguarda retorno.
- **Em `jogo/`, o R tem 4 estágios** que sobem lutando sem apanhar; as lascas da lua são o teto. Os níveis abaixo são os da V12.
- Segurar **R** concentra; soltar executa. A mira acompanha o cursor e é travada ao soltar.
- Carga abaixo de 0,68 s: nível 1, duas passagens. De 0,68 s até antes de 1,30 s: nível 2, quatro passagens. A partir de 1,30 s: nível 3, seis passagens.
- Pajau alterna passagens pela linha da mira, avançando e voltando. Se houver inimigo alinhado dentro do alcance, atravessa esse alvo; caso contrário, percorre uma distância fixa.
- Cada passagem tem duração aproximada de 0,42 s e pausa de impacto de 0,15 s. A execução escurece a tela e desenha rastros finos.
- O cenário, inimigos e céu congelam durante a carga e a execução. Ao concluir, Pajau retorna exatamente às coordenadas de início.
- HUD indica nível e contagem. Recarga atual: 3,2 s.
- Detalhes técnicos e pontos de refinamento: `docs/04-ult.md`. Controles e combate: `docs/03-combate.md`.

## Próxima sessão de trabalho

1. Pedir ao usuário para jogar `jogo/index.html` e colher feedback de ritmo, peso, dificuldade e ult.
2. Ajustar pelas tabelas `GOLPES` e `TIPOS`, sem mudar controles ou níveis da ult sem registrar a decisão.
   Novidades que aguardam retorno (2026-12-18): abertura ao pôr do sol, R de um corte só, menus e pausa, mata em chamas (`mata.js`).
3. O primeiro boss (Luzeiro, `jogo/js/chefe.js`) está pronto; falta retorno sobre dificuldade. O capítulo 2 também aguarda retorno, principalmente a vigília. O capítulo 3 e o Serafim também aguardam retorno. Cabriola, Fardo e R novos aguardam retorno. O capítulo 5 e o Capataz também aguardam retorno. Capítulo 6: conversar com o usuário antes, e começar por esboço.
4. Seguir a lista de próximos passos de `docs/12-jogo-base.md`, uma fatia por vez.

## Direção do projeto e colaboração

- O usuário está alternando entre Codex e Claude e quer que ambos compartilhem este repositório como fonte de contexto, reduzindo repetição e custo.
- Prefira alterações pequenas, reversíveis e fáceis de testar; preserve arquivos e assets do usuário que já existam no workspace.
- Após concluir uma fatia, faça commit e push para `origin/main`, conforme pedido do usuário, e anote o hash/estado no contexto quando isso ajudar a próxima sessão.
- Não afirme que a jogabilidade foi validada sem executar e observar o jogo. O que já foi verificado está em `docs/12-jogo-base.md`.
- O usuário valoriza arte e detalhes, mas quer implementar uma coisa de cada vez para poder jogar e dar feedback.

## Ideias a considerar depois do teste

- Efeito visual de concentração escalonado por nível (marcas/brasas orbitando e som de carga progressivo), sem cobrir personagens.
- Diferenciar cada passagem com rastro que some rápido; manter a lâmina estreita, metálica e legível, sem clarão largo.
- Considerar hit-stop mais forte no corte fatal e mais leve nos demais, se a sequência ficar longa nos níveis 2 e 3.
- Revisar colisões e limites do mapa para a trajetória nunca atravessar paredes ou encerrar fora da área jogável.
- Manter a música provisória substituível pela guitarra original do usuário quando estiver pronta.

