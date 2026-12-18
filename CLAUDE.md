# Contexto de trabalho para o Claude

Leia `docs/00-contexto-compartilhado.md` primeiro e depois o documento do sistema que pretende alterar. Este arquivo resume o estado mais recente; os documentos em `docs/` são a referência detalhada.

## Estado agora

- A fatia jogável atual é `prototipos/v12-mapa-sertao.html`. Preserve V10 e V11 como referências paralelas; não apague nem substitua versões sem pedido explícito.
- O mapa V12 tem cinco telas, câmera lateral, cenário de sertão noturno, carnaúbas, túnel ao fundo, pulo, combate com mouse, sons e música opcional.
- O commit mais recente é `de548b0` (`Add charged multi-pass ultimate to V12`). A ultimate ainda aguarda validação jogando no navegador.
- Issue de playtest: [#8 — Validar ultimate carregável da V12 no gameplay](https://github.com/FabricioPatrocinio/pajau-corte-do-tempo/issues/8). Use o checklist da issue para registrar o feedback do jogador.

## Ultimate V12: decisão e implementação

- Segurar **R** concentra; soltar executa. A mira acompanha o cursor e é travada ao soltar.
- Carga abaixo de 0,68 s: nível 1, duas passagens. De 0,68 s até antes de 1,30 s: nível 2, quatro passagens. A partir de 1,30 s: nível 3, seis passagens.
- Pajau alterna passagens pela linha da mira, avançando e voltando. Se houver inimigo alinhado dentro do alcance, atravessa esse alvo; caso contrário, percorre uma distância fixa.
- Cada passagem tem duração aproximada de 0,42 s e pausa de impacto de 0,15 s. A execução escurece a tela e desenha rastros finos.
- O cenário, inimigos e céu congelam durante a carga e a execução. Ao concluir, Pajau retorna exatamente às coordenadas de início.
- HUD indica nível e contagem. Recarga atual: 3,2 s.
- Detalhes técnicos e pontos de refinamento: `docs/04-ult.md`. Controles e combate: `docs/03-combate.md`.

## Próxima sessão de trabalho

1. Pedir ao usuário para jogar a V12 e observar: duração da carga, clareza dos níveis, direção do movimento em mira diagonal, leitura de ida/volta, sensação do hit-stop e retorno ao ponto inicial.
2. Ajustar a ultimate a partir desse feedback. Não mudar controles ou duração dos níveis sem registrar a decisão nos documentos.
3. Conferir também se os ataques esquerdo/direito ficam suficientemente separados e se o pulo funciona no navegador.
4. Continuar em fatias pequenas, deixar cada resultado pronto para o usuário validar e registrar mudanças em `docs/03-combate.md`, `docs/04-ult.md` e `docs/00-contexto-compartilhado.md`.

## Direção do projeto e colaboração

- O usuário está alternando entre Codex e Claude e quer que ambos compartilhem este repositório como fonte de contexto, reduzindo repetição e custo.
- Prefira alterações pequenas, reversíveis e fáceis de testar; preserve arquivos e assets do usuário que já existam no workspace.
- Após concluir uma fatia, faça commit e push para `origin/main`, conforme pedido do usuário, e anote o hash/estado no contexto quando isso ajudar a próxima sessão.
- Não afirme que a jogabilidade foi validada sem executar e observar o jogo. Até agora, as alterações recentes não foram testadas no navegador.
- O usuário valoriza arte e detalhes, mas quer implementar uma coisa de cada vez para poder jogar e dar feedback.

## Ideias a considerar depois do teste

- Efeito visual de concentração escalonado por nível (marcas/brasas orbitando e som de carga progressivo), sem cobrir personagens.
- Diferenciar cada passagem com rastro que some rápido; manter a lâmina estreita, metálica e legível, sem clarão largo.
- Considerar hit-stop mais forte no corte fatal e mais leve nos demais, se a sequência ficar longa nos níveis 2 e 3.
- Revisar colisões e limites do mapa para a trajetória nunca atravessar paredes ou encerrar fora da área jogável.
- Manter a música provisória substituível pela guitarra original do usuário quando estiver pronta.

