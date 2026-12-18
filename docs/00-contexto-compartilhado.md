# Contexto compartilhado do projeto

Este é o ponto de entrada para qualquer pessoa ou assistente que vá trabalhar no projeto. Leia este arquivo e, antes de alterar código, consulte os documentos ligados ao sistema em questão.

## Estado atual

- A V10 (`prototipos/v10-pixel-mini.html`) é o protótipo 2D jogável de referência. As versões V5–V9 foram removidas da pasta ativa; continuam recuperáveis no histórico do Git.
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
- A primeira fatia de reconstrução planejada é um teste 2D em Godot 4 com Pajau e um inimigo sombra, usando cenário provisório. A visão de longo prazo ainda descreve uma arena 3D; não trate a fatia de teste como decisão final entre 2D e 3D. Veja [10-plano-primeira-fatia.md](10-plano-primeira-fatia.md).
- Há issues no GitHub para documentar a V10, modularizar o jogo, separar câmera/viewport e planejar multiplayer. Consulte-as antes de iniciar trabalho relacionado.
- Para o primeiro teste visual, o usuário aprovou avaliar o pack gratuito Martial Hero como referência temporária do protagonista e Shadow Monster como referência de inimigo. As fontes, licenças e limites estão em [09-personagem-inimigo-assets.md](09-personagem-inimigo-assets.md). O Pajau final continua seguindo o conceito de `docs/02-personagem.md`.

## Como manter o contexto útil

- Trate itens marcados como **proposta** ou **em aberto** como ideias, não como decisões aprovadas.
- Ao confirmar uma decisão com o usuário, atualize o documento correspondente e registre brevemente a razão quando ela afetar arquitetura ou controles.
- Ao implementar uma mecânica, atualize a documentação para distinguir o comportamento implementado do plano futuro.
- Preserve a V10 como referência até uma nova versão jogável ser aprovada. Versões antigas permanecem no histórico do Git, não na pasta ativa.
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
