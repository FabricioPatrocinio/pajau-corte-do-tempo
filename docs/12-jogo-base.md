# 12. Base do jogo (`jogo/`)

Versão jogável atual. Nasceu da V12, com a atmosfera da V10. V10, V11 e V12 continuam intactas em `prototipos/`.

**Abrir:** duplo clique em `jogo/index.html` (sem servidor, sem build, sem dependências).

## Controles

A/D mover · Espaço pular · Shift esquivar · clique esquerdo combo · clique direito lâmina · R segurar e soltar (ult) · F tela cheia · M música · H ajuda · T reiniciar.

Shift voltou da V10 e é a única entrada de combate nova em relação à V12. Os tempos e níveis da ult não mudaram.

## Onde mexer (leia só o arquivo do assunto)

| Arquivo em `jogo/js/` | Responsabilidade | Ajustes mais comuns |
|---|---|---|
| `base.js` | tela, entrada, relevo `chao(x)`, fonte em pixel | resolução, buffer de comandos |
| `ambiente.js` | céu, lua, nuvens, camadas, mundo, luzes, capim | paleta `COR`, posições em `fazMundo()` |
| `efeitos.js` | partículas, arco de corte, lâmina, tremor, hit-stop | cores em `TOM`, `impacto()` |
| `inimigos.js` | lobo e cangaceiro sombra | tabela `TIPOS`, posições em `ORIGEM` |
| `pajau.js` | movimento, combo, esquiva, lâmina, cabelo | tabela `GOLPES` e `AEREO` |
| `ult.js` | ultimate | `nivelCarga()`, fases em `passoUlt()` |
| `som.js` | arquivos e síntese | objeto `sfx` |
| `hud.js` | barras, estilo, lugares, título | `LUGARES`, `PATENTES` |
| `principal.js` | ordem do laço, câmera, reinício | câmera em `atualiza()` |
| `sprites-dados.js` | **gerado**, não editar | `ferramentas/gerar_sprites.py` |

São scripts clássicos que compartilham o escopo global, na ordem do `index.html`. Módulos ES não abrem com duplo clique (`file://`). Cuidado com comentário `//` no meio das linhas longas: ele engole o resto do código.

## Decisões desta etapa

- **480×270 em vez de 320×180.** Na V12 o sprite era reduzido a 0,69× e perdia pixels. Agora ele entra em 1:1, Pajau ocupa cerca de 1/5 da altura (a régua aprovada) e 1080p é escala 4 exata.
- **Regra de valor do cenário:** longe é claro e enevoado, perto é quase preto. Elementos novos devem seguir isso para não disputar atenção com a luta.
- **Pajau:** sprites do Martial Hero repintados por script, com cabeça própria, cabelo simulado, casaco azul-noite e cachecol. O borrão branco original foi removido; a lâmina e o arco são desenhados no código.
- **Cangaceiro sombra:** mesma base do Martial Hero, em silhueta com chapéu de couro.
- **Ataque inimigo:** sempre tem aviso (olhos vermelhos), e só um inimigo ataca por vez.
- **Ult:** os cortes ficam suspensos no tempo parado; corpos e tela só se partem quando a espada volta à bainha. Ela acerta todos os inimigos atravessados. Isso é **proposta**: a pergunta em `04-ult.md` ainda depende do usuário.

## Testar

```
node ferramentas/foto.mjs jogo/index.html /tmp/fotos "w1500;k:KeyH;w500;c:900,500;w150;s:golpe"
```

Joga no Chrome headless, salva fotos e mostra cada erro de JS uma vez. O comando `e:` executa JS e acessa o estado (`pj`, `inimigos`, `ult`, `cam`). Roteiros independentes podem rodar em paralelo.

Verificado em 2026-12-18: combo, golpe aéreo, lâmina, ult nível 3 e diagonal, retorno ao ponto inicial, dano, morte e reinício. Um robô atravessou o mapa em 36 s sem erros, com média de 2,4 ms por quadro. **Não verificado:** som (o teste roda mudo) e a sensação nas mãos de uma pessoa. O robô não tomou dano, então a dificuldade ainda precisa de calibragem humana.

## Próximos passos sugeridos, em ordem

1. Feedback do usuário jogando: velocidade do combo, peso do hit-stop, dificuldade, leitura dos avisos.
2. Frutos de carnaúba (vida e mana) da V10; hoje só reiniciar recupera vida.
3. Defesa perfeita com contra-corte em micro câmera lenta (`03-combate.md`).
4. Túnel abrindo após vencer as sombras, com um chefe na Boca do Tempo.
5. Plataformas e quicada na parede da V10, quando houver relevo com colisão.
6. Amanhecer da V10 como evento de progressão; controle; guitarra original do usuário.
7. Ideia guardada no histórico (`b09a0c6`): lagos de pântano com reflexo da lua, juncos e vaga-lumes.
