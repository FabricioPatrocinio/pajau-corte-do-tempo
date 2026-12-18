# Pajau: Corte do Tempo

Jogo de ação com espada, open source, feito em live no canal Pajau.

O protagonista é o Pajau. Um corte dele congela o tempo. O estilo mistura a pegada de Final Fantasy, Devil May Cry, Onimusha e jogos de luta em arena de anime, mas o personagem, os nomes e o visual são 100% próprios.

## Documentação

Comece por [Contexto compartilhado](docs/00-contexto-compartilhado.md) para entender o estado atual, as decisões e como retomar o trabalho.

1. [Visão geral](docs/01-visao.md)
2. [Personagem](docs/02-personagem.md)
3. [Combate e animação](docs/03-combate.md)
4. [Ult: Corte do Tempo](docs/04-ult.md)
5. [Ideias em aberto](docs/05-ideias-abertas.md)
6. [Mecânicas centrais e controles](docs/06-mecanicas-e-controles.md)
7. [Multiplayer e interação entre ults](docs/07-multiplayer-e-ults.md)
8. [Ciclo do céu, túnel, bioma e inimigos](docs/08-ceu-tunel-bioma-inimigos.md)
9. [Referências de personagem e inimigo](docs/09-personagem-inimigo-assets.md)
10. [Plano da primeira fatia jogável](docs/10-plano-primeira-fatia.md)
11. [Plano da primeira área do mapa](docs/11-mapa-primeira-area.md)
12. [Base do jogo: arquivos, decisões e próximos passos](docs/12-jogo-base.md)
13. [História](docs/13-historia.md)

## Jogar

Abra [jogo/index.html](jogo/index.html) no navegador. É a versão atual.

## Protótipos de referência

Abra no navegador:

- [prototipos/v11-personagem-sombra.html](prototipos/v11-personagem-sombra.html): teste novo com o Martial Hero e o Shadow Monster reais; movimento, pulo, combo no clique esquerdo, lâmina no clique direito e ult com R.
- [prototipos/v12-mapa-sertao.html](prototipos/v12-mapa-sertao.html): primeira área jogável do sertão em cinco telas de percurso, com câmera lateral, carnaúbas, túnel distante, layout que ocupa a janela e botão/atalho F para fullscreen.
- [prototipos/v10-pixel-mini.html](prototipos/v10-pixel-mini.html): referência jogável de movimento, combate, câmera, ciclo do céu e atmosfera do sertão.

As versões anteriores V5–V9 foram retiradas da pasta ativa para simplificar o projeto; continuam recuperáveis pelo histórico do Git. A V11 é um teste visual em HTML para validar os sprites antes da próxima etapa de engine. A visão de longo prazo ainda precisa decidir entre 2D e 3D.

## Licença

Definir a licença do código do jogo. Assets de terceiros mantêm as licenças próprias, que devem ser registradas por arquivo ou pacote; não presumir que a licença do código também cobre essas artes.
