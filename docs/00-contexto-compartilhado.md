# Contexto compartilhado do projeto

Ponto de entrada para qualquer pessoa ou assistente. Leia este arquivo e depois o documento do assunto que vai mexer. O [CLAUDE.md](../CLAUDE.md) resume as regras e o estado mais recente.

## Estado em 2026-12-19

- **O jogo é `jogo/index.html`**: HTML, Canvas 2D e JavaScript puro, sem build. Tela base de 480×270, 1 metro = 29 pixels.
- **Prontos:** capítulos 1 a 5, cada um com chefe próprio (Luzeiro, Cabriola, Serafim, Fardo, Capataz), salvamento, nota, menus, teclado e controle completos.
- **Falta retorno do usuário jogando:** capítulos 3 a 5, R novo, avanço e dificuldade geral.
- **Depois:** capítulo 6, começando por conversa e esboço. Online é plano futuro ([07](07-multiplayer-e-ults.md)).

## O que ler

| Assunto | Documento |
|---|---|
| Arquivos do código, decisões, capítulos, como testar | [12-jogo-base.md](12-jogo-base.md) |
| História, falas, o que é do usuário e o que é proposta | [13-historia.md](13-historia.md) |
| Golpe do R e seus estágios | [04-ult.md](04-ult.md) (o começo vale sobre o resto) |
| Visual do Pajau | [14-conceito-pajau.md](14-conceito-pajau.md) |
| **Pajau novo, cenário e barra (tarefa atual)** | [15-pajau-novo.md](15-pajau-novo.md) |
| Fluxo de animação compartilhado por Claude e Codex | [17-fluxo-animacao-com-ia.md](17-fluxo-animacao-com-ia.md) |
| **Animação com poses e frames desenhados** | [18-animacao-por-frames.md](18-animacao-por-frames.md) |
| Referências de jogos de ação 2D e lições para o Pajau | [19-analise-referencias-acao-2d.md](19-analise-referencias-acao-2d.md) |
| Issues abertas e ideias | [05-ideias-abertas.md](05-ideias-abertas.md) |
| Online | [07-multiplayer-e-ults.md](07-multiplayer-e-ults.md) |
| Origem de arte e licenças | [09-personagem-inimigo-assets.md](09-personagem-inimigo-assets.md) |

**Só histórico:** 01, 02, 03, 06, 08, 10 e 11 são da época dos protótipos V4 a V12. Quando discordarem do 12, do 13 ou do 14, valem estes. Os protótipos em `prototipos/` não se alteram.

## Como manter útil

- Itens marcados como **proposta** ou **em aberto** não são decisões aprovadas.
- Decisão confirmada pelo usuário: atualize o documento do assunto, com a data.
- Mecânica implementada: diga o que existe e o que ainda é plano.
- Antes de editar, confira o estado do Git e limite a mudança ao combinado.
- Mudou o visual de algo que aparece no README? Refaça a foto em `docs/imagens/`. O README não conta segredos da história.

## Regra do mundo (usuário, 2026-12-19)

O mundo do jogo é igual ao mundo de hoje, sem viajar. Cenário, objetos e roupas têm de existir na vida real, com detalhe caprichado (desgaste, sujeira, mato, ferrugem). De fantástico, só os demônios e o poder do Pajau. Vale para qualquer arte, pacote ou prancha nova: nada de caveira em árvore, chão de ossos ou castelo gótico.

Lugar (usuário, 2026-12-19): Piauí, em alguma cidade, sem nome inventado nem caricatura. Campo limpo e aberto, árvores de lá (carnaúba, cajueiro), morro baixo de topo reto. Inspiração, não cópia exata.
