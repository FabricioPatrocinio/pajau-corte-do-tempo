# 9. Personagem e inimigo: referências de assets

## Decisão para o primeiro teste visual

Usar duas artes gratuitas para avaliar a leitura dos sprites e o fluxo de animação antes de montar o ambiente. Os arquivos originais já foram baixados e estão nas pastas indicadas abaixo:

- **Personagem:** [Martial Hero, de LuizMelo](https://luizmelo.itch.io/martial-hero). Pack lateral com idle, corrida, pulo, queda, dois ataques, dano e morte. A cópia pré-fatiada veio de [gengen1988/unity-martial-hero](https://github.com/gengen1988/unity-martial-hero), cujo arquivo de licença declara CC0, uso comercial e não comercial. Os PNGs estão em `assets/personagens/martial-hero/`.
- **Inimigo:** [Shadow Monster, de Game2rise](https://opengameart.org/content/shadow-monster). A página declara CC0 e inclui corrida, animação chamada “Barking” e ataque; a taxa recomendada é 20 FPS. Os quadros originais estão em `assets/inimigos/shadow-monster/`.

O pack do personagem é gratuito com opção de contribuição; a cópia usada veio do repositório GitHub acima. A página do inimigo é a fonte original do OpenGameArt. Os dois arquivos de origem e licenças foram preservados perto das artes.

## Limites da escolha

- Esta escolha vale para o **primeiro teste de personagem e inimigo**, não fixa a arte final.
- Manter a identidade já aprovada do Pajau: cabelo prateado longo, casaco azul-noite, cachecol vermelho e espada enorme com perfil de katana e presença de montante. O Martial Hero não substitui esse desenho.
- O inimigo final deve continuar sendo uma sombra negra com silhueta própria e ataques claros. Se o Shadow Monster não funcionar na escala ou animação do protótipo, usar a referência para orientar uma versão original.
- Antes de integrar os arquivos, conferir dimensões, quadros, transparência e alinhamento dos sprites. Preservar os arquivos originais e registrar créditos/licença no projeto.

## Fluxo compartilhado com Claude

1. Ler `docs/00-contexto-compartilhado.md` e este documento.
2. Validar estes dois sprites no jogo antes de planejar o ambiente.
3. Comparar escala e silhueta com as imagens em `assets/inspiracoes/` e com o conceito aprovado em `docs/02-personagem.md`.
4. Manter os arquivos `SOURCE.md` e `LICENSE.txt` junto das artes e registrar as fontes nos créditos do jogo final.
