# Plano: capítulo 1 no navegador (2026-12-19)

**Começar por aqui quando o usuário chamar.** Decisão dele: lançar no navegador (itch.io e GitHub) e divulgar. Só o capítulo 1. Nada pago.

## Régua de qualidade

`assets/personagens/pajau3/referencia.png`. Retorno dele: "feio demais, poucos frames, longe da referência". Antes de mostrar qualquer coisa, pôr a foto do jogo **ao lado da prancha, no mesmo tamanho**. Se parecer pior, não mostrar: refazer.

## Por que está longe da prancha

1. **Metade do detalhe se perde.** Na prancha ele tem 223 pontos de altura; o jogo reduz para 114 (`K=114/223`) e a câmera da abertura estica.
2. **Boneco de recortes.** São só 5 poses de origem; as outras nascem girando peças rígidas. Mais quadros não criam desenho novo: casaco, cabelo e dobras continuam duros.
3. **Luz e lama** apagam o contraste da arte.

## Etapa 1: o Pajau igual à prancha (nada mais antes disso)

- [ ] **Teste A, arte nova no PC dele, de graça.** Ver se uma IA de imagem local roda na AMD RX 6600 por Vulkan (candidato a conferir: stable-diffusion.cpp), usando a prancha como referência e os esqueletos de `movimentos.json` como pose. Conferir antes: licença do modelo para venda, tamanho, e o disco (6,6 GB livres em 2026-12-19). Pedir o "pode" dele antes de baixar e rodar programa. Limite: uma sessão. Sem rosto e roupa iguais entre quadros, descartar.
- [ ] **Teste B, reserva.** Ele gera na IA que fez a prancha, uma imagem por vez, 4 poses por imagem, de perfil, fundo verde, sem espada. Pedido pronto abaixo.
- [ ] **Teste C, sem arte nova.** Peças em malha que dobra (casaco, cabelo, joelho, cotovelo) em vez de recorte rígido, com os movimentos CC0 de `pajau_movido.py`. Ver Bone 2D (MIT) antes de escrever do zero.
- [ ] Comparar os testes num golpe só, animado, e **ele escolhe**.
- [ ] Full HD: `DP=4` (1920x1080) e `K=1`. Com 57 unidades de altura, o Pajau fica com 228 pontos, quase o tamanho exato da prancha. Medir o tempo por quadro; meta abaixo de 12 ms.
- [ ] Poses, nesta ordem: parado, correr, combo de 3, tomar golpe, defender, pular, rastejar, levantar, lavar, morrer.

**Pronto quando:** 10 segundos de vídeo dele correndo e batendo parecerem a prancha em movimento, para o usuário.

## Etapa 2: a cena

- [ ] Abertura em Full HD: céu e campo sem pontilhado, chão sem a faixa preta que ocupa um quarto da tela. Céus CC0 do Poly Haven como base de cor e luz.
- [ ] Luz do sol na borda do Pajau, sem tapar a roupa. Lama só em manchas.
- [ ] Casa e igreja no mesmo nível.

## Etapa 3: inimigos e Luzeiro

- [ ] Um inimigo comum por vez, no método escolhido na etapa 1. Movimentos `Zombie_*` já extraídos.
- [ ] Luzeiro redesenhado, pesado, com vibração.

## Etapa 4: publicar

- [ ] Trocar todo som sem licença registrada (`assets/audio/README.md`). **Bloqueia a publicação, mesmo grátis.** Declarar o uso de IA na arte.
- [ ] Fim do capítulo 1 com gancho; capítulos 2 a 5 fora do pacote público, guardados no projeto.
- [ ] Aviso de "jogue no computador"; Chrome, Firefox, teclado e controle.
- [ ] Publicação automática pelo GitHub Actions a cada versão. O usuário é dev backend de pagamentos e programa em várias linguagens: revisa a arquitetura, o salvamento e essa parte.
- [ ] Cinco amigos jogam sem explicação; corrigir onde travarem.
- [ ] itch.io, GitHub e 3 vídeos curtos: túmulo, espada com o pano, Luzeiro.

## Pedido pronto para a IA que fez a prancha (Teste B)

Anexar `referencia.png` e colar:

> Use a imagem anexada como referência exata do personagem: mesmo rosto, cabelo, casaco rasgado, camisa, botas e mesmo estilo de pixel art. Crie UMA imagem larga com 4 poses do MESMO personagem, lado a lado, de perfil, virado para a direita, do mesmo tamanho, pés na mesma linha: 1. preparando o golpe, corpo para trás, as duas mãos acima do ombro; 2. meio do corte, passo longo, braços esticados para a frente; 3. fim do corte, corpo baixo, braços para baixo e para trás; 4. voltando à postura, joelhos dobrados, mãos na cintura. Sem espada: mãos fechadas, como se segurassem um cabo. Corpo inteiro, espaço vazio entre as poses. Fundo liso verde puro (#00FF00). Sem cenário, sombra, texto ou efeitos.
