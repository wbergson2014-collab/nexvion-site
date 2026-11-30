# Especificação de Design — Evolução Comercial do Site NEXVION Car Service

- **Data:** 2026-11-29
- **Projeto:** `wbergson2014-collab/nexvion-site` (branch `feat/evolucao-comercial-saas`)
- **Origem:** Briefing comercial do usuário (evolução do site oficial para prévia SaaS)
- **Status:** Proposta aguardando aprovação

## 1. Intent e porquê

Conforme o briefing comercial, o site oficial atual (`https://wbergson2014-collab.github.io/nexvion-site/`)
é a **prévia da plataforma NEXVION Car Service**, publicada com design aprovado, mas ainda sem as
diferenciais comerciais de alto impacto (comissões, OS profissional, etc.).

O objetivo desta evolução é elevar a página pública de uma simples prévia para uma **apresentação
comercial SaaS premium**, mantendo honestidade sobre o que já existe no produto local
(`C:\Projetos\NEXVION-CAR-SERVICE`) e o que ainda está em homologação/desenvolvimento.

## 2. Objetivos

- Apresentar os diferenciais comerciais com **apresentações visuais modernas**.
- Nova seção exclusiva de comissões: **"Sua equipe produz. A NEXVION faz as contas."**
- Nova seção de **ordens de serviço** com demonstração visual interativa.
- Apresentação interativa das principais telas do Car Service (pós-validação).
- Preservar e comparar planos comerciais aprovados (Gratuito, Intermediário R$40/mês, Completo
  R$80/mês, anual com 10% de desconto).

## 3. Não-goals / anti-goals

- Não implementar integração com produção do NEXVION Control (fase futura).
- Não habilitar pagamentos reais, contratação ou downloads reais.
- Não anunciar funcionalidades em desenvolvimento/planejadas como disponíveis.
- Não recriar o site do zero.
- Não usar excesso de efeitos, textos genéricos ou aparência de template produzido por IA.

## 4. Restrições

- Site é estático (GitHub Pages): `index.html` + pastas `preview-*`.
- Preservar identidade visual NEXVION (tokens existentes: `--bg`, `--fg`, `--card`, `--line`,
  `--blue`, `--deep`, `--surface`, `--accent`; fontes Manrope + DM Mono; temas claro/escuro).
- Não modificar o Car Service, o Control, bancos de dados nem interromper tarefas em andamento.
- Não publicar automaticamente.

## 5. Abordagens consideradas

| # | Abordagem | Veredito |
|---|-----------|----------|
| A | Evoluir a página única atual, adicionando novas seções + demos interativos no mesmo arquivo/estrutura | **Escolhida** |
| B | Reescrita em site multi-página (landing + demo + planos) | Rejeitada (risco de recriar o site do zero; conflita com diretriz) |
| C | Embutir tour interativo completo no site | Rejeitada (complexidade desnecessária para prévia comercial estática) |

## 6. Design proposto

- **Ordem das seções:** `#top` (hero) → `#recursos` → `#comissoes` (nova) → `#ordens` (nova) →
  `#demo` (existente) → `#planos` → `#downloads` → suporte/FAQ.
- **Seção Comissões:** título "Sua equipe produz. A NEXVION faz as contas." Demo com 3 mecânicos
  fictícios, dados fictícios, gráficos e indicadores, animações suaves.
- **Seção Ordens de Serviço:** demonstração visual de OS, com personalização de cores/logo na própria
  demo; dados claramente demonstrativos.
- **Seção Demonstração:** apresentação interativa das principais telas (dados fictícios).

## 7. Itens deixados ao implementador

- Implementar os demos interativos nos arquivos do site.
- Responsividade, acessibilidade e performance.

## 8. Próximos passos

Aprovação deste design → invocação de `superpowers:writing-plans` → plano → implementação na branch
`feat/evolucao-comercial-saas`.
