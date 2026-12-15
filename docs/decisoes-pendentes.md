# Decisões — Resolvidas

> Status: todas as decisões abaixo foram respondidas pelo Kalil e aplicadas nas Fases 2–4.
> Registro completo em [`../../plans.md`](../../plans.md), seção 6.

| Tema | Decisão aplicada |
| --- | --- |
| FastTique: fatos | Todos os recursos implementados, em fase de testes/Q.A. Copy fala em "implementei" e informa a fase de Q.A; não afirma que está em produção. |
| FastTique: status e link | Selo `Lançamento em janeiro de 2027`; link `https://fasttique.netlify.app/` como `front-end (prévia)`, com nota de que o back-end entra no lançamento. |
| Landing Pages: links | Só `https://oralclin.com.br/` (HTTP 200). `https://clinicaassad.com.br/` não resolve em DNS público (sem A/AAAA/CNAME; só SOA do registro.br) e ficou fora até o domínio subir. A terceira página entra em janeiro de 2027. |
| Landing Pages: métricas | Medidas em Lighthouse local (mobile) em 2026-12-15: Performance 84, FCP 0,9 s, LCP 1,6 s, TBT 610 ms, CLS 0. Não exibidas no card; publicação opcional. PageSpeed Insights via API sem chave retornou 429 (quota). |
| Isótopos | Repo e demo atuais mantidos. |
| GitHub Actions na Stack | Mantido; citado no parágrafo de Infraestrutura do Sobre como prova (deploy deste portfólio). |
| Filtros de projetos | Removidos; `src/scripts/projects.ts` apagado e chamada retirada de `main.ts`. |
| Homelab | Limpeza apenas na copy visível (cards, chips, Sobre, footer, README). `HomelabStats`, `StatCard`, `homelab.ts/json`, `scripts/fetch-homelab.mjs`, `deploy/homelab/**`, `package.json` e workflow permanecem. |
| Normalização de termos | `Tailwind CSS` em todos os lugares; `APIs REST` na Stack e `REST API` como tag do FastTique (conforme plano); `Supabase` incluído nas tags do Isótopos. |
| Hero | `secondary` antigo e selo "disponível" removidos; localização segue na linha de chips. |
| Sobre | Formação mantida; "Interesses" substituído por "Foco: APIs, sistemas transacionais e dados relacionais". |
| Imagens | `og.png` refeito (tinha "Desenvolvedor Full Stack", "pi-hole" e "back-end no homelab"); `avatar.svg` não continha texto de posicionamento e foi mantido. |
| `docs/**` no deploy | Não alterado nesta rodada. Opcional: incluir `docs/**` em `paths-ignore` do workflow. |
