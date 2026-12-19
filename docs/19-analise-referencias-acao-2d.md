# O que estudar em jogos de ação 2D

Pesquisa documental feita em 2026-12-19 para orientar o Pajau. Não é uma análise de código nem uma alegação de que os jogos foram testados nesta sessão. As referências são de ação 2D, mas cada uma tem estrutura própria: metroidvania, roguelite ou fases curtas. O Pajau é uma aventura de ação lateral com espada e capítulos cinematográficos.

## Quatro referências e o que vale observar

### Blasphemous — identidade visual e introdução gradual

The Game Kitchen partiu de mapas simples, organizou o mundo em distritos, zonas e cenas, e iterou o desenho das rotas. O começo mais linear dá espaço para aprender combate e plataforma antes de abrir escolhas de caminho. O estúdio também ajustou uma bifurcação depois de jogadores entrarem sem querer numa rota difícil cedo demais. Isso mostra que cenário e dificuldade precisam guiar o jogador sem placas explicativas demais. [Relato do level designer no Game Developer](https://www.gamedeveloper.com/design/how-i-blasphemous-i-level-design-iterates-on-classic-metroidvanias).

**Para Pajau:** o capítulo 1 pode ensinar cada ação em situação segura antes de combinar inimigos, terreno e pressão. O clima sombrio serve como referência de acabamento; iconografia, arquitetura e folclore de Blasphemous não servem para copiar. O mundo do Pajau segue real e piauiense.

A equipe também contou que foi acrescentando animações ao protagonista enquanto ajustava mecânicas e combate, e que os chefes grandes foram especialmente trabalhosos de animar. A lição para nós não é buscar centenas de quadros: é escolher primeiro as poses que comunicam melhor cada ação e refiná-las junto com o controle. [AMA com os desenvolvedores de Blasphemous](https://www.reddit.com/r/NintendoSwitch/comments/d2af0j/).

### Dead Cells — impacto claro e animação fácil de ajustar

Motion Twin combina congelamento curtíssimo, desaceleração, partículas e som específico para vender o peso do acerto. O artista de animação também descreveu uma produção com poses principais que podiam ser retimadas rapidamente quando o combate mudava. A equipe escolheu esse fluxo para conseguir revisar sem descartar toda a animação. [Feedback de combate em entrevista com a equipe](https://80.lv/articles/interview-with-the-developers-of-dead-cells) e [processo de animação descrito pelo diretor de arte](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-).

**Para Pajau:** reaproveitar a ideia de revisar o tempo das poses junto com o combate. Cada golpe deve ter preparação, contato e recuperação claros; o impacto pode combinar um hit-stop curto, som e reação do alvo. O jogo já tem hit-stop e efeitos. O que falta validar é se a pose de contato e a reação corporal aparecem com nitidez na arte nova. Não copiar o pipeline 3D de Dead Cells: aqui o usuário pediu poses completas desenhadas por IA.

### Hollow Knight — inimigos com comportamento legível e mundo coerente

O material de campanha de Hollow Knight apresentava criaturas pelo modo como caçam, atacam e ocupam o ambiente, não só pela aparência. A equipe também descreve o mundo como guia para conceber áreas e criaturas; a lógica do lugar ajuda a decidir o que existe nele. [História de criação e entrevista da Team Cherry no ACMI](https://www.acmi.net.au/stories-and-ideas/from-ludum-dare-to-pharloom/).

**Para Pajau:** cada inimigo precisa ter uma silhueta reconhecível e uma intenção que o jogador consiga ler: aproximação, aviso, golpe, recuperação. O projeto já registra aviso de ataque e limita quantos inimigos atacam ao mesmo tempo; devemos manter essa clareza ao aumentar a variedade. O cenário real do Piauí também deve explicar a presença de cada criatura e objeto.

### Katana ZERO — contraste entre ação e silêncio

Justin Stander descreveu o contraste entre missões violentas e momentos narrativos calmos como parte central da experiência. A história também usa imagem e ação para comunicar, em vez de depender de longos discursos. [Entrevista com o criador na Red Bull](https://www.redbull.com/mea-en/katana-zero-developer-justin-stander-interview).

**Para Pajau:** reservar closes, pausas e falas curtas para momentos de peso — como a ultimate que estamos esboçando — e deixar o restante da luta fluir. O Pajau é sério e calado; o silêncio pode carregar a cena. Evitar parar a ação para explicar o que a imagem já mostra.

## O que fazer no projeto, em ordem

1. **Prioridade atual: uma animação completa do Pajau.** Seguir `docs/18-animacao-por-frames.md`: um movimento, quadros desenhados, revisão em prancha e aprovação antes de integrar. Primeiro verificar se mãos, peito, cabeça, roupa, botas e espada se movem com intenção.
2. **Fechar um ciclo claro de combate para um inimigo.** Confirmar que aviso, ataque, reação e recuperação são identificáveis em resolução real e jogando só no controle.
3. **Ajustar o pacote de impacto por golpe.** Pose e momento de contato primeiro; depois combinar hit-stop curto, som característico, recuo e partículas contidas. Usar menos efeito quando ele esconder a leitura da lâmina.
4. **Usar cenas cinematográficas com parcimônia.** Guardar close e pausa para a história ou para um golpe excepcional. A ideia do rosto seguido do corte continua como conceito visual, não está integrada nem aprovada como mecânica.
5. **Ensinar antes de exigir domínio.** O começo do capítulo deve apresentar as ações uma por vez. Só depois combinar os perigos e aumentar a pressão, mantendo a história lenta como o usuário pediu.

## Filtro para referências futuras

De cada jogo, trazer um princípio observável e testar se ele serve à identidade do Pajau. Não transplantar personagens, poses, mapas, símbolos, paletas completas ou sequências. O padrão de qualidade que interessa é: movimento legível, combate justo, reação convincente, cenário coerente e possibilidade de revisar sem desperdiçar arte.

Esta pesquisa não muda controles, história, direção visual aprovada nem código do jogo. É orientação para escolher a próxima fatia de trabalho.
