# 6. Mecânicas centrais e controles

Referência de sensação: jogos de luta em arena 3D estilo anime (como o de Bleach), com mecânicas próprias.

## Espada embainhada e saque que para o tempo

- Todo personagem começa com a espada embainhada.
- Um botão de saque (a definir) saca a espada e deixa pronto pro confronto.
- O saque em si para o tempo por um instante (congelada curta), mais fraca e mais curta que a ult.
- O saque tem cooldown. Cada personagem tem um cooldown padrão próprio.
- Valores iniciais (ajustar jogando): congelada de 0,5 s e cooldown de 8 s.
- Ao sacar, sai uma energia (efeito a definir).

## Ults

- Entrada com R2 + botão (ex.: R2 + Quadrado, R2 + Triângulo).
- Cada personagem tem ults diferentes, todas bem estilosas.
- Ult do Pajau: Corte do Tempo (ver [04-ult.md](04-ult.md)).

## Movimento

Ritmo: mais rápido e animado que o Onimusha (que é parado demais), sem virar exagero. Nem cansativo, nem entediante.

- Resposta imediata: acelera e freia rápido, sem deslizar; virar de direção na hora.
- Corrida como padrão (sem precisar segurar botão), em torno de 7 m/s para um personagem de ~1,8 m (valor inicial).
- Dash curto e rápido (~4 m em 0,2 s) com invencibilidade breve e recuperação curta; serve pra esquiva e pra fechar distância.
- Cancelar o fim dos golpes com dash, pra não ficar preso em animação longa.
- Quicar na parede: correr até a parede, quicar e sair em outra direção.
- Valores iniciais, a ajustar jogando.

## Personagens

- Elenco com vários personagens, cada um com cooldown de saque, combos e ults próprios.
- Protagonista: Pajau.

## Cenário: lagos e pântano

- Buracos do mapa viram lagos de pântano: água escura com reflexo da lua, juncos nas margens, névoa e vaga-lumes.
- Na água: anda mais devagar, afunda devagar, pulo vira braçada; respingo com som.

## Mouse

- Clique esquerdo: golpe com a bainha na direção do cursor. Clique direito: dash pro lado do cursor. Cursor em pixel.

## Interface (HUD)

- Tela limpa: sem painel nem borda, só os elementos flutuando no canto.
- Vida: barra vermelha em forma de lâmina (grossa no cabo, fina na ponta), com guarda dourada e rastro branco do dano.
- Guarda: 4 segmentos inclinados embaixo da vida; mistura de defesa e recarga (dash gasta 1, bloqueio vai gastar, recarrega com o tempo).
- Ult = lua: o ícone vai de lua nova a cheia; a lua do cenário nasce e sobe junto e o céu clareia. Cheia, sem piscar, com um halo suave.
- Medidor de estilo (inspirado na ideia de ranking de estilo de jogos de ação, com nomes e visual nossos): BOM, MASSA, BRABO, ARRETADO, LENDARIO. Sobe com dash, quique na parede, ult (e golpes, quando entrarem) e cai com o tempo parado.

## Controles (rascunho)

Dois estados de luta, com os mesmos dois botões de ataque:

- Embainhada (padrão): Quadrado / Q = golpe rápido com a bainha; Triângulo / E = golpe forte com a bainha.
- Espada sacada: Quadrado / Q = corte rápido; Triângulo / E = combo forte com a espada (pancadas mais pesadas).
- Cada personagem tem seus próprios golpes no Q e no E, nos dois estados.

| Controle | Teclado | Ação |
| --- | --- | --- |
| Quadrado | Q | Ataque rápido (bainha ou espada) |
| Triângulo | E | Ataque forte (bainha ou espada) |
| A definir (proposta: segurar Triângulo / E, ou R1 / F) | A definir | Sacar / guardar (congela 0,5 s, cooldown 8 s) |
| R2 + Quadrado / R2 + Triângulo | A definir | Ults |
| X | Espaço | Pulo (no ar, encostado na parede: quique) |
| Círculo | Shift | Dash |

Obs.: no protótipo v7, Q e E giram a câmera; isso muda quando os ataques entrarem (câmera fica no mouse e no analógico direito).

## Em aberto

- O que acontece se guardar e sacar de novo durante a luta.
- Mapeamento completo do controle e do teclado.
