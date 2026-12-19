# 10. Plano da primeira fatia jogável

> **Histórico**, da época dos protótipos. O estado atual está em [12-jogo-base.md](12-jogo-base.md) e no [índice](00-contexto-compartilhado.md).

## Objetivo

Iniciar uma reconstrução pequena e fácil de testar: Pajau, um inimigo sombra e um chão provisório. Validar proporção, silhueta, animação e leitura dos golpes antes de produzir o bioma.

## Base técnica

- O primeiro teste visual foi criado em HTML em `prototipos/v11-personagem-sombra.html`, para abrir direto no navegador e validar os packs sem mexer na V10.
- A próxima etapa de engine continua a ser definida; Godot 4 segue como destino já descrito no projeto, mas não há uma instalação Godot neste ambiente.
- Manter `prototipos/v10-pixel-mini.html` intacto como referência e fallback jogável.
- Esta fatia não decide sozinha a direção final entre jogo 2D e arena 3D; essa decisão continua em aberto.

## Personagem e inimigo

- Consultar [09-personagem-inimigo-assets.md](09-personagem-inimigo-assets.md); os dois packs já estão baixados e registrados no projeto.
- O Martial Hero serve como referência/provisório de animação. Não substituir o conceito aprovado do Pajau: cabelo prateado longo, casaco azul-noite, cachecol vermelho e espada enorme.
- O Shadow Monster é o primeiro inimigo para teste. A meta de design segue sendo uma sombra negra com silhueta própria e ataques fáceis de ler.
- Conferir quadros, dimensões, pivôs, transparência e taxa de animação antes de integrar.
- Registrar os créditos e as licenças perto dos arquivos importados.

## Escopo do primeiro teste

1. Cena de combate simples, sem arte final de cenário.
2. Pajau com idle, corrida, pulo e dois ataques do pack; o clique esquerdo encadeia até quatro cortes alternando as animações.
3. Um inimigo sombra com deslocamento e ataque, vida, dano legível e retorno após derrota.
4. Clique direito lança uma lâmina; R ativa o corte da ult na direção do cursor.
5. Abrir `prototipos/v11-personagem-sombra.html` direto no navegador para o usuário jogar e dar feedback.

## Fora da primeira fatia

- Carnaúbas, capim, túnel, ciclo de dia e noite e cenário final.
- Multiplayer, novos inimigos e chefes.
- Refazer ou apagar a V10.

## Critério para avançar

O usuário consegue mover Pajau, testar ataques contra a sombra e avaliar os sprites em jogo. Só depois desse feedback começamos o ambiente, usando as referências em `assets/inspiracoes/` e a identidade do sertão piauiense.

## Estado atual

Este documento é a instrução de partida para Claude/Codex. Os packs já estão em `assets/`, e a V11 os usa no teste visual. O próximo ciclo é ajustar proporção, animações e combate a partir do feedback; o cenário e a decisão final entre 2D e 3D continuam para depois.
