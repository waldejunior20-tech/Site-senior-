# EXP-001 — H1 real em escala grande (execução 2026-12-02)

**Hipótese:** H1 real com escala 4–8× o corpo melhora a leitura de "o que é / o que vende" em 5 s.
**Site:** demo `verde-cafe` do portfolio-web (torrefação). Já tinha H1 correto; a variante A o reduz a 40px, sem mudar mais nada.
**Método:** mesmo HTML, CSS injetado só na variante A (`h1{font-size:40px; line-height:1.1}`). Playwright 375×812 e 1440×900. Script: `scripts/exp-h1.js <pasta-do-site> <saida>`.

| Variante | Largura | H1 | H1 ÷ corpo | % da dobra ocupada pelo H1 | CTA na dobra |
|---|---|---|---|---|---|
| A (40px) | 375 | 40px | 3,3× | 9,6% | sim (y=361) |
| B (original) | 375 | 56px | 4,7× | 11,3% | sim (y=376) |
| A (40px) | 1440 | 40px | 3,0× | 3,8% | sim |
| B (original) | 1440 | 102px | 7,6× | 8,0% | sim |

Capturas: `A-40px-375.png`, `B-original-375.png`, `A-40px-1440.png`, `B-original-1440.png`.

## Leitura
- **Desktop:** diferença grande. Em A o título disputa com o pacote e com o parágrafo; em B é o primeiro ponto de leitura. O custo foi só 50px de descida do CTA.
- **Mobile:** diferença pequena (3,3× → 4,7×). Escala grande no mobile já esbarra na largura; o ganho está no desktop.
- **Custo zero na dobra:** o CTA continuou visível nas 4 capturas.
- **Conflito com regra aprovada:** a versão B usa entrelinha 0,92 e não houve colisão de acentos/descendentes nesta fonte serifada. A regra "display 1.05–1.15" do SKILL.md é conservadora demais para serifas com x-height baixa → abrir EXP-006.

## Status
**Continua EXPERIMENTAL.** A medição objetiva favorece B no desktop, mas a métrica da hipótese (acerto em "o que vende?" em 5 s, 5 pessoas) **não foi executada**: precisa de gente real. Material pronto para o teste: as 4 capturas.
