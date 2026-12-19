# Montador de frames

Uso local, sem IA e sem dependências novas:

```sh
python3 ferramentas/animacao/monta_folha.py \
  ferramentas/esbocos/animacao/pajau/correndo/fontes \
  ferramentas/esbocos/animacao/pajau/correndo/pronto \
  --fps 8
```

Entrada: PNGs numerados em ordem (`quadro-001.png`, `quadro-002.png`...), ou um GIF animado exportado pelo gerador de imagem. Para PNG, todos precisam ter o mesmo tamanho. Preserve o tempo de cada quadro do GIF ou use `--fps 8` para substituir. O fundo deve ser transparente. Não redimensione antes de conferir que os pés e a espada cabem na célula.

Saída: `contato.png` para revisão; `spritesheet.png` e `animacao.json` para o jogo; `revisao.txt` com frames repetidos ou suspeitos. O script não altera nem redesenha os quadros. Corrija qualquer aviso olhando a prancha antes de integrar a animação.
