# 2. Personagem

> **Histórico**, da época dos protótipos. O estado atual está em [12-jogo-base.md](12-jogo-base.md) e no [índice](00-contexto-compartilhado.md).

> Direção nova do usuário (2026-12-18): ele foi enterrado de **roupa social** e acha a espada ao sair da cova. O casaco azul-noite descrito mais abaixo é a versão anterior.

## Visual atual no jogo

Sprite próprio, desenhado por `ferramentas/desenhar_pajau.py` (não usa mais o Martial Hero):

- Muito magro, pálido, rosto encovado: falta energia vital, mas ainda é um pouco humano. Terno, calça e gravata pretos, camisa branca por dentro, sobretudo de gola alta até o tornozelo.
- Cabelo prateado **curto**, jogado para trás até a nuca (pedido do usuário; substitui o longo). Postura inspirada em Vergil e Dante, com desenho próprio.
- Golpes poderosos e **limpos**: arco fino, fio branco, corpo negro, poucas partículas.
- **Regra de cor: no Pajau, vermelho é só o pano dela** (a amada). Nada mais nele usa vermelho.
- O pano estava na lápide e vai até ele na abertura (`hist.pano`).
- Abas do paletó, barra da camisa e pano são tecido simulado, com peso e vento (`PANOS` em `pajau.js`).
- Espada: lâmina **negra**, longa e fina, só o fio brilha; veio violeta, furo com aro dourado, guarda em losango com pedra violeta, fita escura e bainha preta comprida. Inspirações do usuário: a cor da Zangetsu em bankai e o porte da Yamato, sem copiar o desenho. Ela vive na bainha: todo combo termina guardando.
- Nos golpes, o braço da espada é desenhado pelo jogo (`desenhaBraco`), para a mão acompanhar a lâmina. Braço erguido passa por trás da cabeça.
- Escala: o cangaceiro sombra é um pouco maior que ele e o lobo tem quase o dobro do comprimento. O cangaceiro usa o mesmo esqueleto de desenho.
- `Ajoelha` é a pose de dor, com a mão na cabeça.

Conceito aprovado no protótipo v4.

- Visual arredondado, estilo anime: sombreamento em faixas (toon/cel shading) e contorno preto.
- Casaco longo azul-noite, aberto embaixo, com detalhes azul-glacial e forro vinho.
- Cachecol vermelho com duas pontas soltas.
- Ombreira em placas sobrepostas no ombro esquerdo (dourada, escura e vermelha), no lugar da ombreira redonda.
- Visual mais sombrio (referência de clima: chamas negras de anime, sem copiar personagem).
- Cabelo prateado longo, penteado para trás e caindo atrás do ombro até a cintura, com mechas claras na franja e pontas separadas; sem pontas para cima na frente. Rosto legível de perfil, olho azul-glacial visível e expressão séria.
- Energia escura com borda azul-violeta saindo da mão da espada e da bainha: fraca com a espada guardada, cresce no saque e na ult, e congela junto com o tempo.
- Paleta atual: azul-noite (casaco), prata (cabelo e lâmina), azul-glacial (olhos e energia), vermelho (cachecol/forro) e dourado discreto (detalhes).
- A combinação usa contrastes frios de prata e azul com identidade própria do Pajau; o cachecol vermelho continua como marca visual.
- Direção de atmosfera: fantasia sombria, brutal e melancólica, com a silhueta do guerreiro contrastando com o ambiente. Usar referências como clima e proporção, sem reproduzir personagens ou desenhos específicos.

## Arma

- Katana longa, curva e prateada, com detalhes azul-glacial, guarda dourada sextavada com pedra azul-violeta, cabo com anéis dourados e fita vermelha pendurada.
- Furo circular na lâmina, perto da guarda, com diâmetro proporcional à largura da lâmina (cerca de 55%) e aro dourado.
- Furo também na bainha, alinhado com o furo da lâmina quando a espada está guardada.
- Proporção exata: bainha com o mesmo comprimento e a mesma curva da lâmina.
- Direção de escala aprovada para a próxima fatia: Pajau ocupa cerca de 1/5 da altura da tela e a espada empunhada mede cerca de 1,4× a altura visível do personagem. A lâmina mistura o perfil limpo e veloz de uma katana com a massa e presença de um montante; os detalhes próprios do Pajau mantêm sua identidade. Medir a silhueta visível, sem contar margens transparentes do sprite.
- Bainha na cintura esquerda, ponta para trás.

## Próximo passo

Modelagem real (Blender) usando o protótipo como referência de silhueta, proporção e cores. Validar primeiro no jogo se a espada enorme continua legível durante movimento e combos.
