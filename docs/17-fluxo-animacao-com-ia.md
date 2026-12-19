# Fluxo de animação com Claude e Codex

Pesquisa e protótipo técnico feitos pelo **Codex**, em 2026-12-19, a pedido do usuário. A ideia é compartilhar ferramentas e arquivos nativos entre assistentes, sem reescrever o jogo antes de provar que isso melhora o personagem.

## Recomendação inicial

Testar **OpenBone** como editor de animação, mantendo `jogo/` em Canvas 2D. O editor salva o rig em `.obone`, tem servidor MCP para um agente editar e renderizar o projeto, e permite conectar o editor para acompanhar as mudanças. O código e os runtimes são MIT; o pacote atual oferece filtros `nearest` para pixel art e exporta quadros, GIF, página web e sprite sheet. Consulte [o repositório OpenBone](https://github.com/UXCentury/open-bone), [o guia MCP](https://openbone.io/reference/mcp/) e [o guia de exportação](https://openbone.io/guides/exporting/).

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

## Como continuar com Claude

O `.obone` é o arquivo compartilhado. No OpenBone, abra esse arquivo e conecte o MCP. Para o Claude Code, a configuração documentada pelo projeto é:

```json
{
  "mcpServers": {
    "openbone": {
      "command": "npx",
      "args": [
        "-y",
        "@openbone/mcp",
        "--project",
        "ferramentas/esbocos/pajau-rig-openbone/pajau.obone"
      ]
    }
  }
}
```

Com o editor ligado ao servidor, um assistente pode alterar o mesmo rig, gerar um GIF, validar e exportar. Aponte o Claude para este documento e para `docs/16-plano-lancamento.md`; trabalhem no `.obone` um assistente por vez para evitar sobrescrever mudanças. A ferramenta pode ler e escrever qualquer arquivo acessível ao usuário — `--project` escolhe o projeto aberto, mas não limita o acesso do processo. Por isso a configuração MCP não foi ativada automaticamente no repositório.

## Próximas etapas sugeridas

1. O usuário avalia `comparacao.png` e o GIF; decide se o movimento sutil combina com o Pajau.
2. Se aprovar o fluxo, fazer outro esboço de um golpe desenhado ou uma animação curta de alerta e exportar um sprite sheet.
3. Comparar no mesmo tamanho com a prancha e a animação atual. Rejeitar qualquer deformação que amasse rosto, cabelo, roupa ou espada.
4. Só depois adaptar a saída para o jogo e medir o tempo por quadro. Manter a versão Canvas até o protótipo provar que o runtime do OpenBone oferece uma melhora necessária.
5. Claude e Codex registram suas partes no contexto e fazem um commit pequeno por etapa.
