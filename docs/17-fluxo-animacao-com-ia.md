# Fluxo de animação com Claude e Codex

Pesquisa e protótipo técnico feitos pelo **Codex**, em 2026-12-19, a pedido do usuário. A ideia é compartilhar ferramentas e arquivos nativos entre assistentes, sem reescrever o jogo antes de provar que isso melhora o personagem.

**Status atualizado após o retorno do usuário:** o protótipo OpenBone moveu uma única pose como malha e não foi aprovado para animar o corpo. Não continuar a trilha de deformação. A direção atual, com frames completos e revisão de detalhes, está em [docs/18-animacao-por-frames.md](18-animacao-por-frames.md).

## Pesquisa inicial (experimento encerrado)

OpenBone pareceu útil para compartilhar rigs e editar pelo MCP, mantendo `jogo/` em Canvas 2D. O teste confirmou que exporta GIF, quadros, página web e sprite sheet. Mas o corpo era uma pose única dobrada numa malha; isso não desenha novas mãos, rosto, peito ou roupa. O teste está arquivado e **não é o método de animação escolhido**. Consulte o [repositório OpenBone](https://github.com/UXCentury/open-bone) e os [guias antigos de MCP](https://openbone.io/reference/mcp/) e [exportação](https://openbone.io/guides/exporting/) se um dia houver motivo para reabrir esse experimento.

O OpenBone é a hipótese de trabalho, ainda não uma escolha definitiva. O [Bone 2D](https://github.com/iamgatz/Bone-2D), já citado no `docs/16-plano-lancamento.md`, continua como alternativa para comparação.

## Protótipo do Pajau

Pasta: [`ferramentas/esbocos/pajau-rig-openbone/`](../ferramentas/esbocos/pajau-rig-openbone/)

- `pajau.obone`: projeto editável do OpenBone, isolado do jogo.
- `assets/pajau-em-pe.png`: pose recortada da prancha aprovada. O script tira um componente desconectado de 100 pixels que vinha junto no recorte; não redesenha o personagem.
- `parado-cansado.gif`: ciclo sutil de respiração, com 4 ossos e malha de 153 vértices.
- `parado-cansado-spritesheet.zip`: sprite sheet genérico, JSON e metadados; 36 quadros a 24 fps.
- `parado-cansado.html`: página independente exportada e aberta no Chrome.
- `comparacao.png`: prancha, sprite atual do jogo ampliado por vizinho mais próximo e quadro do protótipo, todos com 224 pixels de altura. A linha de chão foi removida para não cruzar as solas; o painel deixa margem visível sob os sapatos.
- `prepara_prototipo.py`: refaz o recorte e a comparação a partir dos arquivos do jogo e do GIF.

O projeto passou pela validação do OpenBone sem avisos. A página exportada abriu no Chrome e não apresentou erro de JavaScript. O teste mostra que dá para criar, revisar e exportar uma animação fora do jogo e levar os quadros para o Canvas atual. **Não** prova que a malha preserva o desenho numa luta: este protótipo usa uma pose parada inteira como uma imagem só, e o movimento não acrescenta novas poses desenhadas. Nada foi integrado a `jogo/`.

## Estado

Este material registra um teste técnico anterior, não uma etapa a continuar. O usuário pediu quadros com poses completas; o processo e o empacotador reutilizável estão em [docs/18-animacao-por-frames.md](18-animacao-por-frames.md). Não carregar o MCP do OpenBone na sessão normal de Claude ou Codex.

## Teste 3D a partir da prancha (Claude, 2026-12-23): reprovado

Ideia: fazer como Dead Cells, com modelo 3D animado e fotografado em pixel art. O modelo foi gerado da vista de frente da prancha com TripoSR (aberto, roda no processador; a placa AMD não roda as IAs melhores) e fotografado no Blender 5.3 (`~/ferramentas-3d`, fora do projeto).
Resultado: o formato geral saiu (casaco, pano, pernas), mas sem rosto e sem mãos, e as pernas grudadas num bloco (a sombra entre elas virou corpo). No tamanho do jogo ficou muito pior que a prancha. Não dá para animar. TripoSR foi apagado; o Blender ficou.
Motivo principal: a entrada é uma figura pequena de pixel art, vista só de frente. Para o 3D servir, precisaria de um modelo melhor (online, enviando a prancha a terceiros, só com autorização do usuário) ou de vistas limpas de frente, lado e costas em tamanho grande.

## Teste com IA de imagem local (2026-12-23): reprovado

SD 1.5 + IP-Adapter, img2img sobre os 24 quadros de corrida, rodando na RX 6600 (venv em `~/ferramentas-3d`, fora do repositório). Gerar do zero com ControlNet saiu genérico e deformado. Redesenhar por cima dos quadros do jogo deu mais detalhe na imagem ampliada, mas no tamanho real do jogo saiu pior que o quadro atual: rosto borrado, borda cinza, detalhes que mudam de um quadro para outro. Nada foi integrado. Os scripts (`exporta.py`, `redesenha.py`, `volta.py`) ficam em `~/ferramentas-3d/scripts`, caso valha tentar de novo com um modelo melhor.
