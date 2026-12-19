# Plano: capítulo 1 no navegador (2026-12-19)

**Começar por aqui quando o usuário chamar.** Decisão dele: lançar no navegador (itch.io e GitHub) e divulgar. Só o capítulo 1. Nada pago.

## Régua de qualidade

`assets/personagens/pajau3/referencia.png`. Retorno dele: "feio demais, poucos frames, longe da referência". Antes de mostrar qualquer coisa, pôr a foto do jogo **ao lado da prancha, no mesmo tamanho**. Se parecer pior, não mostrar: refazer.

## Por que está longe da prancha

1. **Metade do detalhe se perde.** Na prancha ele tem 223 pontos de altura; o jogo reduz para 114 (`K=114/223`). O zoom de 1,5× da abertura foi removido em 2026-12-19, mas o desenho do personagem ainda tem metade do detalhe.
2. **Boneco de recortes.** Há poucas poses de origem; muitas nascem girando peças rígidas. Mais quadros calculados não criam desenho novo: mão, rosto, peito, casaco e cabelo continuam parados.
3. **Luz e lama** apagam o contraste da arte.

## Etapa 1: o Pajau igual à prancha (nada mais antes disso)

- [ ] **Teste A (prioridade atual):** usar a prancha aprovada na mesma IA que a criou; gerar uma animação curta de 6 a 8 quadros completos para uma ação. Revisar a folha com o usuário antes de pôr no jogo. Processo e critérios em `docs/18-animacao-por-frames.md`.
- [ ] Converter e revisar com `ferramentas/animacao/monta_folha.py`; corrigir somente os quadros que falham. O script não redesenha nem estica os pixels.
- [ ] Se o gerador só produzir vídeo, avaliar o conversor MIT `ai-sprite-animator`; rosto e contorno ainda podem tremular e exigem revisão manual.
- [ ] **Não continuar o teste OpenBone como animação corporal:** ele deformou uma pose única e não trouxe movimento desenhado às mãos, ao rosto ou ao peito.
- [ ] Se uma sessão local for necessária no futuro, reavaliar espaço, suporte à RX 6600 e licença do modelo antes de baixar pesos. O usuário já autorizou trabalho no projeto, mas o limite de não pagar continua valendo.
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

## Pedido-base para a IA que fez a prancha (Teste A)

Anexar `referencia.png` e completar a ação, mantendo um único movimento por geração:

> Preserve o mesmo Pajau da imagem: rosto, cabelo claro, terno preto rasgado, camisa, botas, proporções e estilo. Crie uma folha com 6 quadros completos da ação [DESCREVER A AÇÃO], de perfil, virado para a direita, mesmo tamanho e câmera fixa. Cada quadro precisa mostrar a pose correspondente e mudar de verdade as partes que executam o movimento: rosto e cabeça, ombros e peito, mãos e braços, cabelo e tiras do casaco. Mantenha a linha dos pés estável quando estiver no chão. Sem cenário, sombra, texto, efeitos ou personagem extra. Fundo transparente; se não for possível, verde puro (#00FF00). Espaço regular entre quadros. Não repetir a mesma pose nem simular movimento ampliando ou inclinando a figura inteira.

Não enviar o pedido até substituir `[DESCREVER A AÇÃO]` por momentos concretos e curtos da ação. Para corrida, especificar apoio, passagem e troca das pernas; para golpe, preparo, contato, continuação e recuperação.
