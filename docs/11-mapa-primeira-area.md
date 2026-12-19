# 11. Primeira área do mapa

> **Histórico**, da época dos protótipos. O estado atual está em [12-jogo-base.md](12-jogo-base.md) e no [índice](00-contexto-compartilhado.md).

## Objetivo

Criar um trecho pequeno e explorável do sertão noturno que dê contexto ao combate. É um protótipo visual em HTML/Canvas; não define a engine final nem exige construir o mapa inteiro.

Primeira implementação para avaliação: `prototipos/v12-mapa-sertao.html`. Ela combina o combate da V11 com uma nova camada de cenário, ocupa a janela inteira e tem cinco telas de percurso; mantém V10 e V11 intactas. Ainda precisa de teste jogável e feedback visual.

## Fontes existentes

- `prototipos/v10-pixel-mini.html`: referência de câmera, terreno, carnaúbas, capim, céu, ciclo de tempo e coleta. Preservar como está.
- `prototipos/v11-personagem-sombra.html`: teste atual dos sprites e controles. Usar como base do próximo protótipo jogável ou criar uma cópia versionada, sem apagar a V11.
- `assets/inspiracoes/`: referências visuais locais.
- Direção aprovada do mundo: `docs/08-ceu-tunel-bioma-inimigos.md`.

## Composição do primeiro trecho

1. Uma trilha larga e legível para correr e lutar, com menos chão ocupando a tela que nas versões antigas.
2. Uma carnaúba grande como marco visual, com tronco contínuo irregular, frondes abertas e cachos de frutos; outras palmeiras menores em planos de fundo.
3. Capim alto e seco em grupos, sem cobrir o personagem nem esconder ataques e inimigos.
4. Rochas e desníveis leves para quebrar o horizonte sem atrapalhar o combate básico.
5. Céu noturno profundo com estrelas fixas cintilantes, nuvens lentas e lua. Evitar ruído de pixels e excesso de brilhos.
6. Uma entrada de túnel visível no limite direito, como objetivo futuro. Nesta fatia ela pode estar fechada ou apenas sinalizada; não implementar ainda a transição subterrânea.
7. Um inimigo sombra e espaço suficiente ao redor para testar movimento, combo e lâmina à distância.

## Direção visual

- Pixel art com agrupamentos de pixels e silhuetas claras; textura econômica no solo.
- **Régua aprovada:** resolução lógica de 320×180 para a nova fatia, como na V10. Ampliar a tela sem suavização para manter os pixels nítidos; adaptar os sprites da V11 pelos pixels realmente visíveis, não pelo tamanho das folhas e margens transparentes.
- Usar células de 16×16 como grade técnica para posicionamento e colisões, sem contornar cada tile nem deixar o terreno com aparência de caixas repetidas.
- Pajau deve ocupar por volta de 1/5 da altura visível da tela (cerca de 36 px na resolução lógica). A espada, quando empunhada, mede por volta de 1,4× a altura visível do personagem (cerca de 50 px).
- Na área de combate, o piso deve ocupar aproximadamente o quinto inferior da tela; a linha do terreno pode variar de forma suave, sem plataformas grossas dominando a composição.
- Separar planos por escala, contraste e paleta: fundo suave, elementos de jogo legíveis em primeiro plano.
- Piauí e sertão noturno como identidade: carnaúba reconhecível, capim seco e formas de pedra adequadas, sem virar cenário genérico de floresta medieval.
- A espada e o personagem devem continuar sendo o foco. Vegetação não cruza o sprite durante a ação.

## Limite de escopo

- Implementar somente o trecho inicial, câmera seguindo o jogador e um ponto de combate.
- Reaproveitar funções e desenhos da V10 onde fizer sentido; evitar reescrever o ciclo do céu.
- Não criar mapa procedural, inventário, bioma subterrâneo, progressão, novas mecânicas ou áudio nesta etapa.
- Manter controles e combate da V11 funcionando.
- Abrir direto no navegador e deixar o teste acessível em um HTML próprio, preservando V10 e V11.

## Critério de validação

O jogador consegue atravessar a área, enxergar claramente Pajau e a sombra, reconhecer a carnaúba e a trilha, e localizar a entrada do túnel sem que o fundo dispute atenção com os golpes.

## Instrução curta para Claude/Codex

Leia este arquivo, `docs/00-contexto-compartilhado.md` e apenas as partes necessárias de `docs/08-ceu-tunel-bioma-inimigos.md`. Antes de editar, confira o estado do Git. Implemente somente a primeira área em um novo protótipo HTML, reaproveitando a V10 para cenário e a V11 para combate/sprites. Preserve as duas versões originais, registre a nova versão e descreva como abrir e testar. Não altere a direção visual já documentada nem acrescente sistemas fora do escopo.
