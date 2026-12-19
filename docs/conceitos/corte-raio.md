# Linha de corte com raio

Estudo visual para a ultimate do Pajau. **No jogo desde 2026-12-19 (Claude), aguardando retorno do usuário:** `jogo/js/rosto.js`, só nos estágios 3 e 4 do R. O corte treme e os raios se revezam; o retrato desliza, o olho brilha uma vez e tudo fecha antes do golpe. Tempo por estágio na tabela `ROSTO` (0 desliga). Retrato gerado por `ferramentas/gerar_rosto.py`.

![Close e gameplay separados pelo corte diagonal](../../ferramentas/esbocos/ultimate-sequencia.png)

## Peça reutilizável

[corte-raio-base.png](../../ferramentas/esbocos/corte-raio-base.png) é uma camada RGBA transparente de 1280 × 720. O gerador fica em `ferramentas/esbocos/ultimate_rosto.py`, na função `gerar_linha_corte(tamanho, inicio, fim)`, para reaplicar o efeito em outros enquadramentos.

- A direção do corte é definida por dois pontos; o estudo atual usa uma diagonal de 45° pelo centro.
- O núcleo branco e fino marca a lâmina. Uma borda violeta e uma aura curta dão leitura sem esconder a cena.
- Quatro ramificações irregulares dão energia ao corte. Elas ficam subordinadas à linha principal.
- O desenho é renderizado em resolução reduzida e ampliado sem suavização, para manter pixels nítidos no jogo.

O close, o corte e a legenda fazem parte de uma proposta visual para revisão. A imagem de referência do personagem não foi redesenhada.
