# 12. Base do jogo (`jogo/`)

Versão jogável atual. Nasceu da V12, com a atmosfera da V10. V10, V11 e V12 continuam intactas em `prototipos/`.

**Abrir:** duplo clique em `jogo/index.html` (sem servidor, sem build, sem dependências).

## Controles

**Tabela completa:** README ou tela Controles do jogo (`tabelaControles()` em `menu.js`). Resumo do teclado: A/D correr · C + A/D andar · Espaço pular · J combo · K saques · L teleporte · Q defender · R segurar e soltar · Esc ou P pausa · F tela cheia · M música · H ajuda.

Decisão do usuário (2026-12-18): o jogo inteiro funciona **só no teclado** e **só no controle**, sem misturar. Mouse é opcional. `traduz()`, em `opcoes.js`, faz J, K e L valerem como clique, clique direito e Shift, e aplica o remapeamento; `rato.usa` diz se a mira é do mouse ou automática (`miraPad`).

**Menus (`menu.js`):** título, pausa, controles e fim de capítulo, todos em `TELAS`. Toda tecla entra por `aperta()` em `base.js`: com menu aberto, nada chega ao jogo. No controle, depois de abrir ou fechar um menu os botões só voltam a valer quando soltos. Perder o foco, sair da tela cheia ou desconectar o controle pausa sozinho. O antigo T e o Select de 1 s saíram: recomeçar fica na pausa.

**Opções (`opcoes.js`, issues #20 e #19):** no título e na pausa. Tudo em `opc`, salvo em `localStorage` (`pajau-opcoes`), separado do progresso. **No padrão, a imagem é idêntica à de antes.** Para código novo:
- **Som:** ligue o nó com `canal('musica'|'efeitos'|'ambiente',destino)`, nunca direto em `som.mestre`. `tom` e `chiado` são efeitos; som de lugar vai dentro de `emAmbiente(()=>...)`.
- **Vibração e tremor:** continue usando `vibra()` e `fx.treme`; a intensidade é aplicada na saída.
- **Clarões suaves:** `seguraClarao()` limita a claridade da vista inteira no fim do desenho; clarão novo já fica coberto.
- **Partículas:** `solta()` descarta sozinha quando a opção está ligada. Não use partícula como único aviso de ataque.
- **Teclas:** o jogo lê sempre os códigos padrão (`teclas.KeyQ`, `Mouse0`...). Texto com tecla passa por `comTeclas('Q   DEFENDER')`; as `DICAS` já passam. Nos menus as teclas são fixas.
- **HUD grande:** cerque o desenho com `amplia(x,y)` e `normal()`. Aviso preso ao mundo usa `opc.interface?2:1` como tamanho.

**Online futuro:** não haverá pausa. `jogo.online=true` já deixa o menu abrir sem parar o mundo (`pausado()`).

O navegador só libera o som depois de um clique ou tecla; jogando só no controle, o aviso aparece no topo.

## Mata em chamas (`mata.js`)

Pedido do usuário: chamas intensas e coisas que caem **sobre ele ou sobre os inimigos**. Cada tronco avisa por 1,15 s (estalo, chuva de brasa, anel no chão), cai e fere todo mundo embaixo: 1 de vida nele, 3 nas bestas. Mais da metade mira uma besta, se houver alguma perto. Três respostas: sair, atrair a besta para baixo ou **cortar o tronco no ar** (dá estilo e fome). O fogo que fica no chão dura 3,4 s. Em x 6010 uma árvore inteira tomba sobre a estrada uma vez: recuar, pular ou teleportar. `chama(x,y,l,h)` desenha fogo em qualquer fase.

## Onde mexer (leia só o arquivo do assunto)

| Arquivo em `jogo/js/` | Responsabilidade | Ajustes mais comuns |
|---|---|---|
| `base.js` | tela, entrada, relevo `chao(x)`, fonte em pixel | resolução, buffer de comandos |
| `ambiente.js` | céu, lua, nuvens, camadas, mundo, luzes, capim | paleta `COR`, posições em `fazMundo()` |
| `pecas.js` | peças reutilizáveis: cruzes, lápides, mausoléu, portão, velas | `cemiterio()` com outra `sem` gera outro cemitério |
| `construcoes.js` | casa, igreja, carroça e cruzeiro em escala real | régua `METRO` |
| `clima.js` | chuva, neblina, raios no céu, fenda do túmulo | tabela `CLIMA` |
| `efeitos.js` | partículas, arco de corte, lâmina, tremor, hit-stop | cores em `TOM`, `impacto()` |
| `inimigos.js` | lobo e cangaceiro sombra | tabela `TIPOS`, posições em `ORIGEM` |
| `pajau.js` | movimento, combo, teleporte, lâmina, cabelo | tabelas `GOLPES`, `AEREO` e `TELE` |
| `corpo.js` | quadros do Pajau fora do ataque: parado, conversa, pulo, pouso, defesa, dor, morte, joelho | `CORPO_T` (duração de cada gesto), `CORPO_CENAS` |
| `ult.js` | ultimate | `nivelCarga()`, fases em `passoUlt()` |
| `issen.js` | R: lua, passadas espelhadas, asas de espadas negras, dano no clique, forma oni. Simetria, nunca símbolo | `ISSEN`, `ASAS`, `LUNA` |
| `musica.js` | Música por situação: lugar desconhecido (`tensao`), monstro em cima (`luta`), todos mortos (`venceu`, `alivio`) | `PERTO`, `LUGAR_CALMO` |
| `duelo.js` | defesa, contra-corte, Corte do Instante | janelas de tempo em `DUELO` |
| `iaido.js` | botão direito: combo de saques, ondas, bainha | `IAI` (tempos) e `SAQUES` (cortes) |
| `violeta.js` | selo que a onda abre ao acertar | dano, raio e duração em `VIOLETA` |
| `terreno.js` | árvores, pedras, igreja, plataformas, frutos, relatos | `ARVORES`, `PEDRAS`, `FRUTOS` |
| `cenario.js` | cenário com volume, vento, água e névoa entre planos, por trecho | `cenario.on`, `TINTA`, `vento()` |
| `cenario-casa.js` | casa de taipa e as peças comuns (`oficina`): chão, madeira, telhado, árvore, cerca | `etapasDe()`, `on` e `fresta` em `TRECHOS` |
| `cenario-cap1.js` | o resto do capítulo 1: cova, carnaubal, igreja, estrada, lajedo e névoa | um `TRECHOS.push` por lugar; `VULTOS` |
| `controle.js` | controle Xbox e PlayStation, mira automática, vibração | `BOTOES` |
| `chefe.js` | Luzeiro: queda, luta, morte, cratera | `QUEDA` (tempos da cena), `GL` (golpes), `POSE` |
| `penitentes.js` | bestas do capítulo 2: penitente e carpideira, e os lamentos | `TIPOS.penitente`, `TIPOS.carpideira`, `aparaPorta()` |
| `cap2.js` | capítulo 2: mapa, capela, vigília, cenas finais | `ONDAS`, `C2`, `MARCOS`, `bateNaPorta()` |
| `brejo.js` | cenário do capítulo 3: brejo, buritis, cachoeira, reflexo, som de água | `C3` (posições), `AGUAS`, `DEGRAUS` |
| `cap3.js` | capítulo 3: povo, banho, pano branco, estrada, cidade | `POVO`, `passoCenas3()`, `MARCOS3` |
| `cabriola.js` | Cabriola, chefe do capítulo 2: cena da voz, luta, vultos, música | `CB` (língua, vozes, abertura), `EC` (tempos da cena), `CHAMA` |
| `estrada.js` | cenário do capítulo 4: torre, pinguela, ponto de ônibus, carros, ponte, céu de enxofre | `C4` (posições), `FILA` (carros), `carro()` |
| `cap4.js` | capítulo 4: comida, cães, Bento, feixe de luz, fim | `ACHADOS`, `BICHOS`, `BOCAS`, `divide()`, `MARCOS4` |
| `cavaleiro.js` | Sineiro, chefe do capítulo 4: entrada, duelo, fases, quadros por estado | `SI` (tempos e distâncias), `FERE_S` (janela e alcance de cada golpe), `DC` (entrada), `GL` |
| `cavaleiro-dados.js` | **gerado**, não editar | `ferramentas/desenhar_cavaleiro.py` |
| `fardo.js` | **Guardado, fora do capítulo.** Fardo, o gigante: entrada, luta, subida pelo braço, música | `FD` (tempos e alcance), `DF` (entrada), `GL.soco/varre/carro` |
| `arqueiro.js` | Serafim, o arqueiro vendado: descida, flechas, luta | `SF` (ritmo, abertura, fuga), `DS` (tempos da cena) |
| `colosso.js` | trilha dos gigantes: caçada, virada, lamento, vazio | `COLOSSO` (tempos), `VIRADA`, `LAMENTO` |
| `progresso.js` | salvamento, nota do capítulo, menu do título | `resultado()`, `CHAVE` |
| `menu.js` | título, pausa, controles, fim de capítulo | `TELAS`, `ONDE` |
| `abertura.js` | nascimento de Pajau: fases, câmera, lama, mãos, corvos, aroma | `ABRE`, `ORDEM` |
| `poente.js` | pôr do sol, contraluz, sombras compridas e **poças com reflexo** (servem em qualquer fase) | `SOL`, `POCAS`, `poente.k` |
| `mata.js` | mata em chamas (cap. 2, x 5560 a 6820): troncos que caem, árvore que tomba | `MATA`, `ARDE`, `RASTEIRO` |
| `corrente.js` | Corrente do Instante: matar em cadeia | `CORR` (tempos e janela) |
| `cratera.js` | borda em fogo da arena do Luzeiro e aura rosa | `fazCratera()`, `aura(seg, força)` |
| `ceus.js` | um céu por fase | tabela `CEUS`; `ceu.forcado='sangue'` para testar |
| `amuletos.js` | espantalhos, roçados, amuletos | `ESPANTALHOS`, `ROCADOS`, `AMULETO` |
| `historia.js` | cenas, falas, dicas, legendas | `GATILHOS`, `DICAS` |
| `som.js` | arquivos e síntese | objeto `sfx` |
| `tempestade.js` | som do trovão com eco e da chuva | tabelas `TROVAO` e `CHUVA` |
| `musica.js` | trilha que reage à cena, tema dela | `TEMA`, `ACORDES`, `cenaMusical()` |
| `opcoes.js` | opções salvas, volumes, conforto, remapeamento | `TELA_OP`, `ACOES`, `SUAVE` |
| `hud.js` | barras, estilo, lugares, título | `LUGARES`, `PATENTES` |
| `visao.js` | recuo da câmera no alto, vulto de vermelho | `NIVEIS`, `LARGOS` |
| `principal.js` | ordem do laço, câmera, reinício | câmera em `atualiza()` |
| `sprites-dados.js` | **gerado**, não editar | `ferramentas/gerar_sprites.py` |

O desenho do Pajau e do cangaceiro (poses, roupa, cores) está em `ferramentas/desenhar_pajau.py`. Depois de mexer, rode `python3 ferramentas/gerar_sprites.py`.

São scripts clássicos que compartilham o escopo global, na ordem do `index.html`. Módulos ES não abrem com duplo clique (`file://`). Cuidado com comentário `//` no meio das linhas longas: ele engole o resto do código.

## Decisões desta etapa

- **480×270 em vez de 320×180.** Na V12 o sprite era reduzido a 0,69× e perdia pixels. Agora ele entra em 1:1, Pajau ocupa cerca de 1/5 da altura (a régua aprovada) e 1080p é escala 4 exata.
- **Regra de valor do cenário:** longe é claro e enevoado, perto é quase preto. Elementos novos devem seguir isso para não disputar atenção com a luta.
- **Pajau:** sprite próprio de terno, montado por um esqueleto com articulações em `desenhar_pajau.py`. Cabelo, braço do golpe, lâmina e arco são desenhados no código.
- **Cangaceiro sombra:** desenho próprio em `desenhar_pajau.py` (`cangaceiro()`), com chapéu de couro, cartucheiras e facão.
- **Ataque inimigo:** sempre tem aviso (olhos vermelhos), e só um inimigo ataca por vez.
- **Ult:** os cortes ficam suspensos no tempo parado; corpos e tela só se partem quando a espada volta à bainha. Ela acerta todos os inimigos atravessados. Isso é **proposta**: a pergunta em `04-ult.md` ainda depende do usuário.

## Teleporte (Shift)

Pedido do usuário: dash como o do Vergil. Pajau some, cruza 104 px em 0,12 s sem ser atingido, atravessa inimigos e surge adiante. Recarga de 0,45 s; um uso no ar por salto; também cancela o fim de um golpe. Só existe depois de pegar a espada. Distância e tempos em `TELE`; sons `some` e `surge` em `som.js`; a silhueta que se desfaz em fatias está em `efeitos.js` (`desenhaSumico`).

**Para cima (W/↑ + Shift, ou cima + círculo):** surge sobre o inimigo mais perto (até 185 px), paira 0,42 s e o bicho perde o golpe que preparava. Sem inimigo, sobe 92 px. Acertar no ar devolve o teleporte, para emendar. **Para trás do inimigo:** recuo de 78 px sem virar as costas. Tudo em `TELE` e `preparaTele()`.

## Golpes de habilidade

- **Corte do Instante:** clicar no ataque quando o golpe inimigo está chegando (do fim do aviso até 0,24 s do ataque). Dano 6, atravessa o inimigo, câmera lenta e som de aço exclusivo. Só vale clique isolado: martelar o botão não ativa.
- **Defesa perfeita:** apertar Q até 0,17 s antes do impacto. Atordoa o inimigo, reduz a recarga da ult e abre 0,8 s para o contra-corte (clique esquerdo, dano 4).
- **Bloqueio:** segurar Q. Gasta um dos 4 segmentos de guarda; sem guarda, Pajau fica atordoado.
- **Saques (botão direito):** combo de quatro cortes, sempre da bainha e de volta a ela: de lado, subindo, de volta, em cruz. Cada um lança uma onda que abre um selo no inimigo (dano 1, 2 ou 5). O "clac" do encaixe é o ritmo: apertar até 0,11 s antes ou depois sobe o nível do próximo. Depois da cruz, recarga de 1,1 s. Substitui o antigo Corte Violeta com brilho.
- **Espada negra:** lâmina longa e fina, só o fio brilha. Comprimento em `LAMINA`. O combo do botão esquerdo também termina com o encaixe na bainha.
- **Frutos:** o vermelho cura 2; o violeta enche a guarda e zera a ult. Voltam em 15 s.

**Corrente do Instante (`corrente.js`):** matar com contra-corte ou Corte do Instante acende o próximo inimigo a até 250 px. Um anel fecha nele; apertar combo ou saque quando brilha leva Pajau até lá. Janela de ±0,13 s, que aperta a cada morte. Errar ou não apertar encerra. Os cortados só se partem quando a espada encaixa na bainha. Chefes não entram na corrente.

**Aura rosa:** defesa absoluta. Aparece na queda do Luzeiro e em toda defesa perfeita.

## Espantalhos e amuletos

Pedido do usuário: espantalhos raros, sempre perto de plantação, que dão amuletos quando a pessoa bate neles.

- Três no capítulo 1, cada um dentro de um roçado de milho seco. Aguentam 10 de dano, soltam palha, brilham mais conforme se desmancham e não voltam.
- **Amuleto de pano (`patua` no código):** +1 de vida máxima, e cura tudo.
- **Lasca da lua:** +2 cortes na ult. O R começa com 2 cortes e chega a 6 com duas lascas.
- O que foi pego continua depois da morte; só T (reiniciar) zera.
- Para pôr outro: uma linha em `ESPANTALHOS` e um roçado em `ROCADOS`.

## Primeiro boss: Luzeiro

Cai do céu como cometa (ideia do usuário). Nome, visual e falas são proposta: um cangaceiro caído, de chapéu de meia-lua com estrela acesa, sorriso branco e espadas em brasa.

- **Onde:** Lajedo da Queda, entre a estrada e a Boca (x de 3500 a 3940). O mapa cresceu para 4150. Só começa com a estrada limpa.
- **Golpes:** varrida e estocada (brilho vermelho: aceitam defesa perfeita e Corte do Instante), espadas que voam (Q na hora devolve; um corte derruba) e, na fase 2, cometa com fogo rente ao chão (pular ou teleportar).
- **Postura:** linha fina sob a vida. Cheia, ele cai tonto por 2,3 s e recebe 1,5 vez o dano.
- **Fase 2:** com metade da vida. Varrida dupla, mais espadas, menos pausa.
- **Morreu?** Volta direto para a luta, sem ver a cena de novo. A cena só pode ser pulada depois de vista uma vez.
- **Ao vencer:** amuleto de vida, e a Boca do Tempo abre.
- **Para outro boss:** siga o contrato `T.chefe`; `fereChefe`, `passoChefe` e `desenhaChefe` são chamados por `inimigos.js`.

## Capítulo 2 e mundo único

Os dois capítulos ficam no mesmo mapa: o 1 vai até `CAP1` (4150) e o 2 daí até `MUNDO` (8700). `hist.cap` diz qual está ativo e `margem={a,b}` limita herói e câmera. `comecaCap2()` prepara tudo; nos testes, use `e:comecaCap2()`.

- **Paleta:** `GRADE` esfria o cenário por multiplicação, só onde há desenho (senão pinta o céu). As velas continuam quentes.
- **Penitente:** carrega uma porta como escudo. Golpe de frente não passa; vale ir pelas costas (Shift), usar golpe forte ou a ult. Duas quebras destroem a porta.
- **Carpideira:** flutua e solta lamentos teleguiados. Um corte derruba; a defesa perfeita devolve com 4 de dano.
- **Vigília:** três ataques em `ONDAS`. `vig.fe` são as 10 velas. Besta na porta, com Pajau a mais de 60 px, apaga uma vela a cada 1,8 s, e nunca duas em menos de 1,5 s. Sem velas, recomeça o ataque com 6. Cada ataque vencido devolve 2.
- **Adro fechado:** `fechaAdro()` tira os inimigos deixados na estrada e limita a arena durante a vigília.

**Progresso:** salva em `localStorage`. Recomeçar o capítulo 2 restaura vida e cortes do início dele, para o amuleto não somar sem fim. As notas são DE PÉ, BRABO, ARRETADO e LENDA.

**Medido com robô:** estrada em cerca de 1 min; vigília em 1 min, sem mortes, com 10, 7 e 4 velas ao longo dos ataques. O robô reage mais rápido que uma pessoa: a dificuldade humana ainda precisa de retorno.

## Chefe do capítulo 2: Cabriola (`cabriola.js`, 2026-12-18)

Pedido do usuário: chupa-cabra ou monstro da cultura nordestina, misturado, nada literal. Mistura o chupa-cabra (a língua) com a Cabra Cabriola (imita vozes para abrirem a porta).

- **Entrada:** acabou a terceira onda, `comecaVoz()` abre a cena `cabra`. Ela está em cima da capela, fala com a voz dos outros e salta. Depois da primeira vez, morrer volta direto à luta (`voltaACabriola`), nunca às ondas.
- **Garra** (brilho vermelho): defesa perfeita e Corte do Instante valem. Na fase 2 vem dupla.
- **Bote:** salto com marca no chão. Na fase 2 levanta duas ondas de terra (pular) e pode repetir.
- **Língua:** linha vermelha avisa. Se acerta, tira vida e cura `CB.bebe`. Cortar no ar ou defender na hora corta a língua e a deixa aberta por `CB.tonto` s; ela fica `CB.cresce` s sem usar.
- **Vozes (fase 2):** escurece e três vultos chamam. O verdadeiro tem casco, papo aceso e chocalho (som para o lado dele). Acertar abre a guarda; errar traz um bote.
- **Fase 2** com metade da vida. Ela pula para trás para abrir distância.
- **Chefe novo daqui em diante:** registre em `CHEFOES` (nome, sub, passo, posa, fere, desenha, aparou, sangue), em `ARENAS`, `VIRADAS`, `INTERROGA` e `SUPLICA`.
- `chefe.viu` agora guarda o número do capítulo (`jaViu()`). Antes, quem vencia o Luzeiro perdia a conversa antes do Serafim.
- Verificado com robô em passos fixos: das ondas até a capela, as quatro formas de ataque, R, volta após a morte. Uma luta do robô dura cerca de 40 s. Som e dificuldade ainda não foram julgados por uma pessoa.

## Capítulo 3: ÁGUA CLARA (2026-12-18)

Pedido do usuário: manhã tranquila num brejo de água clara com cachoeira; som profundo; **uma pessoa só, por acaso** (todos fugiram para o mato, as cidades estão tomadas); no meio da calma o chefe surge do nada, para nunca haver paz; um anjo caído arqueiro; repelir **todas** as flechas faz Pajau surgir atrás dele; ele foge; depois do chefe, seguir até outra cidade.

- **Mundo próprio de dia.** O cenário é um canvas à parte (`fazBrejo()`), criado só quando o capítulo começa. O mundo noturno dos capítulos 1 e 2 não muda. `capDe(x)` diz o capítulo de uma posição.
- **Ordem:** brejo, cachoeira, banho (cena `lava`), conversa cortada pela flecha e queda do anjo (cena `desce`), luta, volta da lavadeira, estrada de areia, cidade acesa, névoa.
- **A cena `desce`** é só conversa até `DS.tiro`: câmera perto, música do brejo, dia claro. A flecha corta a última frase no meio (`FRASE_CORTADA`, `DS.corte`), a música some na hora e ele cai do céu. Não dar nenhum aviso antes.
- **Perto de gente ele não saca** (`hist.paz`).
- **Serafim:** os riscos sobre a cabeça contam as flechas da salva. Cortar ou defender todas leva às costas dele, aberto por `SF.aberto` (3,1 s), com dano 1,45×. Fora disso o dano é 0,5× e ele voa para longe. `pesada` quebra a guarda; `chuva` cai do céu e só dá para desviar. Na metade da vida ele passa a atirar de cima dos degraus.
- `surgeAtras` esvazia a lista `flechas` no meio do laço de `passoFlechas`; a checagem `if(!f)continue` é necessária.
- **Verificado no Chrome, sem erros de JS:** cenas, luta com robô, virada, fase 2, execução, volta do povo, morte e recomeço, estrada, cidade, fim, menus e salvamento, e regressão dos capítulos 1 e 2. **Falta:** o usuário jogar e dizer se a dificuldade e o ritmo das flechas estão bons. O som foi medido, não ouvido.

## Trilha dos gigantes (`colosso.js`)

Pedido do usuário: usar **Shadow of the Colossus** como inspiração de música e som. Só o clima e o método; nenhuma melodia é citada.

1. **O caminho quase não tem música.** Na estrada e na cidade do capítulo 3, uma corda a cada 13 s (`vazio`).
2. **O chefe tem orquestra:** cordas graves insistentes, tambor, trompa e coro (`musicaCaca`).
3. **A música vira com o jogador:** ao surgir nas costas do Serafim, a orquestra abre em maior na mesma hora (`musicaVirada`). Fechou a guarda, volta a caçada.
4. **A morte do gigante soa triste** (`comecaLamento`, 24 s), nunca comemorativa.

Em chefes novos, siga as quatro regras. O Luzeiro ainda usa `musicaChefe` (`peso.js`).

## Clima e abertura

- Chuva leve e neblina no cemitério e no carnaubal; a chuva some antes da casa de taipa. A neblina fica mais densa nos lugares listados em `BRUMAS`. Raios a cada 5 a 14 s, ao acaso, com trovão atrasado. Tudo depende de `amb.t`: na ult, as gotas param no ar.
- Abertura em `COVA` (`historia.js`), 12 s, qualquer tecla pula: raio, terra rachando, ele sobe da fenda, cai de joelhos com a dor, levanta.
- `GATILHOS` usa nomes (`casa`, `besta`...). Uma fala espera a anterior e não dispara em luta.

## Fumaça e cinza (`fumaca.js`, 2026-12-18)

O usuário definiu que o sol raramente aparece: o céu vive coberto de fumaça e cinza. `FUMACA` diz quanto cada céu de `ceus.js` fica coberto (0 a 1) e `fumaca.k` segue esse valor aos poucos. Duas faixas de rolos correm em velocidades diferentes, atrás do cenário. `quantaCinza()` controla a cinza que cai e some com chuva forte e nas frestas de sol. Frestas: abertura (fecha quando ele arranca a espada) e buritizal (fecha quando o Serafim aparece e na estrada da cidade).

## Som da tempestade

Pedido do usuário: barulho de raio e de chuva, no momento certo e ecoando.

- **Distância manda em tudo.** Em `raioNoCeu`, um só sorteio define o brilho do raio, o atraso e a força do trovão. Perto, estala e ronca logo; longe, demora até 3,4 s e só ronca. O som vem do lado em que o raio caiu.
- **Eco:** quatro voltas, como som batendo em serras, cada uma mais fraca e mais escura.
- **Hora certa:** raio ao acaso espera falas, lembranças e o tema dela terminarem, por até 7 s. Os raios da história (cova, espada, vulto) não esperam.
- **Chuva:** leito grave, corpo e fio agudo, mais pingos soltos. Segue a chuva da tela e engrossa por alguns segundos depois de um raio perto.
- **Ult:** a chuva cala e o eco fica abafado. O som volta quando o tempo volta.

## Visão do alto

Ideia do usuário: em cima das árvores o campo de visão aumenta, para ajudar a resolver mistérios.

- Em plataformas a partir de 60 px de altura a vista vai de 480 para 640 de largura; a partir de 150 px, para 960 (o dobro). No chão, volta, menos nos trechos de `LARGOS` (carnaubal, igreja e Boca), que ficam em 640 para as construções caberem. Céu, HUD e textos ficam na tela base (`LB`×`AB`); `W` e `H` são a vista atual.
- **Primeiro mistério:** no topo das árvores do carnaubal dá para ver alguém de vermelho parado na pedra distante. Um relâmpago, e sumiu. Do chão não se vê.
- Para criar outra pista do alto, use `visao.k` (0 no chão, 1 no topo) como transparência, igual a `desenhaVulto`.

## Música

Composta no código, em Si menor, o tom medido de `music-sertao.ogg`, que continua como base da caminhada.

- **Tema dela (`TEMA`):** cada lembrança toca um trecho maior. Completo só no fim do capítulo.
- **Luta:** violoncelo e tambor; mais estilo acrescenta camadas, e em BRABO ou acima o tema dela entra.
- **Cova:** graves longos e piano esparso. **Alto das árvores:** coro leve. **Ult:** tudo abafado, como se o tempo parasse.
- A guitarra original do usuário pode substituir qualquer camada.

## Escala real

Pedido do usuário: cada coisa do tamanho que tem na vida real. Pajau tem 1,80 m = 52 px, então **1 m = 29 px** (`METRO`). Toda peça nova deve seguir esta régua:

| Peça | Tamanho | Pixels |
|---|---|---|
| Porta de casa | 2,2 m | 64 |
| Casa de taipa, até a cumeeira | 4,3 m | 126 |
| Igreja, até a ponta da cruz | 12 m | 350 |
| Mausoléu, com porta de 2,1 m | 4 m | 115 |
| Carnaúba | 7 a 10 m | 214 a 288 |
| Árvore de escalar | 10 a 12 m | 285 a 340 |
| Mandacaru | 3 a 4 m | 78 a 118 |
| Cerca | 1,1 m | 32 |

O telhado da casa, o andaime, a cornija e a sineira da igreja são escaláveis. O último sino, um fruto e um relato estão na sineira.

## Terreno

Plataformas são de uma via: atravessa por baixo, pisa por cima. Borda clara significa que dá para subir. Degraus de até 42 px; o pulo alcança cerca de 50 de altura e 80 de distância correndo. A câmera sobe junto (`TOPO`).

## Testar

**Teste automático de tudo:** `node ferramentas/testar.mjs`. O que ele cobre e o roteiro manual estão em [15-testes.md](15-testes.md). Para fotos e casos soltos:

```
node ferramentas/foto.mjs jogo/index.html /tmp/fotos "w1500;k:KeyH;w500;c:900,500;w150;s:golpe"
```

Joga no Chrome headless, salva fotos e mostra cada erro de JS uma vez. O comando `e:` executa JS e acessa o estado (`pj`, `inimigos`, `ult`, `cam`). Roteiros independentes podem rodar em paralelo.

Verificado em 2026-12-18, no Chrome: abertura, espada, escalada e salto entre árvores, combo, as três extensões do violeta, Instante, defesa perfeita, bloqueio, contra-corte, morte com retorno ao ponto seguro e fim do capítulo. Média de 3 ms por quadro. **Não verificado:** som (o teste roda mudo), Firefox e a dificuldade nas mãos de uma pessoa.

## Animação de corpo inteiro (2026-12-22)

Retorno do usuário: jogando, o Pajau parecia só vibrar. Causa: na corrida a mão da frente e o tronco não mudavam e o quadro trocava pelo relógio. Issues #22 a #25. **Aguarda retorno do usuário.**

- **178 quadros em 22 animações** (eram 74 em 16). Mesmo desenho e mesma paleta; só as poses são novas.
- **Quadros-chave:** `entre()` interpola poses em `ferramentas/desenhar_pajau.py`. Para mudar um movimento, mexa nas poses-chave e rode `gerar_sprites.py`.
- **Pé preso ao chão:** corrida e andar trocam de quadro pela distância. `PASSADA` (`pajau.js`) precisa bater com `PE_CORRE` e `PE_ANDA` (`desenhar_pajau.py`).
- **Andar é novo:** segurar C, ou inclinar o analógico de leve. Proposta do Claude, não foi pedido do usuário.
- **Combo:** `Corte1` a `Corte4`, 10 quadros cada (3 preparo, 3 corte, 4 volta). Dano, alcance e tempos de `GOLPES` não mudaram. A lâmina parte de onde o golpe anterior parou.
- **Guarda:** 16 quadros em `quadroGuarda()` (`guardar.js`). Parado, ela começa logo no fim do golpe; antes a espada sumia por 0,42 s. Atacar durante a guarda continua o combo.
- **Abertura:** mais quadros em nascer, rastejar, olhar, cheirar e levantar. A duração das cenas não mudou.
- **O resto do corpo** veio depois: "Corpo fora do ataque" e "Corpos da espada", logo abaixo.

Verificado no Chrome sem tela: abertura e um minuto de comandos aleatórios em cada capítulo, sem erro de JS. **Não verificado:** controle físico e a sensação nas mãos de uma pessoa.

## Corpo fora do ataque (2026-12-22, issue #28)

Retorno do usuário: parado, o Pajau "só vibrava". Poses em `CORPO_*` (`desenhar_pajau.py`), escolha do quadro em `corpo.js`. **Aguarda retorno do usuário.**

- **Respiração:** `corpo_respira()` soma peito, ombros, bacia, mãos e cabeça, cada um atrasado em relação ao anterior. Serve sobre qualquer pose.
- **Parado:** 16 quadros. **Conversa:** 21 (5 de entrada, 16 escutando). **Fala:** 17, a mão sobe só quando é ele quem responde a alguém. `corpoConversa()` decide: exige legenda na tela e barra luta, chefe e relato.
- **Pulo:** `Jump` (8) e `Fall` (9) seguem a velocidade vertical, não o relógio. **Pouso** (9) só aparece parado; correndo, `PousoCorre` (6) usa os mesmos pés da corrida. Nenhum segura o controle.
- **Defesa:** 23 quadros: 0-3 levanta, 4-11 segura, 12-16 tranco, 17-22 baixa. A lâmina é de `corpoLamina()`. Baixar é só desenho, com ele já livre.
- **Dor** 8, **Death** 18, **Ajoelha** 20 (0-7 desce, 8-19 respira). A mão de joelhos agora fica à frente: é dela que sai o pano no capítulo 3 (escolha do Claude, a pedido do usuário, em 2026-12-22).
- **Correção junto:** com a guarda quebrada, `pj.t` começa negativo e o jogo pedia um quadro que não existe, com erro de JS por uns 0,4 s.
- `DOR_C` guarda o susto antigo, que é do cangaceiro.
- **Cangaceiro:** a folha dele tem 4 linhas e usa a tabela `LINCANG`. Antes ele lia a do Pajau e sumia no aviso, no ataque e na dor.

## Corpos da espada (2026-12-22, issue #29)

Saques, corte no ar, contra-corte, revide, corte final, R e teleporte deixaram de reaproveitar `Attack1`, `Attack2` e `Run`. **Aguarda retorno do usuário.**

- **194 quadros novos em 19 animações.** Poses em `ferramentas/poses_espada.py`; escolha do quadro e lâmina na mão em `jogo/js/corpo-espada.js`. Os dois precisam concordar no número de quadros de cada trecho.
- **Saques (`Saque1` a `Saque4`, 14 quadros):** puxa, corta, segura, volta à bainha e assenta. De lado = base rente ao chão; subindo = ponta do pé e joelho alto; de volta = senta na perna de trás; cruz = cresce e desaba num joelho.
- **R:** `UltCarga`, `UltSaca`, `UltTravessa`, `UltPassa` (três corpos de 4 quadros; ida e volta espelhadas), `UltGuarda` e `UltSombra` (a sombra gigante, só silhueta).
- **Teleporte:** `TeleSai` se desfaz no rastro; a chegada freia (`TeleChega`), recua de frente para o inimigo (`TeleRecua`) ou abre no ar (`TeleAcima`). Correr ou atacar interrompe a chegada.
- **Mão no cabo:** `laminaNaBoca`, `tiraDaBainha` e `poeNaBainha` movem a lâmina. O braço só alcança `PUXA` (16 px) fora da bainha; dali em diante ela gira. No sprite, `empunha=True` põe a mão no cabo da espada guardada; `braco=False` só vale quando o jogo também desenha a lâmina.
- Dano, alcance, tempos e janelas não mudaram. No corte final e no revide, ele não pisca mais enquanto está imune.
- `Attack1` e `Attack2` do Pajau ainda servem à cena de pegar a espada.

## Cenário do capítulo 1 (2026-12-22, issue #26)

**Visual da casa de taipa aprovado pelo usuário em 2026-12-22.** O resto do capítulo é criação livre, a pedido dele ("tente me surpreender"), e **aguarda ele jogar**. Capítulos 2 a 4 não mudaram.

![Antes e depois](imagens/cenario-cap1.png)

| Lugar (x) | Imagem que fica |
|---|---|
| Cova Sem Dono (0 a 580) | Céu dourado e cena intactos; túmulos e capela gastos, covas rasas sem nome |
| Carnaubal (580 a 1360) | Galhos viraram abrigos de quem subiu fugindo: tábua, lona, rede, escada partida, dois lampiões ainda acesos; marcas de garra; palmeiras em carvão |
| Casa de Taipa (1360 a 2104) | Árvore morta, varal, cova aberta, barreiro que reflete |
| Igreja (2104 a 2440) | Rombo no telhado, tijolo à mostra e dezenas de sapatos diante da porta |
| Estrada da Fuga (2440 a 3440) | Malas, colchão, brinquedos e pegadas; os blocos viraram casas abertas com papel de parede; uma porta em pé sem casa |
| Lajedo da Queda (3440 a 3960) | Ossada colossal no horizonte, que fica em brasa com o Luzeiro; chão de luta limpo |
| A Névoa (3960 a 4150) | Gente parada que some quando Pajau chega perto; não aparece na luta |

- **Só pintura:** `chao(x)`, `PLAT`, itens, falas e cenas são os mesmos. Borda clara continua dizendo onde pisar.
- **Ligar e desligar:** `cenario.on=false` volta tudo ao antigo; `TRECHOS.find(t=>t.id==='igreja').on=false`, um lugar só.
- **Montagem em etapas (`passoObra`):** o cemitério na carga; o resto no título e no escuro da abertura, um passo por quadro. Quem chega antes espera só pelo trecho da frente.
- **Tom:** `VEU` escurece o fundo conforme a posição e some no pôr do sol (`poente.k`). A névoa clara atrás de quem luta recorta Pajau e bestas.
- **Volume:** `relevo()` transforma altura em luz; `tubos()` faz tronco e raiz; `esculpe()` usa o desenho antigo como molde e devolve com volume e desgaste, na mesma silhueta.
- **Movimento:** tudo segue `amb.t` e `vento(x)`, então para na ult.
- **Pista do alto:** a pessoa de vermelho é desenhada por cima dos planos novos; não ponha galho na ponta direita da árvore de x 860.
- **Outro trecho:** `TRECHOS.push({id,a,b,on,etapas(){return etapasDe(this,[passos],{...});}})`.
- **Falta:** o usuário jogar, máquina comum e Firefox.

## Guardar a espada, aura e revide (2026-12-18)

- **Guarda seca (`guardar.js`, `GUA.seca`):** combo terminado e jogador parado, Pajau gira a lâmina e encaixa em 0,56 s. Qualquer ação interrompe.
- **Corte final (`bainha.js`, pedido do usuário; substitui o convite solto de guardar a espada depois da luta):** monstro com metade da vida ou menos, a até 175 px, brilha e mostra o botão. K ou triângulo: Pajau atravessa todos à frente num corte só, eles ficam **vivos e parados** com um fio de luz no corpo, ele guarda a espada de costas e o clique da bainha os parte. Feridos morrem; os inteiros levam 3 de dano. O mundo para (`tempoParado()`, inclusive o relógio da vigília) e Pajau fica imune. Último grupo por perto: guarda lenta (`GUA.calma`, 2,5 s até o clique) com a frase dele, dita com eles ainda vivos, e defesa cheia. Com mais gente em volta: guarda curta (`GUA.curta`, 1 s). Não vale em chefe nem em espantalho. Sem ferido por perto, o botão continua sendo os saques. Cenas da igreja e da vigília esperam a espada entrar. Ajustes na tabela `BAI`.
- **Som da bainha:** sintetizado em `guardar.js`: `raspa` (aço na boca da bainha), `aco` (ressonância da lâmina), `sala` (eco). Substitui `desliza` e `encaixa` do `som.js`.
- **Aura (`cratera.js`):** esfera roxa fechada em volta do corpo, na defesa, na defesa perfeita e na queda do Luzeiro.
- **Revide (`revide.js`, `REV`):** atacar com clique limpo (até 0,28 s antes) quando o lamento da carpideira ou a espada do Luzeiro chega corta o projétil e leva Pajau para cima de quem atirou. O mundo quase para por 0,95 s; outro toque desce a lâmina e mata (no chefe, 4 de dano). Sem toque, ele poupa o monstro. Fora do tempo, só corta o projétil, como antes. Defesa perfeita continua devolvendo.
- **Medo:** quem está perto interrompe o ataque, treme e recua por cerca de 3 s (`assusta`, `passoMedo`).
- Verificado no Chrome sem erros de JS: capítulo 1, controle, vigília (robô, 0 mortes), Luzeiro (robô, 50 s). O revide com o clique certo foi testado na carpideira; na espada do Luzeiro, ainda não. Som não foi ouvido.

## O peso dos chefes (2026-12-18)

Pedido do usuário: som mais pesado contra chefes, cenas mais lentas e cinematográficas, vibração junto. Código em `peso.js`; tempos da cena em `QUEDA` (`chefe.js`).

- **Queda:** cerca de 25 s com as falas (antes, 15). Estrela e batimento de coração; estilhaços caem longe (`LASCAS`); o meteoro leva 2,6 s; pouco antes do impacto, câmera lenta e silêncio (`PESO`); clarão; e só então o estrondo. Depois de vista uma vez, qualquer tecla pula.
- **Som:** `sfx.abalo(f)` (pancada grave), `sfx.metal(nota,dur,vol)` (metal de cinema) e o ronco do meteoro, que acompanha o tempo da cena. Tudo passa por distorção, eco e limitador.
- **Música do chefe (`musicaChefe`):** mais lenta na fase 1, tambores grandes, metal grave; a fase 2 acelera e dobra os tambores.
- **Luta:** passos do Luzeiro pesam; postura quebrada, mudança de fase e morte têm câmera lenta. Os avisos e tempos dos golpes não mudaram; só a queda do cometa dele ganhou uma pausa curta.
- **Vibração:** `vibra([atraso,forte,fraco,duração],...)` toca uma sequência; `vibraSempre(forte,fraco)` mantém enquanto a cena pede. O tremor comum continua igual fora disso.
- Próximos chefes devem reutilizar `abalo`, `metal`, `vibra` e as faixas (`cine`).

## Névoa entre capítulos (2026-12-18)

Decisão do usuário: nada de portal. A estrada some na névoa, Pajau entra andando e sai em outra parte do mapa. Código em `bruma.js`: `desenhaBanco` (barranco de névoa no fim do cap. 1 e começo do cap. 2), `entraNaBruma(dir)` (cena de saída, usada também no fim do cap. 2). Os dois túneis de pedra e a luz roxa da Boca do Tempo saíram. Todo capítulo novo deve começar e terminar assim.

## Chefes: cerco e execução (2026-12-18)

Código em `juizo.js`; todo chefe novo reutiliza.

- **Cerco (R no chefe, estágio 2 em diante):** as espadas negras (5, 8 ou 12) erguem o chefe, circulam cada vez mais rápido e entram uma a uma, com explosão no fim. Tempos em `CERCO`.
- **Execução:** ao zerar a vida, quatro espadas prendem mãos e pés e o levantam. Pajau pergunta, ele mente (`INTERROGA`, por tipo de chefe; a resposta "MENTIRA." torce as lâminas). Dez espadas passam a circular, ele treme e implora (`SUPLICA`), Pajau vira as costas e anda. O encaixe da bainha é a sentença. Cerca de 35 s; qualquer botão de ação adianta cada fala.
- Para testar: rode com o controle desligado no teste (`navigator.getGamepads=()=>[]`), senão o Chrome headless lê o controle do usuário.

## Capítulo 4: CORTANDO CAMINHO (2026-12-18)

Pedido do usuário: ele vai a pé até a estrada, longe, cortando caminho; acha um conhecido faminto que não o reconhece; cães famintos para alimentar; desejar boa sorte e seguir; pontes; um chefe diferente; o destino fica para o próximo capítulo.

- **Ordem:** mato com torre de alta tensão (dá para subir), cão caramelo, riacho seco com pinguela, cadela com filhote, ponto de ônibus com o Bento, estrada parada, ponte, Sineiro, feixe de luz, névoa. Nenhum carro anda.
- **Comida:** quatro porções (`ACHADOS`) e três bocas (`BOCAS`). Sobra uma. S ou para baixo divide. Ninguém é obrigado a dividir, e nada trava. Alimentar a cadela rende um amuleto; o caramelo passa a seguir Pajau e para antes da ponte, com medo; o Bento conta da noiva e, depois do chefe, toca violão de longe (tema dela).
- **Perto do Bento ele não saca** (`hist.paz`), como no capítulo 3.
- **Quem guarda a ponte** é escolhido em `capitulo4.chefe` (`cap4.js`). Cada chefe do capítulo se registra em `CHEFES4` (arena, zera, cena, passo, volta, foco, musica, fundo, frente).

### Sineiro (`cavaleiro.js`, 2026-12-22, issue #12)

Pedido do usuário: o gigante ficou estranho; por ora, nada de forma tão exagerada. No lugar, um cavaleiro das trevas, no espírito dos cavaleiros de Devil May Cry 5, sem copiar nenhum. **Nome, visual e falas são proposta. Aguarda retorno.**

- **Desenho:** 2,3 m, armadura de ferro velho, elmo feito de um sino rachado, ombreira de capô de carro, capa de lona de caminhão. Arma: foice de roçar de cabo longo, com o badalo do sino como contrapeso.
- **Entrada:** está de joelhos no meio da ponte, parado, visível de longe. O sino toca, os olhos acendem, ele se levanta. Cerca de 12 s; depois de vista, qualquer tecla pula.
- **É um duelo.** Em guarda, ele apara golpe leve de frente (quase sem dano) e devolve depois de 4 (3 na fase 2). Abrem a guarda: defesa perfeita, Corte do Instante, golpe pelas costas e a lâmina presa.
- **Todo golpe avisa** com os olhos vermelhos, de 0,55 s a 1,15 s antes (0,32 s só no corte que fecha a investida, que já vem anunciada pela corrida). Brilho rosa na estrela = dá para defender; amarelo = sair do caminho.

| Golpe | Fase | O que é | Resposta |
|---|---|---|---|
| ceifa | 1 e 2 | varre de lado, na altura da cintura | defender, pular, cortar no instante |
| racha | 1 e 2 | de cima para baixo; a lâmina prende no asfalto por 2 s (1,5 s na fase 2). Na fase 2 solta uma onda | sair e atacar enquanto está presa |
| gancho | 1 e 2 | estoca longe e puxa Pajau para perto | defender ou teleportar |
| ombro | 1 e 2 | resposta a quem insiste em bater na guarda | defender |
| segunda ceifa | 2 | a foice não freia: dá outra volta e sobe | defender duas vezes, em ritmos diferentes |
| investida | 2 | corre arrastando a lâmina, com faíscas, e corta para cima | defender no fim, ou passar por ele |
| dobre | 2 | bate o badalo no chão três vezes; cada batida solta uma onda para os dois lados | pular as ondas; depois ele demora a se recompor |

- **Fase 2** com metade da vida: ele cai de joelhos, o sino racha e a brasa aparece. Luta mais baixo, e a arte toda é outra folha.
- **Esforço cheio:** cai de joelhos por 3 s (`SI.tonto`), e a música vira (`musicaSineiro`, em `colosso.js`).
- **Animação:** `ferramentas/desenhar_cavaleiro.py` gera 682 quadros (25 movimentos, nas duas fases) em `assets/gerados/cavaleiro.png`. As poses são escritas em coordenadas de chão; `r` diz quanto o corpo já andou e o jogo soma isso ao x (`segueRaiz`), então o pé de apoio não escorrega. As duas mãos seguram a haste de verdade, e lona e couro são simulados. Para conferir: `python3 ferramentas/desenhar_cavaleiro.py <pasta>` grava uma folha ampliada por movimento.
- **Verificado no Chrome, sem erros de JS:** a cena de entrada; a luta inteira com robô, das duas fases até a execução, com uma morte e volta no meio; o fim do capítulo e o salvamento; o R; quem já viu a cena; o Fardo religado pelo seletor; e comandos aleatórios nos 4 capítulos. Com robô que defende bem, a luta dura de 65 a 130 s; com um que erra mais da metade, ele perde várias vezes.
- **Não verificado:** a luta nas mãos de uma pessoa, com teclado e controle, e a dificuldade. O som não foi ouvido.

### Fardo (guardado em `fardo.js`, fora do capítulo)

- **Fardo só se fere em dois momentos:** com a mão presa na ponte (`crava`) ou caído (`tonto`). Fora disso `e.oco` e `e.z=-500` o deixam fora de alcance; o R alcança sempre.
  - *soco:* a mão prende. Bater nela enche o esforço; subir pelo braço (`ESCADA`, pisos que só existem nessa hora) leva à nuca, que fere mais. Enquanto Pajau está no braço, o tempo corre mais devagar. Depois de `FD.sacode` golpes ele sacode e derruba Pajau.
  - *varre:* pular. *carro:* cortar no ar parte o carro ao meio e enche muito o esforço.
  - Esforço cheio: ele desaba e a cabeça fica no chão por `FD.tonto`.
- O corpo é pintado atrás da ponte (`desenhaPlano4`); mãos, cabeça e carros no ar, na frente.
- **Verificado no Chrome, sem erros de JS:** luta inteira com robô (cerca de 100 s batendo só na mão), subida até a nuca, carro cortado, fase 2, R, execução, morte e volta, as três bocas, fim, passagem do 3 para o 4 e salvamento; desenho e lógica em cerca de 3 ms por quadro. **Falta:** uma pessoa jogar, com teclado e controle. O som não foi ouvido.

## Próximos passos sugeridos, em ordem

1. Feedback do usuário: janelas do Instante e do brilho, dificuldade, ritmo das falas. O violeta com três extensões limpa a igreja inteira; avaliar se é recompensa justa.
2. Ajustar a dificuldade do Luzeiro e da vigília com o retorno do usuário; depois, capítulo 3 e segundo boss.
   - Ajuste pequeno: a conversa da igreja continua na tela se o jogador correr até a Boca.
3. Vozes gravadas para as falas (hoje só texto) e guitarra original.
4. Quicada na parede da V10, controle, amanhecer como evento da história.
5. Ideia guardada no histórico (`b09a0c6`): lagos de pântano com reflexo da lua.
