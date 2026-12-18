# Contexto compartilhado do projeto

Este é o ponto de entrada para qualquer pessoa ou assistente que vá trabalhar no projeto. Leia este arquivo e, antes de alterar código, consulte os documentos ligados ao sistema em questão.

Para sessões com o Claude, consulte também o [CLAUDE.md](../CLAUDE.md), que resume o estado mais recente, a próxima validação e as regras de colaboração. Este arquivo e os documentos em `docs/` continuam sendo a referência compartilhada do projeto.

## Estado atual

- **A versão jogável atual é `jogo/index.html`**, descrita em [12-jogo-base.md](12-jogo-base.md). Ela usa 480×270 e substitui a V12 como base de evolução. Os itens abaixo descrevem os protótipos de referência.
- A V10 (`prototipos/v10-pixel-mini.html`) segue intacta como referência jogável. A V11 (`prototipos/v11-personagem-sombra.html`) inicia um teste visual separado com os dois packs escolhidos. As versões V5–V9 foram removidas da pasta ativa; continuam recuperáveis no histórico do Git.
- A V10 usa Canvas 2D em resolução interna de 320×180, com movimento, mapa, câmera, ult, ciclo de céu e um primeiro teste de combate.
- O mapa jogável agora tem 240 colunas (três vezes a extensão original), com duas áreas novas de plataformas e vales; a área inicial foi mantida e a borda direita virou passagem contínua.
- As 48 estrelas têm posições reproduzíveis; as maiores têm quatro pixels que apagam e reacendem alguns de cada vez, como pequenas brasas. O ciclo do céu dura 8 minutos: 3 de noite, 1 de amanhecer, 3 de dia e 1 de entardecer. As fases estáveis não misturam suas cores.
- O cenário inclui carnaúbas em pixel art com troncos contínuos levemente irregulares, frondes detalhadas e tufos de capim seco com balanço leve. As árvores de fundo não têm colisão.
- Carnaúbas com cachos de coquinhos e frutos coletáveis aparecem ao longo das três áreas; os frutos recuperam vida ou mana.
- A sombra causa dano ao encostar, permitindo testar os frutos de vida; usar R gasta mana, que o fruto roxo recupera. Os frutos reaparecem após 15 segundos.
- O HUD usa barras finas e discretas de vida e mana, com o mesmo tamanho e rótulos curtos. Textura do chão, estrelas e capim foram reduzidos e as colinas usam contorno mais suave para diminuir o ruído visual.
- Céu e fundo têm gradiente mais detalhado, nuvens em camadas e tons ligados ao amanhecer; lua, sol e estrelas têm halos em pixel art.
- O botão esquerdo encadeia quatro cortes próximos; o direito arremessa uma lâmina metálica pelo cursor, com rastros e som reforçado. Quando atinge a sombra, o corte divide o inimigo na orientação do golpe; um impacto fatal o derrota. Há bonecos de treino distribuídos pelo mapa.
- Quicar na parede com pulo, ou bater nela durante o dash, inicia um avanço aéreo com corte próprio que pode acertar a sombra uma vez.
- O sprite da V10 tem rosto de perfil, olho azul-glacial e cabelo prateado longo até a cintura, além do casaco azul-noite e cachecol vermelho. A espada cresceu para quase o dobro da altura do sprite, combinando lâmina elegante com presença de montante; a câmera enquadra o personagem mais abaixo para reduzir a área de chão visível.
- A ult no R mira na direção do cursor, escurece a cena e desenha um corte fino em forma de lâmina com alcance de 112 unidades e faixa de acerto estreita.
- A V10 gera efeitos de lâmina e um ambiente sonoro suave com Web Audio; M alterna o som. O ambiente não tem melodia e serve como placeholder até a faixa de guitarra do usuário.
- O primeiro teste de reconstrução é a V11: uma cena 2D em HTML com Pajau e um inimigo sombra, usando cenário provisório. Godot 4 continua como destino previamente cogitado, mas a escolha de engine e a direção final entre 2D e 3D seguem abertas. Veja [10-plano-primeira-fatia.md](10-plano-primeira-fatia.md).
- A V12 (`prototipos/v12-mapa-sertao.html`) é a implementação atual da área do mapa: cinco telas, câmera lateral, chão de aparência natural, carnaúbas, céu noturno, túnel ao fundo e layout de tela cheia. Inclui pulo corrigido, exclusão temporizada entre ataques, efeitos de áudio essenciais, loop de música opcional e ultimate carregável com três níveis (2/4/6 passagens), tempo do cenário congelado, ida e volta pela mira e retorno à posição inicial. Aguarda teste visual do usuário. Escopo em [11-mapa-primeira-area.md](11-mapa-primeira-area.md); V10 e V11 permanecem preservadas.
- Régua visual aprovada para essa fatia: base lógica 320×180, grade técnica de 16×16 sem aparência de caixas repetidas, Pajau com cerca de 1/5 da altura da tela e espada com cerca de 1,4× a altura visível dele. O chão deve ocupar aproximadamente o quinto inferior da área de combate. Detalhes em [11-mapa-primeira-area.md](11-mapa-primeira-area.md).
- A ultimate da V12 usa R segurado para concentrar e solto para executar; detalhes de níveis, duração e mira estão em [04-ult.md](04-ult.md). Falta validar visualmente a sensação e ajustar com o feedback do usuário.
- A validação da ultimate está registrada na [issue #8 do GitHub](https://github.com/FabricioPatrocinio/pajau-corte-do-tempo/issues/8), com checklist para ritmo, mira, retorno, colisões e controles.
- Há issues no GitHub para documentar a V10, modularizar o jogo, separar câmera/viewport e planejar multiplayer. Consulte-as antes de iniciar trabalho relacionado.
- O usuário aprovou usar o Martial Hero e o Shadow Monster no primeiro teste. Os arquivos CC0 estão em `assets/personagens/martial-hero/` e `assets/inimigos/shadow-monster/`; fontes e limites em [09-personagem-inimigo-assets.md](09-personagem-inimigo-assets.md). A V11 usa as animações originais e mantém o Pajau final de acordo com `docs/02-personagem.md`.

- **Estado em 2026-12-18:** a versão jogável é `jogo/index.html`, descrita em [12-jogo-base.md](12-jogo-base.md). Já tem abertura, personagem de terno, espada negra, teleporte, saques, música adaptativa, mapa em escala real e som de tempestade. A história está em [13-historia.md](13-historia.md). Os itens acima sobre V10 a V12 são histórico.

- **Capítulo 2 (2026-12-18):** estrada, capela de Santa Luzia, vigília, duas bestas novas, salvamento e nota de capítulo. Veja [12-jogo-base.md](12-jogo-base.md) e [13-historia.md](13-historia.md).

## Como manter o contexto útil

- Trate itens marcados como **proposta** ou **em aberto** como ideias, não como decisões aprovadas.
- Ao confirmar uma decisão com o usuário, atualize o documento correspondente e registre brevemente a razão quando ela afetar arquitetura ou controles.
- Ao implementar uma mecânica, atualize a documentação para distinguir o comportamento implementado do plano futuro.
- Preserve a V10 como referência até uma nova versão jogável ser aprovada. A V11 é um teste paralelo de assets; versões V5–V9 permanecem no histórico do Git, não na pasta ativa.
- Antes de editar, confira o estado do repositório e limite a mudança ao escopo combinado.

## Leitura por assunto

- Visão e direção do jogo: [01-visao.md](01-visao.md)
- Personagem: [02-personagem.md](02-personagem.md)
- Combate: [03-combate.md](03-combate.md)
- Ult: [04-ult.md](04-ult.md)
- Ideias ainda abertas: [05-ideias-abertas.md](05-ideias-abertas.md)
- Mecânicas e controles: [06-mecanicas-e-controles.md](06-mecanicas-e-controles.md)
- Multiplayer: [07-multiplayer-e-ults.md](07-multiplayer-e-ults.md)
- Céu, transição, bioma e inimigos: [08-ceu-tunel-bioma-inimigos.md](08-ceu-tunel-bioma-inimigos.md)
- Referências de assets de personagem e inimigo: [09-personagem-inimigo-assets.md](09-personagem-inimigo-assets.md)
- Plano para iniciar a reconstrução: [10-plano-primeira-fatia.md](10-plano-primeira-fatia.md)
- Plano da primeira área do mapa: [11-mapa-primeira-area.md](11-mapa-primeira-area.md)
