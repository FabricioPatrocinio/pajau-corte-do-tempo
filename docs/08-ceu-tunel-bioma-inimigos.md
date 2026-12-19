# 8. Ciclo do céu, túnel, bioma e inimigos

> **Histórico**, da época dos protótipos. O estado atual está em [12-jogo-base.md](12-jogo-base.md) e no [índice](00-contexto-compartilhado.md).

Este documento registra uma direção proposta para expandir o protótipo jogável. Os itens abaixo ainda precisam ser experimentados no jogo antes de virarem decisões finais.

## Identidade do sertão piauiense

### Direção confirmada

O cenário deve trazer referências reconhecíveis do Piauí e do sertão, incluindo carnaúbas e capim alto e seco, mantendo o estilo de pixel art e a atmosfera noturna.

### Primeira camada implementada na V10

- As árvores grandes de fundo têm troncos altos e copas palmadas em leque, com cachos de coquinhos escuros.
- Frutos de carnaúba também aparecem no caminho como itens coletáveis: os avermelhados recuperam vida e os violetas recuperam mana.
- O capim seco é menos denso e balança levemente. O chão tem menos pontos de textura e as colinas têm contorno interpolado para reduzir o aspecto serrilhado.
- A câmera enquadra o Pajau um pouco mais abaixo para deixar menos chão ocupando a tela. As carnaúbas da V10 ganharam tronco contínuo com pequenas irregularidades e frondes com folíolos.
- Os frutos coletáveis são entidades de jogo; árvores e capim de fundo continuam sem colisão.

## Extensão do cenário

### Implementado na V10

- O percurso passou de 80 para 240 colunas: a área original permanece no começo, seguida por duas áreas novas com plataformas elevadas, vales curtos e pontos de descanso.
- A antiga parede no fim do mapa inicial foi removida para permitir seguir andando pelo cenário ampliado.
- Carnaúbas, capim, frutos e bonecos de treino se distribuem também pelas áreas novas.
- A câmera continua seguindo o Pajau; o mundo mais comprido dá espaço para explorar e testar o combate em movimento.

### Polimento do céu e do fundo implementado

- O gradiente do céu agora tem mais faixas de cor interpoladas e um brilho quente no horizonte durante o amanhecer.
- As nuvens têm mais variação de tamanho, camadas de luz e sombra, movimento e cores que acompanham a hora do dia.
- Estrelas brilhantes cintilam com pequenos halos; lua e sol têm brilho próprio.
- As colinas distantes mudam de tom com a luz do céu e receberam pequenas marcas de relevo.

## Céu em movimento

### Ideia

O céu muda com o passar do tempo: estrelas em lugares fixos cintilam, nuvens passam, a lua aparece e o sol nasce. A mudança deve ser visível e gradual, preservando a atmosfera de noite do sertão.

### Estado implementado na V10

- O fundo noturno já tem lua e estrelas.
- As 48 estrelas usam uma semente fixa e mantêm suas posições entre execuções; nas maiores, pixels individuais apagam e reacendem em fases diferentes para sugerir pequenas brasas.
- Nuvens passam lentamente e o céu percorre noite, amanhecer, dia e entardecer em um ciclo com durações definidas abaixo.
- A lua se põe e o sol nasce durante a transição. A ult ainda influencia a altura da lua.
- Ainda não há túnel acionado pelo nascer do sol nem bioma subterrâneo.

### Duração definida do ciclo

- Um ciclo completo dura 8 minutos: 3 minutos de noite, 1 minuto de amanhecer, 3 minutos de dia e 1 minuto de entardecer.
- Durante os trechos de noite e dia, a paleta fica estável. A mistura de cores ocorre apenas durante amanhecer e entardecer.
- O ciclo pausa enquanto a ultimate congela o tempo.

### Proposta de validação

1. Validar visualmente o ritmo do céu e ajustar a duração se necessário.
2. Testar se as nuvens e a luz do amanhecer preservam a leitura do cenário e do personagem.
3. Decidir se a lua e o sol pertencem ao ciclo do cenário, à progressão da fase, ou aos dois.

## Túnel e novo bioma

### Ideia

Quando o sol aparecer, o jogador encontra uma entrada e segue por um túnel subterrâneo até um bioma novo. O túnel pode funcionar como transição e introduzir a atmosfera do lugar seguinte.

### Em aberto

- O nascer do sol abre a passagem automaticamente ou sinaliza que ela está disponível?
- O túnel é uma área jogável curta, uma transição narrativa ou ambas?
- Qual é a identidade visual e a mecânica principal do bioma subterrâneo?
- A passagem ocorre na mesma sessão ou entre etapas/fases?

### Primeiro recorte jogável sugerido

Próxima implementação proposta: validar um trecho curto — perceber a mudança do céu, localizar a entrada, atravessar o túnel e chegar a uma pequena área subterrânea. Evitar construir uma fase extensa antes de testar esse fluxo.

## Combate e controles com mouse

### Direção confirmada

Combinar um combo de perto com um corte de espada à distância. O botão esquerdo encadeia quatro golpes próximos; o direito dispara um corte de energia em linha reta, mirando pelo cursor. R ativa a ultimate mirando na direção do cursor.

### Decisões a testar

- Se os ataques também terão entradas no teclado ou controle.
- Alcance, velocidade, custo e recuperação de cada ataque.
- Se o corte à distância pode ser carregado ou terá variações.
- Como o corte interage com inimigos e cenário.

A V10 recebe esses controles em um recorte simples para testar resposta e legibilidade antes de adicionar combos ou recursos avançados.

### Primeiro teste implementado na V10

- Botão esquerdo: sequência de quatro cortes próximos, com animação, alcance e ritmo próprios; novos cliques encadeiam o próximo golpe.
- Botão direito: lâmina de energia em rajada, lançada na direção do cursor, com rastros de movimento, intervalo entre disparos e colisão com o cenário.
- Inimigo de teste: sombra de silhueta escura e olhos roxos, com quatro pontos de vida e reaparecimento após ser derrotada.
- O inimigo fica parado neste primeiro recorte; a etapa valida controle, alcance, leitura do acerto e feedback visual antes de adicionar comportamento de combate.
- A ultimate em R captura a direção do cursor ao ser ativada. A cena escurece durante o congelamento e o corte aparece como uma lâmina estreita, não como um feixe de luz. O alcance é 112 unidades, com faixa de acerto de 4,5 unidades para cada lado da mira.
- O corte à distância do botão direito também aparece como uma lâmina curta e pontuda, com corpo escuro e fio metálico claro, em vez de uma esfera.
- A lâmina à distância percorre uma trajetória reta em alta velocidade e deixa rastros estreitos para comunicar a rajada e o corte.
- As barras de vida e mana da V10 foram reduzidas e têm largura igual. A mana alimenta a ultimate.
- O contato com a sombra causa dano e empurrão. Frutos de vida restauram 28% da barra e frutos de mana restauram 32%; ambos reaparecem após 15 segundos.

O ritmo visual busca a ação estilosa das referências já discutidas, com animações próprias para o Pajau. O protótipo não replica movimentos ou efeitos específicos de outros jogos.

## Inimigos de sombra

### Direção visual

Os primeiros inimigos podem ser sombras negras e simples, apropriadas para validar o combate. Mesmo com uma paleta escura, cada tipo precisa ter uma silhueta e uma antecipação de ataque reconhecíveis. Detalhes discretos — olhos, fissuras ou bordas luminosas — podem ajudar a ler direção, estado e perigo sem deixar de parecer sombra.

### Protótipo inicial sugerido

Começar com um inimigo de teste que se aproxima e executa um ataque claramente anunciado. Validar detecção de acerto, reação ao golpe, dano e derrota. Só então variar comportamento e aparência.

### Critérios de validação

- É possível entender quando o inimigo está ocioso, avançando, atacando, recebendo golpe e derrotado.
- O jogador percebe o alcance e o momento do ataque inimigo.
- O combo próximo e o corte à distância acertam de forma consistente e fácil de compreender.
- Efeitos e brilhos não escondem a silhueta nem o Pajau.

## Próximas decisões

1. Confirmar o mapeamento dos botões e as entradas equivalentes de teclado/controle.
2. Escolher se o ciclo de céu é contínuo ou um evento de progressão.
3. Definir o conceito visual e a mecânica central do bioma subterrâneo.
4. Implementar um recorte pequeno com um inimigo de sombra para validar o combate.
