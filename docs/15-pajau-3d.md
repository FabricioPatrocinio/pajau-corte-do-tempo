# 15. Pajau novo: do 3D para o pixel (guia para continuar, Codex ou Claude)

**Situação em 2026-12-19: estudo pronto, ainda fora do jogo.** Aguarda o "pode" do usuário sobre o visual. É a prioridade: primeiro o personagem principal, depois monstros, chefes, mapas e R.

Imagens: [poses](conceitos/pajau-3d-poses.png) e [cena do jogo](conceitos/pajau-3d-cena.png) (da esquerda: o atual, o novo na resolução de hoje, e três com o dobro de pontos no mesmo tamanho de tela).

## O que o usuário pediu

- Algo **emblemático**, levado a sério, no nível de jogos como Blasphemous. O rosto pode sumir: é pixel art.
- Magro forte, ombro forte e caído, braços longos, 1,84 m. Cabelo curto, preto e branco.
- Os dois cabelos de `pajau-conceitos-3.png` foram **reprovados** ("horrível"). Não voltar a eles.
- Pode usar bibliotecas.
- **Meta:** publicar, com versão grátis para todos e uma versão de valor simbólico na Steam para quem quiser apoiar. Ele vai gravar vídeos e fazer lives jogando.

## Por que mudou o método

Desenhar por código, pixel a pixel, dava cabeça de 10 pixels, luz chapada e proporção errada em cada pose. O Dead Cells usa modelo 3D convertido em pixel, e nasceu de ter um artista só. Aqui é a mesma ideia: um corpo só, e toda pose sai com anatomia e luz certas.

## A marca dele (proposta do Claude)

- **Cabelo cortado em duas cores por uma linha reta**, como a lua que ele cortou.
- Espada enorme, paletó em farrapos atrás, e o **pano dela como única cor viva**.
- Silhueta: ombro caído e cabeça baixa parado; comprido e afiado no golpe.

## Como funciona (`ferramentas/escultura/escultura.js`, sem biblioteca)

1. `mapa()` descreve o corpo em metros por campo de distância (SDF), num shader WebGL2. Cada material tem um número (1 paletó, 2 calça, 3 pele, 4 camisa, 5 sapato, 6 cabelo preto, 7 branco, 8 bainha, 9 cabo, 10 lâmina, 11 metal, 12 olho, 13 pano).
2. `POSES` define cada pose: quadril `q`, inclinação `inc`, mãos `md`/`me`, pés `pd`/`pe`, bainha `s0`/`sd`, lâmina `lam`/`ld`, giro para a câmera. Cotovelo e joelho se resolvem sozinhos (`ik`).
3. `pixeliza()` junta as amostras de cada pixel, escolhe o material e encaixa a luz numa rampa de 7 cores (`RAMPA`).
4. `CORTE_CAB` é o plano que divide o cabelo. Usar **A**.

## Testar

```
GL=gl-egl node ferramentas/foto.mjs ferramentas/escultura/index.html <pasta> "w600;e:FOLHA([['parado','A',58,440,700,6]]);s:a"
```

- `FOLHA([[pose, cabelo, pontos por metro, x, y, zoom]])` mostra na página. `PNGS([[pose, cabelo, pontos]])` devolve as imagens em data URI.
- `GL=gl-egl` usa a placa de vídeo (2 s). Sem ele o Chrome de teste não abre WebGL; `GL=swiftshader` serve sem placa (25 s).
- Na cena: salvar a saída de `PNGS` como `window.P4=[...]` num arquivo e carregar com `ferramentas/escultura/cena.js` (`TESTE()`).

## Próximos passos, um commit cada

1. **Aprovação do visual** pelo usuário.
2. **Corrida completa** (8 quadros) como prova de movimento, em GIF. Interpolar poses em `POSES`; não seguir sem isso ficar bom.
3. **Gerador da folha:** trocar `desenhar_pajau.py` por saída deste modelo, com as 16 linhas de `LINHAS` (`jogo/js/efeitos.js`): Idle, Run, Jump, Fall, Attack1, Attack2, Take Hit, Death, Ajoelha, Emerge, Rasteja, Olha, Cheira, Levanta, Manca, Apoia. Manter também `pajau-sem.png` (sem espada).
4. **Âncoras** por quadro em `sprites-dados.js`: `c` olho, `m` mão, `o` ombro, `p` pescoço, `q` quadril, `b` nó do pano, `s` boca da bainha. Agora saem da projeção dos pontos 3D.
5. **No jogo:** tirar o cabelo comprido (`passoCabelo`, `desenhaCabelo`). O pano dela continua simulado no jogo (`passoPanos`), então não vai na folha. A lâmina também é do jogo: nos golpes a mão precisa seguir `desenhaBraco`, ou o braço vira camada separada.
6. **Dobro de pontos:** desenhar o mundo em um buffer de 960x540 com `setTransform(2,0,0,2,0,0)`, mantendo as coordenadas de 480x270. Conferir tudo que lê o buffer inteiro: véu, `desenhaRacha`, vinheta, HUD. Depois refazer monstros no mesmo método, senão o Pajau destoa deles.
7. Refazer fotos do README.

## Defeitos conhecidos

- Parado: pernas ainda duras, e a mão de perto está grande.
- Pontos claros soltos no braço (rasgo da manga) piscam em movimento: deixar o rasgo maior e fixo.
- A mandíbula fica larga em ângulo baixo.

## Antes de publicar ou vender

- **Sons sem origem registrada:** os MP3 de `assets/audio/` (veja `assets/audio/README.md`). Achar a licença ou trocar. Isso bloqueia a venda.
- `sword-swing-samsterbirdies.mp3` e `assets/inspiracoes/` (arte de terceiros) não podem ir no pacote.
- A música exige manter os avisos de `assets/audio/licenses/`, e o pacote dela foi feito com ajuda de IA.
- A Steam tem perguntas sobre uso de IA no conteúdo: conferir a regra vigente ao preencher e responder a verdade.
- Escolher a licença do código. Tirar do texto do jogo e da loja nomes de outros jogos.
