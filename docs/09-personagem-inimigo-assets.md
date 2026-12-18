# 9. Personagem e inimigo: referências de assets

## Decisão para o primeiro teste visual

Usar duas referências gratuitas para avaliar a leitura dos sprites e o fluxo de animação antes de montar o ambiente:

- **Personagem:** [Martial Hero, de LuizMelo](https://luizmelo.itch.io/martial-hero). Pack lateral com idle, corrida, pulo, queda, dois ataques, dano e morte. A página do criador declara CC0, uso comercial permitido e ausência de IA generativa. O cabelo vermelho, roupa escura e espada roxa servem como ponto de partida visual, mas chapéu e proporção da espada ainda divergem do Pajau aprovado.
- **Inimigo:** [Shadow Monster, de Game2rise](https://opengameart.org/content/shadow-monster). A página declara CC0 e inclui corrida, animação chamada “Barking” e ataque; a taxa recomendada é 20 FPS. É a primeira referência para testar o conceito de inimigo-sombra.

O pack do personagem é gratuito com opção de contribuição; escolher a opção de download sem contribuição. A página do inimigo é a fonte original do OpenGameArt. O catálogo e o espelho [zuujis-cc0/opengameart-2d-art-27](https://github.com/zuujis-cc0/opengameart-2d-art-27) facilitam a busca de assets CC0, mas a origem/licença de cada arquivo deve ser mantida junto do asset.

## Limites da escolha

- Esta escolha vale para o **primeiro teste de personagem e inimigo**, não fixa a arte final.
- Manter a identidade já aprovada do Pajau: cabelo prateado longo, casaco azul-noite, cachecol vermelho e espada enorme com perfil de katana e presença de montante. O Martial Hero não substitui esse desenho.
- O inimigo final deve continuar sendo uma sombra negra com silhueta própria e ataques claros. Se o Shadow Monster não funcionar na escala ou animação do protótipo, usar a referência para orientar uma versão original.
- Antes de integrar os arquivos, conferir dimensões, quadros, transparência e alinhamento dos sprites. Preservar os arquivos originais e registrar créditos/licença no projeto.

## Fluxo compartilhado com Claude

1. Ler `docs/00-contexto-compartilhado.md` e este documento.
2. Validar estes dois sprites no jogo antes de planejar o ambiente.
3. Comparar escala e silhueta com as imagens em `assets/inspiracoes/` e com o conceito aprovado em `docs/02-personagem.md`.
4. Registrar no README ou arquivo de créditos as fontes e a licença quando os arquivos forem adicionados.
