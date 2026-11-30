# RELATÓRIO DE EVOLUÇÃO DO SITE NEXVION CAR SERVICE

- **Data:** 29/11/2026
- **Branch:** `feat/evolucao-comercial-saas` (trabalho local; nenhum push/merge/deploy executado)
- **Preview local:** `http://localhost:8080/` (servidor `python -m http.server` na raiz da evolução)
- **Site oficial (alvo, sem alteração):** `https://wbergson2014-collab.github.io/nexvion-site/`
- **Status:** Implementação da evolução comercial concluída e validada em preview local.

---

## 1. Resumo executivo

A evolução comercial do site NEXVION Car Service foi implementada sobre a base do design
já aprovado (`068aae1`), na mesma estrutura estática (`index.html` + `preview-ui/assets`).

Foram entregues:

1. **Identidade visual premium/minimalista** preservando os tokens e a tipografia existentes.
2. **Seção exclusiva de comissões** com demonstração interativa.
3. **Seção de ordens de serviço** com demonstração interativa + prévia de PDF.
4. **Seção de diferenciais comerciais** com status honesto (implementado vs. homologação).
5. **Seção de planos** com valores aprovados e comparação de recursos.

Nenhuma funcionalidade do Car Service, do Control, banco de dados ou produção foi alterada.

## 2. Funcionalidades anunciadas (e o que foi feito)

### 2.1 Seção “Comissões” — “Sua equipe produz. A NEXVION faz as contas.”

- Título e copy com dados **fictícios**.
- Seletor interativo de 3 mecânicos demonstrativos (André C., Bianca R., Caio N.).
- Cada mecânico com lista de serviços, valor de mão de obra, desconto e comissão.
- Indicador principal (`.metric`) com comissão do mecânico.
- Cartão de **fechamento mensal** (valor bruto, descontos, base, comissão, pago).
- **Gráfico de barras** animado (`.bars` / `.bar-group`) com comissões por mecânico.
- **Simulador**: registrar serviço (tipo, valor, desconto %) → recalcula comissão
  (base = valor − desconto rateado; comissão = base × percentual).

### 2.2 Seção “Ordens de Serviço”

- Prévia visual da OS (`.os-doc`): cabeçalho com logomarca, cliente/veículo, itens,
  totais, checklist (entrada/saída) e assinatura (opcional).
- **Personalização de cores** na demonstração (swatches `A–E` → `#1268df`, `#5b4bd8`, `#0f766e`,
  `#b91c1c`, `#b45309`) aplicada ao cabeçalho e variável `--blue`.
- **Personalização de logomarca/oficina** via campo de texto (`#os-shop-input`).
- **Prévia visual do PDF** (`.os-pdf`) com dados fictícios e nota de demonstração.

### 2.3 Diferenciais comerciais

- Grid `#features` atualizado: OS, Comissões, Financeiro, Catálogo/Estoque, Operação local
  (implementados) + Acesso mobile (status “Em homologação”).
- Itens não homologados não são anunciados como disponíveis.

### 2.4 Planos e assinaturas

- Valores preservados: Gratuito R$ 0 (plano permanente), Intermediário R$ 40/mês,
  Completo R$ 80/mês, desconto anual 10%.
- Adicionado: **Teste Premium de 15 dias** e **Plano gratuito permanente**.
- Adicionada tabela de comparação de recursos por plano (`.plans-compare`).
- Toggle anual (`#annual`) mantido.

## 3. Alterações técnicas em `index.html`

- `<head>`: meta description otimizada, robots, canonical, Open Graph, Twitter Card e JSON-LD
  (`SoftwareApplication`).
- CSS: novas seções (`.comm`, `.comm-board`, `.comm-list`, `.closing*`, `.comm-sim`, `.os-layout`,
  `.os-doc*`, `.os-block*`, `.os-check`, `.os-actions`, `.os-controls`, `.os-swatches`, `.sw`,
  `.os-shop-label`, `.os-pdf`, `.plans-note`, `.plans-compare`).
- HTML: novas seções `#comissoes` e `#ordens`; nav atualizada com `#comissoes` e `#ordens`.
- JS: `COMMS`, `renderComm`, `renderCommBars`, simulador (`#sim-add`), `OS_STATE`, `renderOs`,
  controles de cor/logomarca.

## 4. Evidências e resultados

- **Console do navegador:** nenhum erro (frequência de erros = 0).
- **Lighthouse:** acessibilidade **0.97**, best practices **1**, SEO **1**.
- **Correções aplicadas:** ordem de headings (h4 → h3 nos blocos da OS), contraste do chip de
  feature e dos blocos da OS, nome acessível do toggle de tema, rótulo do botão com seta.
- **Interações validadas no navegador real:**
  - Troca de mecânico atualiza métricas, lista e fechamento.
  - Simulação de serviço atualiza comissões/list/fechamento.
  - Swatch de cor da OS atualiza cabeçalho e variável.
- **Layout:** sem overflow horizontal após ajuste de nav (`.head{flex-wrap:wrap}` ≤ 900px).

## 5. Limitações e pendências honestas

- Contraste restante detectado pontualmente (chip de feature em 2.75:1; `.soon` com alphal
  translúcido reportado) — mitigado parcialmente; Lighthouse ainda reporta `color-contrast`.
- Falta de viewport resize nativo nas tools do browser anexadas nesta sessão — validação de
  larguras exatas (360/390/768/1024/1366/1920) com viewport controlado não foi possível aqui.
- Screenshots não puderam ser lidos por este modelo (limitação de input de imagem); evidências
  visuais obtidas via acessibility tree e medições computadas.

## 6. Escopo respeitado

- Não alterado: site oficial publicado, Car Service, Control, bancos, produção, pagamentos,
  serviços pagos, push/merge/deploy, auditoria técnica em outra sessão.
- Branch preservada (`feat/evolucao-comercial-saas`) e commits anteriores preservados.
