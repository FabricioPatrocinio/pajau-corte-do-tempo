# 10. Plano da primeira fatia jogável

## Objetivo

Iniciar uma reconstrução pequena e fácil de testar: Pajau, um inimigo sombra e um chão provisório. Validar proporção, silhueta, animação e leitura dos golpes antes de produzir o bioma.

## Base técnica

- Criar uma fatia 2D lateral em Godot 4, conforme o destino já descrito no projeto.
- Manter `prototipos/v10-pixel-mini.html` intacto como referência e fallback jogável.
- Esta fatia não decide sozinha a direção final entre jogo 2D e arena 3D; essa decisão continua em aberto.

## Personagem e inimigo

- Consultar [09-personagem-inimigo-assets.md](09-personagem-inimigo-assets.md) e obter os dois packs nas páginas originais.
- O Martial Hero serve como referência/provisório de animação. Não substituir o conceito aprovado do Pajau: cabelo prateado longo, casaco azul-noite, cachecol vermelho e espada enorme.
- O Shadow Monster é o primeiro inimigo para teste. A meta de design segue sendo uma sombra negra com silhueta própria e ataques fáceis de ler.
- Conferir quadros, dimensões, pivôs, transparência e taxa de animação antes de integrar.
- Registrar os créditos e as licenças perto dos arquivos importados.

## Escopo do primeiro teste

1. Cena de combate simples, sem arte final de cenário.
2. Pajau com idle, movimento, pulo e ataque disponíveis no pack; avaliar se o sprite provisório funciona na escala do protótipo.
3. Um inimigo sombra com deslocamento e ataque simples, dano legível e estado de derrota.
4. Controles de teclado e mouse a partir das decisões já documentadas em `docs/06-mecanicas-e-controles.md` e `docs/03-combate.md`.
5. Exportar uma build local fácil de abrir para o usuário jogar e dar feedback.

## Fora da primeira fatia

- Carnaúbas, capim, túnel, ciclo de dia e noite e cenário final.
- Multiplayer, novos inimigos e chefes.
- Refazer ou apagar a V10.

## Critério para avançar

O usuário consegue mover Pajau, testar ataques contra a sombra e avaliar os sprites em jogo. Só depois desse feedback começamos o ambiente, usando as referências em `assets/inspiracoes/` e a identidade do sertão piauiense.

## Estado atual

Este documento é a instrução de partida para Claude/Codex. Os packs ainda não foram importados para `assets/`; a próxima sessão deve baixar as versões originais, conferir os arquivos e só então criar a cena Godot.
