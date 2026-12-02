# Performance

Este ciclo não mediu Lighthouse/CWV (fica para o próximo). Sinais coletados:
- **Transições em massa:** Insider 742 elementos com `transition`, Tátil ~314 com GSAP + ScrollTrigger. Hipótese: muitas transições ativas correlacionam com INP pior. → medir.
- **Mega-menu inteiro no DOM:** Natura 216 links no header. Carregar sob demanda.
- **Vídeo como hero** (Tátil): exigir `poster`, `preload="metadata"` e versão leve no mobile.

Próximo ciclo: Lighthouse mobile (LCP, CLS, INP, peso total) dos 10 sites.
