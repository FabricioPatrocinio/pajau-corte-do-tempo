# Pajau: Corte do Tempo

![Tela de título, com Pajau no cemitério sob uma lua cortada ao meio](docs/imagens/titulo.png)

Jogo de ação 2D em pixel art, com espada, escuridão e sertão. Roda direto no navegador, sem instalar nada. É open source e feito em live no canal Pajau.

## A história

A fumaça tapou o sol e chove cinza. Um homem sai da própria cova, de terno, sem lembrar quem era. Na lápide está o nome dele: Pajau. Preso nela, um pano vermelho com o cheiro de alguém que ele não consegue lembrar, e uma mancha que não é de terra.

As bestas tomaram a estrada, o povo se escondeu nas igrejas e a lua tem um corte no meio.

O começo é lento de propósito. Leia as falas, suba nas árvores e olhe para longe: a história está espalhada pelo caminho.

## Como jogar

1. Baixe o projeto: no GitHub, clique em **Code → Download ZIP** e extraia a pasta.
2. Abra o arquivo `jogo/index.html` com dois cliques. Ele abre no navegador.
3. Aperte qualquer tecla ou botão para começar e **F** para tela cheia.

Dá para jogar com **teclado e mouse** ou com **controle**. Use fone, se puder: o som da tempestade e a música fazem parte do clima.

### Jogando com controle

Ligue o controle por Bluetooth ou cabo, abra o jogo e aperte um botão. Não precisa configurar nada.

Já foi jogado no **Ubuntu** com controle por **Bluetooth**, reconhecido na hora, e também com mouse. Os botões seguem o padrão Xbox e PlayStation, e as dicas na tela mudam conforme o controle.

Se ele não responder, confira se está pareado no sistema, clique na janela do jogo e aperte um botão. O som também só começa depois do primeiro clique ou tecla, por regra do navegador.

### Comandos

| Ação | Teclado e mouse | Xbox | PlayStation |
|---|---|---|---|
| Correr | A / D | Analógico esquerdo ou direcional | Analógico esquerdo ou direcional |
| Andar | C + A / D | Analógico esquerdo de leve | Analógico esquerdo de leve |
| Pular | Espaço | A | ✕ |
| Descer de plataforma | S | Para baixo | Para baixo |
| Combo de espada | J ou clique esquerdo | X | □ |
| Saques à distância | K ou clique direito | Y | △ |
| Corte final | K com o monstro ferido | Y | △ |
| Teleporte | L ou Shift | B ou RB | ○ ou R1 |
| Surgir em cima do inimigo | W + L ou W + Shift | Cima + B | Cima + ○ |
| Defender | Q | LB ou LT | L1 ou L2 |
| Corte do Tempo (segure e solte) | R | RT | R2 |
| Guardar a espada com calma (opcional, depois da luta) | K ou botão direito | Y | Triângulo |
| Revide: ataque na hora em que o tiro inimigo chega, e ataque de novo | J ou clique | X | Quadrado |
| Mirar | Automático ou mouse | Analógico direito, ou automático | Analógico direito, ou automático |
| Pausa e menu | Esc ou P | Start | Options |
| Escolher no menu | W/S ou setas e Enter | Direcional e A (B volta) | Direcional e ✕ (○ volta) |
| Ajuda rápida | H | Select | Share/Create |
| Tela cheia / música | F / M | – | – |

### Opções

No título ou na pausa, em **Opções**: volume de música, efeitos e ambiente; tremor da câmera; vibração do controle (até 150%); clarões suaves; menos partículas; legendas e interface maiores; contraste alto; e troca de teclas. Fica salvo no navegador.

## Dicas de combate

![Pajau cortando uma besta na estrada](docs/imagens/combate.png)

- **Todo ataque avisa antes.** Os olhos do inimigo ficam vermelhos.
- **Defenda no último instante** para uma defesa perfeita e responda com um contra-ataque.
- **Ataque no mesmo instante que o inimigo** para soltar o Corte do Instante.
- **Emende as mortes.** Depois de matar com contra-ataque ou Corte do Instante, um anel fecha no próximo inimigo. Ataque quando brilhar para continuar.
- **Segure o Corte do Tempo** para carregar mais cortes. Ele começa com dois e cresce ao longo do jogo.
- **Espantalhos são raros** e guardam amuletos, que aumentam a vida ou os cortes.
- **Frutos recuperam vida.** Muitos ficam no alto das árvores e dos telhados.

## O que já tem

![Pajau diante da capela de Santa Luzia, com velas acesas nas janelas](docs/imagens/capela.png)

- **Capítulo 1:** do cemitério à igreja e à estrada, com o primeiro boss.
- **Capítulo 2, Quem Reza:** a estrada até a capela onde o povo se esconde, e três ataques seguidos contra a porta. Depois deles vem a Cabriola, que chama pelo nome.
- **Capítulo 3, Água Clara:** um minuto de paz numa cachoeira, o arqueiro que não olha quem mata e uma cidade tomada.
- **Capítulo 4, Cortando Caminho:** a estrada onde todos os carros pararam, bocas com fome para dividir a comida e o Sineiro, um cavaleiro com elmo de sino e foice de cabo longo, num duelo em duas fases.
- Progresso salvo no próprio navegador e nota no fim de cada capítulo.

O jogo ainda está em desenvolvimento. Se travar em algum ponto ou achar algo estranho, [abra uma issue](https://github.com/FabricioPatrocinio/pajau-corte-do-tempo/issues) contando onde foi e se estava no teclado ou no controle.

## Para quem quer mexer no código

É HTML, Canvas e JavaScript puro, sem dependências e sem build. Comece por:

- [Base do jogo](docs/12-jogo-base.md): arquivos, decisões e como testar.
- [História](docs/13-historia.md): capítulos e mistérios (contém spoilers).
- [Contexto compartilhado](docs/00-contexto-compartilhado.md): estado do projeto e índice dos outros documentos.

As versões antigas, só para referência, estão em [prototipos/](prototipos/).

## Licença e créditos

A licença do código ainda vai ser definida. Artes e sons de terceiros mantêm as licenças próprias, que a do código não cobre.

- Créditos: [CREDITOS.md](CREDITOS.md). Origem e licença de cada arquivo, com pendências: [docs/16](docs/16-licencas.md).
- Parte da música: *Pale Breath*, de Elie Automata. Detalhes em [assets/audio](assets/audio/README.md).
- Pacotes de personagem e inimigo: origem em [docs/09](docs/09-personagem-inimigo-assets.md).
