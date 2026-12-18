# Contexto compartilhado do projeto

Este é o ponto de entrada para qualquer pessoa ou assistente que vá trabalhar no projeto. Leia este arquivo e, antes de alterar código, consulte os documentos ligados ao sistema em questão.

## Estado atual

- O repositório contém protótipos HTML independentes. A V10 (`prototipos/v10-pixel-mini.html`) é o protótipo 2D jogável mais recente listado no README.
- A V10 usa Canvas 2D em resolução interna de 320×180, com movimento, mapa, câmera, cenário noturno e a ult. Ela ainda não implementa inimigos nem combate com mouse.
- O fundo da V10 cria 70 estrelas com posições e fases aleatórias ao iniciar. O brilho já varia com o tempo; as posições não são persistentes entre carregamentos.
- O README e `docs/01-visao.md` também descrevem um jogo 3D e apontam Godot 4 como destino. A relação entre esse plano e a linha atual do protótipo 2D ainda precisa ser decidida. Não presuma que uma dessas direções substituiu a outra.
- Há issues no GitHub para documentar a V10, modularizar o jogo, separar câmera/viewport e planejar multiplayer. Consulte-as antes de iniciar trabalho relacionado.

## Como manter o contexto útil

- Trate itens marcados como **proposta** ou **em aberto** como ideias, não como decisões aprovadas.
- Ao confirmar uma decisão com o usuário, atualize o documento correspondente e registre brevemente a razão quando ela afetar arquitetura ou controles.
- Ao implementar uma mecânica, atualize a documentação para distinguir o comportamento implementado do plano futuro.
- Preserve os protótipos anteriores como referências; não os descreva como equivalentes à V10.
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
