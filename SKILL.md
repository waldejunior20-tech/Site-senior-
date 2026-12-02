---
name: site-senior-pesquisa
description: "Núcleo de conhecimento de direção de arte e UI medido em sites brasileiros reais. Use when criar, redesenhar ou auditar site/landing page, escolher escala tipográfica, CTA, header, banner de cookies, ou ao rodar um ciclo de pesquisa de 10 referências."
allowed_tools:
  - Read
  - Write
  - Edit
  - Bash
  - WebSearch
---

# Site Sênior — núcleo aprovado

Só entra aqui o que tem evidência medida e validação independente (norma, experimento com antes × depois, ou ≥ 3 referências nota ≥ 90). O resto fica em `conhecimento/` como EXPERIMENTAL.

## When to Use
- Antes de desenhar hero, CTA, header, tipografia ou banner de cookies.
- Ao auditar um site (use a rubrica abaixo).
- Ao rodar um ciclo de pesquisa (`templates/ciclo.md`).

## Regras aprovadas
1. **CTA ≥ 4.5:1 em texto < 24px.** Cor de marca clara (limão, ouro, amarelo) leva texto escuro. Rosa/vermelho + branco costuma dar 3.4–4.0: reprova. (D-001, WCAG 1.4.3)
2. **Alvo de toque ≥ 44×44** no CTA, menu e ícones do mobile. (D-002, WCAG 2.5.5)
3. **Cookies:** "Rejeitar" com o mesmo peso de "Aceitar"; o banner não cobre o CTA em 375×812. (D-003, ANPD)
4. **Um H1 por página, e ele é o título do hero.** Nunca eyebrow, faixa de anúncio ou texto escondido. 7 de 10 sites erram; os 3 que acertam têm a melhor hierarquia.
5. **Sem rolagem horizontal em 375px** e header ≤ 72px no mobile.
6. **Entrelinha de display entre 1.05 e 1.15**, nunca ≤ 1.0.
7. **Um objetivo, um rótulo de CTA** na dobra.

## Rubrica (0–100, aprovação ≥ 90)
Direção de arte 20 · Hierarquia e composição 20 · Tipografia 15 · Cores e contraste 10 · UX e conversão 15 · Responsividade 10 · Consistência 10. Toda subnota cita um dado medido.

## Como medir
`scripts/medir.js` (Playwright): abre em 1440×900 e 375×812, lê `getComputedStyle` de H1/H2/body/CTA, contraste, container, header, alvos < 44px, overflow e banner de cookies.

## Gotchas
- **CTA detectado por heurística erra.** Pode pegar "Recusar" do banner ou "Ajuda?". Confira na captura.
- **Contraste sobre foto não sai do CSS.** Meça no PNG ou ponha overlay de cor conhecida.
- **Cores em `oklch()`** não entram nas calculadoras de hex: converta antes.
- **Tendência não é melhoria.** Header pílula, display gigante e tracking negativo seguem EXPERIMENTAIS até o experimento rodar.
- **Popularidade ≠ qualidade.** Nubank (84) foi o maior; marcas enormes tiraram 52–58.

## Referências
`conhecimento/` (visual, ux, copy, acessibilidade, performance, tendências) · `ciclos/` · `planilhas/` · `referencias/sites.md`.
