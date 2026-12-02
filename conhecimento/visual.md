# Visual — direção de arte, tipografia, cor, composição

## Aprovado
- **Cor de marca clara recebe texto escuro.** Limão #c3f628 + preto = 16.5:1 (RD); ouro #f9bd1e + grafite #35414b = 6.1:1 (Conta Azul). Rosa/vermelho + branco fica entre 3.4 e 4.0 (VTEX, Cora, Fuerza): reprova em 16px. Ver `acessibilidade.md`.

## Experimental (precisa de experimento antes de virar regra)
- **Escala display agressiva.** Os 3 sites com melhor hierarquia têm H1 de 4–8× o body (Nubank 112/14, VTEX 60/14, Fuerza 54/20) e reduzem ~2.3× no mobile (112→48). Hipótese: `clamp(2.75rem, 6vw + 1rem, 7rem)` com body 16–18px. → EXP-001.
- **Tracking negativo no display:** −0.01 a −0.03em em ≥ 40px (Nubank, VTEX, Conta Azul). → EXP-002.
- **Fonte de foundry separa premium de genérico** (nuSans, VTEXTrust, Suisse, Beatrice × só Roboto/Montserrat). Teste barato: par grátis com personalidade (ex.: display serifada + grotesca de texto) contra Inter pura.
- **Contraste de peso entre título fino e botão grosso** (Conta Azul w300 × w800). Só em ≥ 40px; em 36px já fica no limite.
- **Marca-texto atrás da palavra-chave do título** (Fuerza). → EXP-005.
- **Grid disciplinado:** um max-width (1280) e paddings em degraus de 16 (64/80) (VTEX).

## Rejeitado
- Entrelinha ≤ 1.0 em título: corta ascendentes (Osklen 22/20, Fuerza 36/36). Use 1.05–1.15.
- Três famílias de fonte na mesma dobra (Insider: Manrope + Arial + Open Sans).
