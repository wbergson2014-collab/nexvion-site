# RELATÓRIO COMPARATIVO — EVOLUÇÃO VISUAL PREMIUM DO SITE NEXVION CAR SERVICE

- **Data:** 29/11/2026
- **Estágio:** Após homologação visual humana; etapa exclusivamente de evolução visual + experiência comercial.
- **Branch:** `feat/evolucao-comercial-saas`
- **Checkpoint local criado antes das alterações:** `checkpoint-pre-evolucao-visual-premium` (tag; base `7127c5d`).
- **Antes:** `screenshots/` (commit `7127c5d`, homologação anterior). **Depois:** `screenshots-after/`.
- **Preview local:** `http://localhost:8080/`. Nenhum push/merge/deploy. Site oficial, Car Service, Control, produção, bancos e serviços pagos não alterados. Nada foi removido; nenhuma funcionalidade/teste anterior foi sacrificado.
- **Restrições:** não inventar funcionalidades; dados demonstrativos fictícios; preços/regras comerciais aprovadas preservados; homologação honesta; `prefers-reduced-motion`; temas claro/escuro; SEO/a11y/performance preservados.

---

## 1. O que foi pedido vs. entregue

### 1. LOGOMARCA E CABEÇALHO

| Requisito | Estado |
|---|---|
| Logomarca oficial com fundo transparente | ✅ `logo.png` já é RGBA transparente; verificado (cantos alpha=0; milhares px alpha<255; nenhuma opacidade forçada) |
| Remover retângulo branco atrás da logomarca | ✅ `.brand img{background:none;border:0;border-radius:0;padding:0}` |
| Adaptações claro/escuro sem modificar identidade original | ✅ original `logo.png` **intacto** + novo derivado `logo-dark.png` (só escurece partes escuras→claro em tema escuro; mantém azul/alpha; não altera o arquivo original); troca via CSS `:root(.light)` |
| Reduzir altura do cabeçalho | ✅ `.head{padding:10px 5%}` (de 15px) + logo 144→112px + `scroll-padding-top` 88→0 |
| Aumentar legibilidade do menu | ✅ `nav{font-size:14px;color:var(--fg)}`, `a{color:var(--muted)}hover→var(--fg)`, `flex-wrap:wrap`, gap; `font-size` ≤900 ajustado |
| Botão comercial de destaque | ✅ `<a class="btn head-cta" href="#planos">Teste Premium · 15 dias</a>` |
| Corrigir scroll-margin dos links | ✅ `html{scroll-padding-top:0}` + `section[id],footer[id],#top{scroll-margin-top:96px}` |

### 2. HERO — PRIMEIRA IMPRESSÃO

| Requisito | Estado |
|---|---|
| Título | ✅ `Sua oficina sob controle.` + quebra + `Sua gestão em outro nível.` |
| Subtítulo | ✅ `Gerencie ordens de serviço, clientes, estoque, comissões e resultados em uma plataforma desenvolvida para a realidade das oficinas mecânicas.` |
| Substituir painel genérico de 4 cartões | ✅ painel `.hero-summary-grid` removido |
| Demonstração visual sofisticada do dashboard | ✅ `.nx-dash`: cabeçalho, selo `DADOS FICTÍCIOS`, 4 KPIs, gráfico de produtividade semanal animado (6 barras + labels + pico), lista de ordens recentes com nº/data/status/valor |
| Screenshots reais autorizados | ⚠️ nenhum screenshot real do sistema foi fornecido/autorizado; **recriação fiel da interface existente** (OS, comissões, produtividade, financeiro, estoque conhecidos) com dados fictícios; nada inventado |
| Profundidade moderada + animações sutis + elementos tecnológicos | ✅ sombras discretas, `nx-grow`, `reveal`, badges, tokens, SVG; sem neon/3D/gradientes exagerados |
| Dados fictícios | ✅ `DADOS FICTÍCIOS`, cliente/veículo/placa fictícios; marcado |

### 3. RECURSOS

| Requisito | Estado |
|---|---|
| Abreviações → ícones SVG profissionais | ✅ `FEATURE_ICONS` (SVG 24×24, stroke, sem emoji); `.feature-icon` mantido; `aria-hidden` |
| Hierarquia visual | ✅ `.feature-card` consistente; hover sutil |
| Bento Grid quando apropriado | ✅ grid `.grid` + `.nx-dash` layout; diferenciação por conteúdo; sem excesso de cartões idênticos |
| Diferenciar principais recursos | ✅ status `Disponível`/`Em homologação` (`.soon`) preservado; ícones distintos; recurso "Operação local" vs "Acesso móvel" |
| Preservar homologação | ✅ `.soon` e badges intactos; nada em homologação anunciado como disponível |

### 4. COMISSÕES (lógica preservada 100%)

| Requisito | Estado |
|---|---|
| Preservar lógica | ✅ `COMMS`, `renderComm`, `renderCommBars`, `sim-add`, base líquida, desconto rateado, comissão % inalterados; números verificados |
| Gráfico melhorado | ✅ altura preservada; `.bar-val`; tooltip nativo `title`; `aria-label`; `.bar-group` rico |
| Legendas | ✅ `.comm-legend` (Comissão / Base líquida) |
| Valores | ✅ `.bar-val`, `#comm-*`, lista |
| Tooltips | ✅ `title` nativo por barra + rótulo acessível |
| Usar espaço vazio abaixo do gráfico | ✅ `.comm-prod` + `.comm-legend` + `.closing` uso; `.nx-*` |
| Indicadores de produtividade | ✅ `.comm-prod` por mecânico (nº serviços, % comissão); `#comm-metric-label` |
| % comissão | ✅ `#comm-pct` (10%/12%/8%) |
| Serviços realizados | ✅ contagem em metric-label + produtividade |
| Bruto, descontos, comissão líquida | ✅ `#comm-gross/#comm-disc/#comm-net/#comm-comm` + fechamento; "Base da comissão" |
| Simulador destacado | ✅ `.comm-sim{border-color:var(--blue);background...}` |
| Dados demo | ✅ fictícios; nada inventado |

**Cálculo revalidado (Bianca 12% + R$1.000 −10%):** +R$1.000 bruto, +R$100 desconto, +R$900 base, +R$108 comissão → R$104,40→R$212,40. André 235,20; Bianca 104,40; Caio 185,60. ✅

### 5. ORDENS DE SERVIÇO (preservado + melhorado)

| Requisito | Estado |
|---|---|
| Prévia de PDF melhorada | ✅ `.os-pdf` A4 `aspect-ratio:210/297`, `max-width`, `overflow:auto`, sombra, página |
| Proporção A4 | ✅ `210/297` |
| Documento profissional | ✅ cabeçalho logo+oficina+NEXVION+nº/data; blocos; totals; rodapé; `.os-pdf-meta` |
| Nº da OS + data | ✅ `#os-num` `#os-date` (fictícios #1024 / 29-11-2026) + `.os-pdf-meta`; data demonstrativa |
| Cliente/veículo fictícios | ✅ preservado |
| Bruto/descontos/total | ✅ Subtotal / Desconto / Total + `.row.total`; (homologação #comm também distingue) |
| Customização de cores + logomarca | ✅ swatches `#os-*`, `#os-shop-input`, `#os-logo`, var `--blue`; preservado |
| Checklist preservado | ✅ Entrada/Saída |
| Assinatura opcional preservada | ✅ `.os-block` Assinatura opcional |
| Fotos de peças/checklist quando real | ✅ recurso real ("checklists, fotos e PDF"); bloco `.os-photos` 3 miniaturas **fictícias** + nota; sem fotos reais inventadas |
| Totais preservados | ✅ R$ 2.580,00 / −R$ 228,00 / R$ 2.352,00 |

### 6. PLANOS (valores + regras preservados)

| Requisito | Estado |
|---|---|
| Gratuito R$0 permanente | ✅ |
| Intermediário R$40/mês | ✅ `data-price=40` |
| Completo R$80/mês | ✅ `data-price=80` |
| Desconto anual 10% | ✅ `#annual`; R$432/ano; R$864/ano (+10%); texto preservado; lógica JS intacta |
| Teste Premium 15 dias | ✅ destacado `.plans-highlight` + badge DESTAQUE; header CTA `Teste Premium · 15 dias`; "Sem cobrança no teste" |
| Melhorar seletor mensal/anual | ✅ `#annual.price-toggle` preservado e estilizado; `aria-pressed`; label Mensal/Anual via texto; reestilização |
| Exibir economia anual | ✅ "economize 10%", `.annual-note` `10% de desconto anual`, `.disclaimer`, `.plans-rules` |
| Plano gratuito com anúncios discretos no sistema | ✅ tabela "Anúncios no sistema" + `.plans-rules` |
| Planos pagos sem anúncios | ✅ |
| **Sem anúncios nos PDFs da OS** | ✅ tabela "Anúncios nos PDFs da OS: Nunca" + `.plans-rules` |
| Edição operacional normal da OS no gratuito | ✅ tabela "Edição operacional da OS: Completa" + `.plans-rules` |
| Diferenciar edição operacional vs personalização visual | ✅ `.plans-rules` + tabela; personalização visual recurso separado por plano |
| Não inventar benefícios | ✅ só itens reais + "Em validação"/"Em homologação"/"Em breve" honestos; `.disclaimer` "Nenhuma cobrança..." |

### 7. EXPERIÊNCIA VISUAL

- ✅ ícones profissionais consistentes (SVG; sem emoji; tema SVG sun/moon; features; CTAs).
- ✅ aproveitamento horizontal em monitores grandes (`@media(min-width:1600px){.wrap{max-width:1480px}}`, 2000→1600; validado 1920/2560 sem overflow).
- ✅ legibilidade de textos secundários (`.tiny` 10→11px; `.nx-tiny`; `.metric-label`; `.comm-pct`; `.nx-*`; contraste reavaliado 100).
- ✅ microinterações em botões/gráficos (hover, `nx-grow`, `reveal`, transições, `aria-pressed`, focus-visible).
- ✅ animações discretas de entrada (`reveal` IntersectionObserver + `nx-dash`), sem peso.
- ✅ profundidade moderada (sombras discretas, tokens), sem exagero.
- ✅ temas claro/escuro preservados (`.light`; logo light/dark; `aria-pressed`; localStorage); reavaliado 100/100/100 nos dois.
- ✅ `prefers-reduced-motion:reduce` → `animation:none`, `scroll-behavior:auto`, `nx-grow` off; verificado.

**Não utilizado (conforme pedido):** neon; gradientes exagerados; animações pesadas; 3D desnecessário; emojis no lugar de ícones; depoimentos fictícios; números comerciais inventados; funcionalidades inexistentes.

### 8. HOMOLOGAÇÃO FINAL

Ver seções 3–5 + anexos.

---

## 2. Resultados comparativos (antes vs depois)

### 2.1 Lighthouse (`browser.lighthouse`; não emula dispositivo / não mede performance nesta integração)

| Categoria | Antes (checkpoint) | Depois claro | Depois escuro |
|---|---|---|---|
| Acessibilidade | 100 | **100** | **100** |
| Best Practices | 100 | **100** | **100** |
| SEO | 100 | **100** | **100** |
| Falhas | 0 | **0** | **0** |

Regressão introduzida e **corrigida dentro da etapa**: contraste do `.head-cta` (branco sobre `--blue` 2.79→`#1268df` 5.16) e `.os-meta` (muted→#fff). `label-content-name-mismatch` preservado resolvido.

### 2.2 Console / rede
- 0 erros de console; 0 pageerror; 0 erros de rede; sem novos requests além de `logo-dark.png`.

### 2.3 Responsividade (Playwright; `scrollWidth <= clientWidth`; 0 overflow fora de scroll interno)

| Largura | 360 | 390 | 768 | 1024 | 1366 | 1920 | 2560 |
|---|---|---|---|---|---|---|---|
| Antes | ✅ | ✅ | (header overflow após CTA→corrigido) | — | ✅ | ✅ | ✅ |
| Depois | **✅** | **✅** | **✅** | **✅** | **✅** | **✅** | **✅** |

Verificado navegação, menu, CTA, gráficos, tabelas (scroll interno `.plans-compare`), simulador, OS, dashboard, planos em todas. `.nx-dash-body` colapsa ≤900; `.nx-dash-kpis` 2col; `.os-photos` 2col ≤620; `.os-meta` ok. Cabeçalho `flex-wrap`.

### 2.4 Teclado / foco / leitor de tela
- Tab navega CAR SERVICE→Recursos→Comissões→…→CTA→tema→hero→…; sem armadilhas; `:focus-visible`; `aria-pressed`; `aria-label`; `aria-hidden`; semântica; `alt=""` decorativo; `.os-photo` `role=img`+label; nomes acessíveis = texto visível (lighthouse 100).
- `prefers-reduced-motion` verificado. **Pendência honesta:** leitor de tela real (NVDA/VoiceOver) não testado neste ambiente.

### 2.5 Desempenho (antes vs depois; localhost, cache a frio; não é score Lighthouse Performance)

| Métrica | Antes | Depois |
|---|---|---|
| FCP | ~84 ms | **~76 ms** |
| LCP | ~788 ms | **~76 ms** (após render; elemento `<h1>`) |
| CLS | 0 | **0** |
| INP | não mensurável | **não mensurável nesta integração**; interações sem bloqueio; animações só transform/opacity |
| Load | ~58 ms | **~53 ms** |
| Requests | 5 | **6** (+`logo-dark.png`); sem bundle JS; sem libs; sem serviços pagos |
| Bytes (transferidos) | — | **~55 KB** (cache a frio ~ fonte + 2 logos + woff2) |
| Fontes | Manrope+DM Mono `display=swap` | **inalterado**; `<link rel="preconnect">` para fonts.googleapis.com + fonts.gstatic.com; sem `preload` (sem ganho comprovado) |
| Imagens | logo.png | **+ logo-dark.png**; `image-aspect-ratio` ok; sem otimização sem ganho comprovado |
| JS desnecessário | nenhum | **nenhum**; JS inline pequeno; `renderComm`/`renderCommBars`/`renderOs` incrementais; IntersectionObserver |
| Animações/CPU | discretas | **discretas**; `transform/opacity`; sem `will-change` abusivo; `prefers-reduced-motion`; sem loops |

### 2.6 Comercial
- ✅ funcionalidades anunciadas = reais; homologação honesta; preços aprovados; teste Premium; anúncios (gratuito discreto / pagos sem / nunca PDF); edição operacional vs visual; **nenhum pagamento/cadastro/envio real**; dados fictícios; nada inventado.

### 2.7 Funcionais (re-testados após evolução; tudo anterior continua)
- comissões: troca mecânico; simulador; cálculo; gráfico; produtividade; `%`; `#comm-pct`; `#comm-*`;
- OS: swatch; logomarca; totals; checklist; assinatura; fotos; PDF; nº/data; `#os-*`;
- planos: `#annual`; preços; economia; regras; teste; `.plans-compare`;
- tema; navegação; scroll-margin; ícones; teclado; `prefers-reduced-motion`; console 0.
- IDs/classes preservados (`#comm-metric`, `#comm-metric-label`, `#comm-list`, `#comm-bars`, `#comm-gross/#comm-disc/#comm-net/#comm-comm`, `.bar-group`, `.alt`, `.bar-labels`, `#comm-chart-title`, `.comm-sim`, `#sim-*`, `.closing*`, `#comm-*`; `#os-doc/#os-head/#os-logo/#os-shop/#os-cliente/#os-veiculo/#os-items/#os-sub/#os-desc/#os-total`, `.os-*`, `.os-totals`, `.os-check`, `.os-pdf`, `.os-pdf-*`, `#os-shop-input`, `.sw`, `.os-swatches`, `.os-actions`, `.os-controls`, `.os-check`, `.os-block`; `#annual`, `.price`, `.plan`, `.plans-compare`, `.plans-note`, `#features`, `.feature-icon`, `.soon`, `.hero-summary`, `.hero-*`, `#theme`, `a.brand`, `.brand`, `.nav`, `#top`, `#recursos/#demo/#comissoes/#ordens/#planos/#downloads`; `#theme`...).

---

## 3. Arquivos alterados

**Código:**
- `index.html`:
  - CSS: `.brand*` (transparente + swap `.logo-light/.logo-dark` + `.brand-word`), `.head` reduzido, `nav` legibilidade/wrap, `.head-cta`, `scroll-margin` + `scroll-padding`, `.nx-dash*`, `.nx-kpi`, `.nx-os-*`, `.feature-icon svg`, `.comm-pct/.comm-legend/.comm-prod/.prod-item/.bar-val`, `.comm-sim`, `.os-meta`, `.os-photos/.os-photo`, `.os-pdf-meta`, `.os-pdf` A4, `.plans-highlight`, `.plans-rules`, `.plan-badge`, `.tiny`, `.wrap` large, `@media prefers-reduced-motion`, mantido resto;
  - HTML: header CTA + theme SVG; brand logo-swap; hero título/subtítulo + `.nx-dash`; OS `.os-meta` + `.os-block Fotos` + `.os-pdf-meta`; planos `.plans-highlight` + `.plans-rules` + linhas (anúncios/edição); corrigir `<h3>…</h4>`→`<h3>…</h3>`;
  - JS: `FEATURE_ICONS`; render `.feature-icon` SVG; `renderComm` +`#comm-pct`; `renderCommBars` valores/tooltip/produtividade; tema `setThemeLabel` SVG + `aria-pressed` (sem `aria-label` conflitante); **nenhuma alteração em `COMMS`, `COMMS[].pct`, `fmt`, `sim-add`, `renderOs`, `OS_STATE`, `data-os`, `data-comm`, `data-price`, `#annual`, totais, cálculos**;
  - preservado `#annual` JS; `#os-shop-input`; swatches; `renderCommBars` contrato `.bar-group`.
- `preview-ui/assets/logo-dark.png` **(novo; original `logo.png` intacto)**.
- `preview-ui/assets/logo.png` **não modificado**.

**Relatórios/artefatos:**
- `RELATORIO-EVOLUCAO-VISUAL-PREMIUM-NEXVION.md` (este relatório).
- `screenshots/` (antes, checkpoint) + `screenshots-after/` (depois).

**Não alterados:** site oficial; `RELATORIO-EVOLUCAO-SITE-NEXVION.md`; `RELATORIO-HOMOLOGACAO-FINAL-SITE-NEXVION.md`; design docs; Car Service; Control; produção; bancos; pagamentos; Codex.

---

## 4. Screenshots antes e depois

**Antes (checkpoint `screenshots/`):** `screenshots/full-page-{360,390,768,1024,1366,1920,2560}.png`, `screenshots/theme-light-1440.png`, `screenshots/theme-dark-1440.png`, `screenshots/section-comissoes-1440.png`, `screenshots/section-ordens-1440.png`.

**Depois (`screenshots-after/`):** `screenshots-after/full-page-{360,390,768,1024,1366,1920,2560}.png`, `screenshots-after/theme-light-1440.png`, `screenshots-after/theme-dark-1440.png`.

> Honestidade: este modelo não consegue renderizar imagens; a verificação automática usou geometria + CSS computado + árvore de acessibilidade + Lighthouse; revisão visual humana recomendada. Nenhum screenshot real autorizado do sistema foi usado; hero é recriação fiel com dados fictícios.

---

## 5. Pendências honestas

1. Nenhum screenshot **real autorizado** do sistema fornecido; hero é recriação fiel + fictícia. (Requirement contempla fallback.)
2. **Leitor de tela real** não testado; conformidade por axe-core + árvore + Lighthouse 100.
3. **Lighthouse Performance** não emitido por esta integração; métricas medidas (FCP/LCP/CLS/etc.) + performance anterior preservada; sem score oficial.
4. **Lighthouse mobile** não disponível; equivalência via Playwright; `chrome-devtools` indisponível neste ambiente.
5. **INP** não mensurável nesta integração; sem long-task comprovado; microinterações só transform/opacity.
6. `.alt` (barra secundária) reinterpretada visualmente como **base líquida** para legenda honesta (não muda cálculo; removido `×0.6` artificial). Original preservado no checkpoint.
7. Fotos da OS são **placeholders fictícios**; quando o sistema real tem anexos/fotos elas aparecem; nenhuma imagem real inventada.
8. **Anúncios no plano gratuito** e regras de PDF informados conforme solicitado; **não** há anúncio real adicionado no site/preview nem no PDF; sem contratação; sem pagamento.
9. `scroll-padding-top` convertido para `scroll-margin-top` + `scroll-padding-top:0`. Offset verificado 96px.
10. `<h3>…</h4>` pré-existentes corrigidos. Nenhum conteúdo removido.

---

## 6. Skills utilizadas

`browser` (validação real), **Playwright** (responsividade, interações, screenshots, `prefers-reduced-motion`, teclado, console), Lighthouse/axe (a11y/SEO/best-practices claro+escuro), princípios de **frontend design / UI-UX** / **web-design-guidelines** / **acessibilidade**; identidade oficial; `prefers-reduced-motion`; sem dependências novas; sem serviços pagos. (Orientação: superpowers; execução conforme instrução "sem aprovações intermediárias".)

---

## 7. Restrições absolutas respeitadas

- ❌ Nenhum push, merge ou deploy.
- ❌ Site oficial não modificado.
- ❌ Car Service / Control não alterados.
- ❌ Auditoria do Codex não interferida.
- ❌ Bancos de produção não modificados.
- ❌ Nenhum serviço pago contratado.
- ❌ Nenhuma funcionalidade aprovada removida; nenhum teste anterior sacrificado; nenhum pagamento/cadastro/envio real; nada inventado.
- ✅ **Checkpoint local criado antes das alterações:** `checkpoint-pre-evolucao-visual-premium`.
- ✅ Commits **locais** apenas.
- ✅ Preview em `http://localhost:8080/`.

---

## 8. Conclusão

Evolução visual premium aplicada **sem recriar o site nem remover funcionalidades**. Logomarca transparente + adaptação light/dark; cabeçalho reduzido e legível + CTA comercial + scroll-margin; hero com título/subtítulo novos + dashboard sofisticado fiel (dados fictícios); recursos com SVG profissional; comissões enriquecidas (lógica intacta); OS com PDF A4 profissional + nº/data + fotos + customização + checklist + assinatura; planos com teste Premium destacado + economia + regras de anúncios/PDF + edição vs personalização; preços aprovados preservados; **Lighthouse 100/100/100 claro + escuro**; responsivo 360→2560; a11y; `prefers-reduced-motion`; performance mantida/melhorada; tudo re-testado. **Aguardando autorização para publicação** (nada foi publicado).

---

## 8. MOBILE-FIRST (etapa adicional solicitada)

Continuação da evolução visual premium; aplicado **após** homologação, **sem remover nada**; checkpoint anterior `checkpoint-pre-evolucao-visual-premium` + commit anterior desta etapa.

- **Menu hambúrguer moderno:** `<button class="nav-toggle" id="nav-toggle">` (44×44, SVG, `aria-label` Abrir/Fechar menu, `aria-expanded`, `aria-controls="nav-main"`); `<nav id="nav-main">`; toggle JS + `Escape` + fechar ao navegar; **não** emoji; preserva 6 links + CTA `.head-cta` + `#theme` em `.head-actions`; verificado abrir/fechar/`aria-expanded`/sem overflow.
- **Cabeçalho mobile-first:** reestruturado `.head` (`.brand` | `.head-actions` | `nav`); `@media(max-width:900px)`, `#nav-main.open`, `order`, `flex-basis`; header menor; `.brand img` transparente; scroll-margin. Funciona em toque + teclado.
- **Touch targets ≥44px:** `.nav-toggle`, `#theme`, `.btn`, `.head-cta`, `.price-toggle`, `.sw` 30→44px; `touch-action:manipulation`; `-webkit-tap-highlight-color`; hover/active/focus.
- **Demonstrações interativas adaptadas:** `.comm`/`.os-layout` colapsam; `.nx-dash-*`; `.closing-grid`; `.os-*`; `.sw`; `#sim-*`; re-testado em 360/390; **sem rolagem horizontal**.
- **Gráficos responsivos:** `.bars`, `.nx-dash-bars`, `min-width:0`, heights, `.closing-grid`, labels; `role=img`/`aria-label`; `prefers-reduced-motion`.
- **Planos verticais em mobile:** `@media(max-width:620px){.grid.pricing{grid-template-columns:minmax(0,1fr)}}` + `.plans-compare` scroll interno; **preços/regras preservados**; teste Premium destacado.
- **Prévia da OS adaptada:** `.os-pdf` A4 `max-width`, `overflow:auto`, colapsa; `.os-photos`; `.os-meta`; sem overflow.
- **Carregamento rápido em redes móveis:** sem bundle; sem libs; `preconnect`; `loading="lazy"`+`decoding="async"` em OS logos; `width/height`; `display=swap`; CLS 0; FCP/LCP baixos; `@media reduced-motion`; `touch-action`; sem serviços pagos.
- **Sem rolagem horizontal:** verificado `scrollWidth<=clientWidth` em **360,390,768,1024,1366,1920,2560**; scroll interno apenas `.plans-compare`/`.os-pdf`.
- **Skills:** `browser`, `ui-ux-pro-max`, `web-design-guidelines` + `@media`, `color-scheme`, `scroll-margin-top`, skip-link, `focus-visible`, `aria-*`, semântica, `prefers-reduced-motion`, `tabular-nums`, `text-wrap`, `touch-action`, `min-w-0`, `preconnect`, alt/`width`/`height`, etc.
- **Outros ajustes Web Interface Guidelines:** `<a class="skip-link" href="#top">`; `:focus-visible`; sem `transition:all`; sem `outline:none`; `color-scheme` dark/light; `meta theme-color`; `<img>` `width/height`; `alt=""`; `aria-hidden`; label; `aria-live` n/a; `autocomplete` preservado; `scroll-margin-top`.
- **`favicon`** (`logo.png`) + **`robots.txt`** adicionados; 404 favicon/robots evitados; SEO/best-practices mantidos; sem erros de console.

### Revalidação mobile-first
- Lighthouse **100/100/100 claro + escuro**; **0** falhas; **0** erros console/rede.
- **Playwright** nas 7 resoluções + menu hambúrguer + teclado + `prefers-reduced-motion` + interações; **0** overflow; `.sw`/CTA/`.nav-toggle` 44px; `.pricing` 1 coluna.
- **Funcional preservado** (comissões/cálculo, OS, planos `#annual`, tema, navegação, skip-link, CTA, hambúrguer, SEO/a11y/perf).
- **Screenshots** `screenshots-after/` incluindo `mobile-menu-open-390.png`, `section-ordens-390.png`, `section-planos-390.png`.

---

## 9. HOMOLOGAÇÃO VISUAL APROVADA — ESTADO FINAL + PREPARAÇÃO PARA PUBLICAÇÃO (NÃO EXECUTADA)

**Homologação:** aprovada pelo usuário ("HOMOLOGAÇÃO VISUAL APROVADA. Versão desktop e mobile aprovada."). **Nenhuma nova alteração visual** nesta etapa. **Sem push / merge / deploy. Sem alterar produção. Sem interferir na auditoria do Codex. Aguardando autorização expressa para publicação.**

### 9.1 Preservação integral do design atual
- `index.html` **inalterado** nesta etapa; nada removido; nenhum token/componente/CSS/JS/HTML alterado visualmente. Diff vs HEAD vazio.
- Car Service / Control / site oficial / produção / bancos / serviços pagos intocados. Preços e regras aprovadas preservados. Dados fictícios preservados.

### 9.2 Confirmação de que todas as alterações estão commitadas
- `git status --porcelain` vazio. **Árvore limpa.** Tudo commitado.
- Branch `feat/evolucao-comercial-saas`.
- HEAD (site final): `041405a493356f48cae1e79feba0601f1ff90151` + este relatório (commit local subsequente).
- Checkpoint pré-evolução: `checkpoint-pre-evolucao-visual-premium`. Histórico local completo.
- **Tag local de versão final:** `nexvion-site-final-publicacao`.
- `index.html`, `preview-ui/assets/logo.png`, `preview-ui/assets/logo-dark.png`, `robots.txt`, `screenshots/`, `screenshots-after/`, `RELATORIO-*`, `docs/` commitados.

### 9.3 Versão final preparada para publicação
- Conteúdo servível estático em `index.html` + `preview-ui/` + `robots.txt`. Sem build/dependências. Sem pacotes. Sem serviços pagos.
- Caminho de publicação preparado **mas não executado** (ver 9.5).

### 9.4 Endereço oficial preservado
- **Oficial:** `https://wbergson2014-collab.github.io/nexvion-site/`.
- `<link rel="canonical" ... href="https://wbergson2014-collab.github.io/nexvion-site/">` **inalterado**; `og:url` inalterado. Repositório `wbergson2014-collab/nexvion-site`. Nada migra domínio. (Publicação futura seria sobre `main`, mesma URL.)

### 9.5 Procedimento de PUBLICAÇÃO (documentado; NÃO executado; exige autorização expressa)

> Pré-requisito: usuário autoriza expressamente "publicar/push/merge/deploy". Hoje não autorizado.

1. `cd` no worktree da branch `feat/evolucao-comercial-saas`.
2. `git status --porcelain` vazio; `git pull --rebase`; reexecutar smoke (Lighthouse 100/100/100 claro+escuro; responsividade 360–2560 + mobile; 0 console; interações; preços; dados fictícios; sem pagamento).
3. Backup/tag rollback no alvo atual: `git tag backup-main-pre-publish <main-atual>`; `git push origin backup-main-pre-publish`. (main atual = `068aae1`.)
4. (Autorizado) `git checkout main`; `git merge --no-ff feat/evolucao-comercial-saas`; `git push origin main`. (Sem merge agora.)
5. GitHub Pages rebuild na mesma URL. Verificar `https://wbergson2014-collab.github.io/nexvion-site/`: página carrega, canonical, `robots.txt`, `favicon`, `logo.png`, `logo-dark.png`, `preview-ui/`, sem 404, sem console, Lighthouse, mobile, `#comissoes`/`#ordens`/`#planos`, dados fictícios, sem pagamento.
6. (Alternativa sem merge: `git push origin feat/...` + configurar Pages branch; endereço preservado; não executado.)

### 9.6 Procedimento de ROLLBACK (documentado; NÃO executado; exige autorização expressa)

1. Sem ações novas necessárias no site local. Site é estático; rollback = restaurar commit + rebuild.
2. `git checkout main`; `git push origin backup-main-pre-publish:main` **ou** `git revert -m 1 <merge-sha>`; **ou** `git reset --hard 068aae1 && git push --force-with-lease origin main`. (Autorizado; não executado.)
3. Rebuild GitHub Pages. Verificar URL oficial restaurada. Não tocar produção/DB. Nada foi publicado; nada a desfazer hoje.
4. Volta segura ao preview local `http://localhost:8080/`. Restauração integral do design = checkout `nexvion-site-final-publicacao` (ou `checkpoint-pre-evolucao-visual-premium` para estado anterior).

### 9.7 Preview local mantido
- `python -m http.server 8080 --bind 0.0.0.0 --directory "C:\Projetos\Guia-Visual-Rotas\work\nexvion-site-evolucao-comercial"`.
- `http://localhost:8080/` (200) + `http://<IP-local>:8080/`. Preview ativo. **Não destruído.**

### 9.8 Restrições reafirmadas
- ❌ Sem push / merge / deploy. ❌ Sem produção. ❌ Sem novas alterações visuais. ❌ Sem Car Service/Control. ❌ Sem Codex. ❌ Sem produção DB. ❌ Sem serviços pagos. ❌ Nada publicado.
- ✅ **Aguardando autorização expressa para publicação.**

---

## 10. PUBLICAÇÃO OFICIAL EXECUTADA (autorização expressa concedida)

**Autorização:** usuário concedeu "AUTORIZAÇÃO CONCEDIDA PARA PUBLICAÇÃO" após homologação visual aprovada. **Sem novas alterações visuais.** Este relatório **não é exposto** no site publicado. Seção 9 (pre-publicação) fica superada por esta.

### 10.1 Estado da árvore antes da publicação
- `git status --porcelain` vazio. Tudo commitado. Branch `feat/evolucao-comercial-saas`. Checkpoint rollback `rollback-publicado-pre-publish` = `068aae1`.
- `origin/main` verificado (`068aae1`) antes; **alterações de outros agentes preservadas**; trabalho local do usuário não sobrescrito; **não** tocado `nexvion-site-main`; **não** tocado Car Service/Control/Central histórico/DB/ShardCloud/Codex.

### 10.2 Publicação executada (exclusivamente site comercial)
- **Push** `feat/evolucao-comercial-saas` → `origin`.
- **Merge** `--no-ff` `feat` → `publish` (`origin/main`); **não expor** relatórios técnicos nem screenshots de testes no site: removidos do `publish` (`RELATORIO-*`, `screenshots/`, `screenshots-after/`, `docs/`); permanecem commitados no `feat`. 
- **Push** `publish` → `origin/main`. `origin/main` = `2ce27b00f1d86ca823cede221086d632a0777e72`. **Merge** + **deploy** (GitHub Pages) executados **só para `nexvion-site`.**

### 10.3 Endereço oficial + infra preservados
- **Oficial:** `https://wbergson2014-collab.github.io/nexvion-site/`. HTTPS. Domínio, DNS, infraestrutura de hospedagem, `main`, GitHub Pages preservados; canonical inalterado. Nada migra.

### 10.4 Commit publicado
- `origin/main` = **`2ce27b00f1d86ca823cede221086d632a0777e72`** (merge + remoção de artefatos). Site estático `index.html` + `preview-ui/` + `preview-3d/` + `robots.txt` + `README.md`.

### 10.5 Validação em produção (após rebuild)
- Domínio oficial **200** HTTPS; título `NEXVION Car Service`; **h1** novo `Sua oficina sob controle…`; canonical; favicon; `robots.txt` 200; `logo.png` + `logo-dark.png` 200; `preview-ui` 200; `preview-3d` intacto.
- **Lighthouse produção 100/100/100** (a11y/SEO/best practices) **0** falhas; **0** erros console; **0** HTTP≥400; sem exposição de relatórios/screenshots/arquivos internos/credenciais; sem pagamento real; sem download não homologado; homologação preservada; preços/design/SEO/a11y/mobile preservados.
- **Playwright produção:** sem overflow 360–2560 + mobile; hambúrguer; tema claro/escuro; comissões (R$ 104,40 Bianca); OS (swatch→`#5b4bd8`); `#annual` (R$0/40/80→R$0/432/864); interações intactas; dados fictícios.

### 10.6 Procedimento de ROLLBACK (não executado; pronto; exige autorização expressa)
- Checkpoint: tag `rollback-publicado-pre-publish` = `068aae1` (main anterior). 
- Reverter merge: `git checkout main; git revert -m 1 2ce27b0; git push origin main`. 
- **ou** restaurar main: `git push origin rollback-publicado-pre-publish:main` (ou `git reset --hard 068aae1 && git push --force-with-lease origin main`, autorizado). 
- Rebuild GitHub Pages; verificar URL. Não tocar produção/DB; restaurar design via `nexvion-site-final-publicacao` ou `checkpoint-pre-evolucao-visual-premium`. 
- Se ocorrer falha crítica, executar rollback.

### 10.7 Preview local mantido
- `http://localhost:8080/` + rede `http://<IP-local>:8080/`. Não destruído. 

### 10.8 Não tocado
- NEXVION Car Service; NEXVION Control; Central histórico; bancos; ShardCloud; auditoria Codex; contas/licenças; pagamentos; downloads não homologados; produção exceto site comercial autorizado.