# Animação por frames de verdade

Direção atual do usuário, 2026-12-19: o Pajau e os inimigos precisam mudar de pose de verdade. Mãos, peito, rosto, cabelo e roupa não podem ficar congelados enquanto a figura inteira se estica. Não aprovar malha que deforme uma única imagem como animação final.

## Decisão de trabalho

- **A IA desenha quadros completos** usando a prancha aprovada como referência. Cada quadro tem mudanças intencionais de pose no corpo, nas mãos, no rosto e na roupa.
- **O jogo atual continua em Canvas 2D.** Uma folha de sprites com quadros completos já funciona nele; trocar de engine não cria arte nem melhora a consistência.
- **LibreSprite** é a bancada grátis para abrir a sequência, comparar quadros com onion skin, corrigir erros pequenos e exportar. O projeto tem timeline e exportação de folhas de sprites; não substitui a IA que gera as poses. [Projeto LibreSprite](https://github.com/LibreSprite/LibreSprite)
- **OpenBone fica fora do caminho principal.** O teste anterior animou uma única pose como malha; ele confirmou a deformação que o usuário não quer. Não fazer mais ciclos de corpo com esse método.

O gargalo é a consistência entre os quadros gerados por IA, não a reprodução no motor. A IA pode deslocar olhos, rosto, cabelo, bainha ou botas entre frames. Por isso todo movimento passa por uma prancha de revisão antes de entrar no jogo.

## Pesquisa de ferramentas

1. **Sprite Fusion** faz a animação diretamente a partir de um sprite, aceita comando por API para Claude/Codex e entrega folha de sprites, prévia e JSON; o guia permite escolher de 2 a 16 frames. É o fluxo mais direto tecnicamente, mas o plano Starter atualmente custa US$ 9/mês e a animação consome créditos. Não usar enquanto a regra do projeto for não pagar. [API oficial](https://www.spritefusion.com/docs/pixel-art-generator/api), [planos e limites](https://www.spritefusion.com/pixel-art-animator).
2. **`sprite-animator`** é MIT e usa Gemini para transformar uma imagem aprovada em uma folha 4×4. O próprio projeto recomenda primeiro confirmar a imagem-base, depois animar, porque o modelo perde semelhança quando precisa redesenhar e animar de uma vez. Depende de chave/API do Gemini; não oferece geração local gratuita por si só. [Código e fluxo](https://github.com/Olafs-World/sprite-animator).
3. **`ai-sprite-animator`** é MIT e converte vídeo de personagem em PNGs, folha e temporização; ancora os pés e denuncia desalinhamentos. O autor avisa que rosto e contorno ainda podem tremular e que alguns quadros precisam de retoque. É uma alternativa de conversão se já tivermos um vídeo gerado, não um animador automático pronto. [Código e limitações](https://github.com/isabellagreco1997/ai-sprite-animator).
4. **`pseudo-pixel`** gera modelo 3D, rig, animações e folhas de sprites e salva o projeto Blender; a instalação descrita requer Blender 5.2, placa NVIDIA RTX 3060 de 12 GB e cerca de 8 GB de pesos do TripoSG. Não serve para a Radeon RX 6600 deste projeto. [Repositório e requisitos](https://github.com/craigrusselltiu/pseudo-pixel).

**Conclusão da pesquisa:** não achei uma opção gratuita, local e pronta que garanta ao mesmo tempo desenho fiel ao Pajau, novas poses detalhadas e uso simples pela equipe. O próximo teste deve usar a ferramenta de imagem que fez a prancha, que o usuário já tem, ou outro gerador a que ele já tenha acesso. Não contratar serviço nem baixar modelos por conta própria. A conversão e a revisão ficam locais e sem custo.

## Fluxo curto para Claude, Codex e usuário

1. Abrir o cartão do personagem e a ação pedida. Para o Pajau, usar `assets/personagens/pajau3/referencia.png` e `docs/14-conceito-pajau.md`. Não pedir ao modelo para inventar outra roupa ou rosto.
2. Pedir **uma ação por vez**, em folha com 6 a 8 poses completas. Descrever os momentos da ação (preparo, contato, continuação, recuperação), a mudança visível de peito/ombro/mãos/cabeça/roupa e o que fica fixo (identidade, escala, linha dos pés, direção da câmera). Fundo transparente ou cor lisa removível; sem cenário.
3. Recortar cada célula para um PNG completo, com tela do mesmo tamanho e sem esticar. Só corrigir a remoção do fundo e o alinhamento; nunca animar empurrando os pixels do corpo inteiro.
4. Rodar `ferramentas/animacao/monta_folha.py` para criar uma folha com JSON, relatório e uma única prancha ampliada. O relatório encontra quadros vazios, repetidos, sem transparência ou com os pés encostando no limite da imagem; não altera os pixels.
5. Revisar a prancha contra a referência, no mesmo tamanho: rosto e roupa continuam sendo Pajau? mãos mudam de posição? peito e ombro respiram ou participam do golpe? botas e espada continuam completas? O movimento se entende sem ler a descrição? Se não, mexer só no quadro ruim e gerar outra prévia.
6. Só depois do aceite integrar os PNGs no Canvas. O Canvas troca quadros conforme o tempo da ação; colisão, dano e física continuam no código atual.

## Pasta e memória para gastar menos tokens

Para cada personagem, o contexto fica em um cartão curto: referência aprovada, formas que não mudam, paleta, proporção, pivô dos pés e expressões. Para cada movimento, só registrar nome, intenção, lista de poses, quantidade de quadros e tempos. Não repetir a história inteira no pedido de arte.

Estrutura de trabalho sugerida:

```text
ferramentas/esbocos/animacao/pajau/
  cartao.md
  correndo/
    pedido.md
    fontes/
      quadro-001.png
      quadro-002.png
      ...
    pronto/
      contato.png
      spritesheet.png
      animacao.json
      revisao.txt
```

Claude e Codex reutilizam o mesmo cartão e os mesmos frames numerados. Cada retorno do usuário vira uma anotação curta no cartão ou no movimento; não é preciso reconstruir o contexto em cada conversa. Uma animação fica em um único commit depois do aceite.

## Limite do primeiro protótipo

Não gerar todos os inimigos nem refazer o motor agora. Primeiro produzir **uma** ação curta do Pajau, revisar os frames com o usuário e medir o resultado. Se rosto, peito, mãos e roupa continuarem estáticos, descartar o método antes de escalar para outros personagens.
