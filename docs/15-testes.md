# 15. Testes

## O teste automático

```
node ferramentas/testar.mjs                  # tudo, de 4 a 6 minutos
node ferramentas/testar.mjs --cap 3          # só o capítulo 3 (pode repetir --cap)
node ferramentas/testar.mjs --semente 99     # outros comandos aleatórios
node ferramentas/testar.mjs --segundos 30    # trechos aleatórios mais longos
```

Precisa de Node 22+ e Google Chrome, sem instalar mais nada. Chrome em outro lugar: `CHROME=/caminho/chrome node ferramentas/testar.mjs`. Rode antes de cada commit que mexa em `jogo/` ou em `assets/gerados/`.

**Saída:** `ok`, `FALHA` ou `aviso` por prova. Código de saída: 0 passou, 1 algo falhou, 2 não conseguiu rodar. Aviso não derruba o teste.

### O que ele verifica

| Parte | Prova |
|---|---|
| Arquivos | sintaxe de todo `jogo/js/*.js`; todo script do `index.html` existe e não se repete; avisa de arquivo solto |
| Quadros | animação e quadro citados no código existem em `SPR`; todo quadro de `SPR` é desenhado e cai dentro da folha PNG, sem estar vazio; em cada capítulo, o mesmo para tudo o que apareceu na tela |
| Cada capítulo | combo inteiro, defesa, saques, teleporte, R, pausa (o mundo para mesmo), morte e volta |
| Controle | controle simulado: andar, pular, combo, saque, defesa, teleporte, R, START e desconectar no meio do jogo |
| Aleatório | 5 trechos por capítulo com comandos sorteados; a mesma semente repete os mesmos comandos |
| Chefe | a luta começa, aguenta comandos aleatórios, e o chefe pode ser vencido até o fim da execução |
| Progresso | fim do capítulo, nota, salvamento, menu para o próximo, recarregar a página e continuar com a vida máxima salva |
| Capítulo 1 | a abertura inteira, pegar a espada e pular a abertura com dois toques |
| Tempo | média, 99% e pior quadro, trecho mais pesado e a montagem do cenário |

Qualquer erro de JS, arquivo que não carrega, `NaN` na posição ou quadro inexistente derruba a prova em que apareceu.

### Como funciona

- O teste troca o relógio e o `Math.random` da página. O jogo anda a 60 quadros por segundo de jogo, tão rápido quanto a máquina deixar.
- As listas saem do próprio jogo (`GOLPES`, `SAQUES`, `SPR`, `BOTOES`, `chefe.e`). Mudar número de quadros, golpes ou o chefe não exige mexer no teste.
- Ele depende destes nomes: `pj`, `hist`, `inimigos`, `ult`, `iai`, `menu`, `comeca`, `continuaCap2` a `4`, `voltaAoChefe`, `pontoDeVolta`, `entraNaBruma`, `fechaAbertura`, `leSalvo`. Quem renomear um deles ajusta `ajudantes()` em `testar.mjs`.
- **Chefe novo** precisa nascer por `voltaAoChefe()`, usar `chefe.e` e terminar em `hist.chefe==='vencido'`.

### O que ele não verifica

- **Som:** roda mudo. Erro de código no som aparece; som feio, alto ou ausente, não.
- **Beleza, peso, ritmo e dificuldade.** Para vencer o chefe, o teste deixa Pajau sem morrer e aplica o dano direto, sempre pelas regras de quando ele pode ser ferido. Isso prova que a luta termina, não que é justa.
- **Luta longa.** Em 8 s por trecho o Pajau dos comandos aleatórios quase não morre; a morte é provada à parte. Use `--segundos 60` para insistir.
- **O caminho inteiro.** Os trechos aleatórios começam em cinco pontos do mapa, por salto. Portas da história, vigília, conversas e comida ficam no roteiro manual.
- **Controle físico, vibração, mouse, tela cheia, Firefox e Safari.**
- **Tempo real de tela.** O número é o custo de JavaScript por quadro. Placa de vídeo e monitor ficam de fora, e máquina ocupada aumenta o valor. Por isso é só aviso.

## Roteiro manual

Faça uma vez no **teclado** e uma no **controle**, sem mouse. Marque o que falhar com o lugar e o que estava fazendo.

| Ação | Teclado | Xbox / PlayStation |
|---|---|---|
| Andar, correr | C + A/D, A/D | analógico de leve, analógico |
| Pular, descer | Espaço, S | A / X, para baixo |
| Combo | J | X / quadrado |
| Saques e corte final | K | Y / triângulo |
| Teleporte, surgir em cima | L, W + L | B / bola, para cima + B / bola |
| Defesa | Q | LB / L1 |
| R | segurar e soltar R | segurar e soltar RT / R2 |
| Pausa | Esc | START / OPTIONS |

### Em todos os capítulos

- [ ] O título, a pausa e a tela Controles funcionam só com o aparelho que está na mão.
- [ ] As dicas na tela mostram os botões certos; trocar de aparelho troca as dicas.
- [ ] Na corrida e no andar, o pé não patina. Parado, ele respira e não treme.
- [ ] Nenhum monstro some ao armar o golpe, atacar ou apanhar.
- [ ] Pausar no meio de um golpe, do R e de uma conversa: tudo para, e volta igual.
- [ ] Morrer volta perto, com a vida cheia e sem repetir conversa já vista.
- [ ] Som: lâmina, passos, música de luta e de calma; M liga e desliga.
- [ ] Controle: a vibração acompanha o peso, e tirar o cabo pausa.
- [ ] Fechar o navegador e abrir de novo: o título oferece continuar.

### Capítulo 1

- [ ] Abertura sem pular: segurar para a direita arrasta Pajau. Um toque não pula; dois pulam.
- [ ] Pegar a espada; não dá para seguir sem ela.
- [ ] Espantalho solta amuleto. Subir nas árvores abre a vista.
- [ ] Primeira luta: a sombra fecha o caminho até todos caírem; depois o velho fala.
- [ ] Chefe: cena de entrada, defesa perfeita, troca de fase, interrogatório e execução.
- [ ] Entrar na névoa, ver a nota e seguir para o capítulo 2.

### Capítulo 2

- [ ] Penitente: o golpe de frente bate na porta; pelas costas fere.
- [ ] Carpideira: cortar e devolver o lamento.
- [ ] Vigília: as velas apagam com monstro na porta; perder todas recomeça só o ataque.
- [ ] Chefe: garra, bote, língua e vozes. Morrer volta à luta, não à vigília.
- [ ] Névoa, nota e capítulo 3.

### Capítulo 3

- [ ] Céu claro só neste começo. Perto de gente ele não saca.
- [ ] Banho e conversa: a flecha corta a frase no meio, sem aviso antes.
- [ ] Chefe: repelir todas as flechas da salva leva às costas dele; a música vira junto.
- [ ] Estrada de areia, cidade vazia, névoa, nota e capítulo 4.

### Capítulo 4

- [ ] Subir na torre, atravessar a pinguela e achar comida.
- [ ] S (ou para baixo) divide a comida: caramelo, cadela com filhote e Bento. Também dá para passar sem dividir.
- [ ] Limpar a estrada libera a ponte.
- [ ] Chefe: todo ataque avisa antes, dá para entender quando ele pode ser ferido, e a luta acaba.
- [ ] Depois do chefe: o violão toca se o Bento comeu, a luz corta o céu e o capítulo fecha.

## Medido em 2026-12-22

60 de 60 provas, em cerca de 6 minutos, com outros programas usando a mesma máquina de 2 núcleos. Média de 5 a 10 ms por quadro e pior quadro de 79 ms; repita com a máquina livre antes de tirar conclusão. O teste achou um erro antigo: o cangaceiro sumia ao armar o golpe, atacar e apanhar. Já está corrigido.
