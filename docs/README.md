# Documentação — Refatoração do Portfólio KalilPock

**Status:** refatoração executada (Fases 1–4). Plano e registro de execução em [`../../plans.md`](../../plans.md). Este diretório guarda o histórico do planejamento e os documentos de apoio.

## Índice

| Documento | Conteúdo | Fase |
| --- | --- | --- |
| [`plano-refatoracao.md`](plano-refatoracao.md) | Plano aprovado: posicionamento, regras de redação, arquitetura das seções e fases de execução | Referência histórica |
| [`mapeamento-atual.md`](mapeamento-atual.md) | Inventário do estado do projeto antes da refatoração: onde cada texto vivia, o que era hardcoded, acoplamentos | Fase 1 (histórico) |
| [`copy-proposta.md`](copy-proposta.md) | Rascunho de copy e SEO usado como base na Fase 3; a copy final está no código (`src/data/` e componentes) | Fase 3 (histórico) |
| [`decisoes-pendentes.md`](decisoes-pendentes.md) | Decisões levantadas no planejamento e como foram resolvidas | Resolvidas |
| [`checklist-revisao.md`](checklist-revisao.md) | Critérios de aceite, matriz de coerência Stack × Projetos e checklist de revisão final | Fase 4 |

## Regra de trabalho

- Alterações de conteúdo devem manter a coerência entre Stack, tags dos projetos e afirmações do Sobre.
- Antes de publicar, rodar `npm run check` e `npm run build` e revisar os links externos.

## Observação sobre deploy

O workflow `.github/workflows/deploy.yml` ignora mudanças apenas em `README.md`, `deploy/**` e `.github/**`. Alterações em `docs/**` disparam o deploy do GitHub Pages. Se não for desejado, avaliar na Fase 2 a inclusão de `docs/**` em `paths-ignore` (alteração de configuração, fora do escopo atual).
