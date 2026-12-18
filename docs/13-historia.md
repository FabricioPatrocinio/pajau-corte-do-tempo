# 13. História

## Definido pelo usuário

- Um rapaz morto ressurge no próprio túmulo, encontra uma espada estilosa, pega e pergunta "O que estou fazendo aqui?".
- O começo não tem inimigos: serve para aprender a mecânica e interagir com árvores e ambiente.
- Os primeiros monstros aparecem perto de uma igreja, e a trama se desenrola a partir daí.
- Núcleo: apocalipse. O mundo está um caos, e as pessoas se escondem e fogem das bestas.
- Ele acorda para o caos, atormentado por não saber. Sente uma dor que é a falta de quem amou e da vida normal que tinha. Aos poucos, não sabe o que se tornou.
- **O pano vermelho é da amada dele.** Antes de sumir, ela visitava o túmulo e deixou o pano lá. Ele descobre isso aos poucos, ao longo do jogo.
- Pegar a espada chama raios.
- **Os chefes caem do céu como cometas**, em cenas bem cinematográficas.
- **Espantalhos guardam amuletos** que aumentam a vida ou os cortes da ult. As lascas da lua são proposta: pedaços que caíram quando ela foi cortada.
- O protagonista foi enterrado de roupa social; com a espada, as coisas começam a fazer sentido.

## Capítulo 1 implementado (falas e detalhes são proposta do Claude, ajustar com o usuário)

1. **Cova sem dono:** chuva leve, neblina e raios. O chão se abre, ele sai da cova de terno e cai de joelhos: "Dói. Mas não é no corpo." A lápide tem o nome dele. Um pano vermelho está preso nela; o vento o leva até o pescoço dele. "Esse pano... ainda tem o cheiro de alguém." Ao pegar a espada, três raios descem.
2. **Carnaubal:** treino com espantalhos, árvores para escalar, dicas que somem ao serem cumpridas.
3. **Casa de taipa:** uma voz atrás da porta avisa que as bestas seguem a luz e que todos correram para a igreja.
4. **Igreja do Último Sino:** primeira luta, com barreira de sombras. Depois, um senhor velho (decisão do usuário) reconhece o rosto: "Eu mesmo te enterrei, três dias atrás." Ele reconhece o pano: "Então ela foi te ver. Antes de sumir."
5. **Estrada da Fuga:** pertences largados, mais bestas. Ele reconhece o corte na lua.
6. **Boca do Tempo:** abre quando a estrada fica limpa. O pano muda de lado e puxa para dentro. Do outro lado, alguém chama o nome dele.

**Lembranças que escapam** (a tela pulsa com a dor): o cheiro de café sem saber quem fazia; não sentir frio nem fome, só falta; alguém que o esperava em casa e não tem rosto; "O que foi que eu virei?"

Quatro relatos de fugitivos ficam em lugares altos. O último diz: "Vi um homem cortar a lua."

## Pistas sobre a amada (proposta, soltar devagar)

| Quando | O que ele descobre |
|---|---|
| Cova | O pano tem um cheiro que ele conhece, sem saber de quem |
| Topo das árvores | Alguém de vermelho na pedra distante, que some no relâmpago |
| Igreja | Uma mulher visitou o túmulo e depois sumiu |
| Boca do Tempo | O pano puxa para dentro: ela passou por ali |
| Capítulo 2 | O nome dela |
| Capítulo 3 | Por que ela sumiu, e se foi ela quem o acordou |

## Chegada dos chefes (ideia do usuário; implementado com o Luzeiro em `chefe.js`, falas são proposta)

Cerca de 9 s, com qualquer tecla pulando depois da primeira vez:

1. **Silêncio.** Música, chuva e grilos param. Uma estrela do céu fica mais forte que as outras.
2. **Ela se mexe.** A câmera recua (`visao`), o céu clareia e as sombras do chão giram com a luz. O capim deita para longe.
3. **Queda.** Um risco de fogo corta a lua. O som só chega depois, como no trovão.
4. **Impacto.** Tela branca por um instante, silêncio, e então o estrondo com eco. Cratera, terra no ar, ondas no capim.
5. **Ele se levanta.** Na fumaça, primeiro o sorriso branco, depois as espadas em brasa acendendo uma a uma. Pajau não recua: só põe a mão na espada.
6. **Nome do chefe** na tela e a luta começa. A cratera fica no mapa.

Visual, a partir das referências do usuário: figura angular, alta, de membros longos, quase só silhueta, com sorriso branco e espadas em brasa flutuando em volta.

Ligação com a história: os chefes podem cair **do corte na lua**. Cada queda lembra que foi Pajau quem abriu aquilo.

## Mistério proposto para a sequência

Foi o próprio Pajau quem cortou a lua e parou a noite, antes de morrer. A espada guarda o que ele esqueceu. As bestas saem da fenda que o corte abriu. A dúvida que move o jogo: ele é a salvação ou a causa?

- **Capítulo 2 (subterrâneo):** quem chama do outro lado? Primeiro chefe, usando defesa perfeita e Corte do Instante.
- **Capítulo 3:** o velho da igreja sabe como ele morreu.
- **Final possível:** desfazer o corte traz o amanhecer, mas ele volta à cova.

O código está em `jogo/js/historia.js`: `GATILHOS`, `DICAS` e `passoHistoria()`. Relatos e frutos ficam em `terreno.js`.
