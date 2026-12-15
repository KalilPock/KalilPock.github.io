# KalilPock.github.io

Portfólio pessoal de Kalil Maciel Pock: desenvolvedor back-end (Java/Spring Boot
e Node.js), entrega web com Astro e docência técnica. Site estático gerado com
Astro, publicado no GitHub Pages.

**Stack:** Astro 7 · Tailwind CSS 4 · Motion (vanilla) · TypeScript

## Rodando

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run preview  # serve o build
npm run check    # astro check (tipos + templates)
```

Requer Node **≥ 22.22** (veja `.nvmrc`).

## Onde editar

O conteúdo das seções fica em `src/data/`:

| Arquivo | Conteúdo |
| --- | --- |
| `site.ts` | nome, descrição, links, e-mail, local, hero e sobre; também alimenta `<title>`, meta description e Open Graph |
| `stack.ts` | grupos de tecnologias (Back-end & Dados, Front-end, Infraestrutura & DevOps) |
| `projects.ts` | estudos de caso (FastTique, Isótopos e Landing Pages) com problema/contexto, arquitetura, tags, links e destaque |
| `teaching.ts` | seção de ensino (escopo e tópicos) |
| `homelab.ts` | tipos + leitura de `homelab.json` (infraestrutura; não renderizado no site) |
| `homelab.json` | estatísticas do Pi-hole (gerado) |

Títulos, descrições e parágrafos de algumas seções estão nos próprios
componentes: `src/components/sections/` (`About`, `Stack`, `Projects`,
`Contact`) e `src/components/base/` (`Footer`, `Seo`).

Ajustes visuais: `src/styles/global.css` (tokens em `@theme`) e
`astro.config.mjs` (fontes, site, sitemap).

Seções: `src/components/sections/`, primitivos: `src/components/ui/`,
efeitos: `src/scripts/`.

## Assets

- `public/avatar.svg` — avatar (SVG)
- `public/og.png` — Open Graph 1200×630
- `public/favicon.svg`

## Homelab

O Homelab não aparece mais na superfície do site (nem nos cards de projetos).
A coleta de estatísticas do Pi-hole continua documentada aqui porque faz parte
da infraestrutura do repositório: o servidor coleta e commita
`src/data/homelab.json`, e o CI não acessa a LAN. Instalação, segredos e
systemd em [`deploy/homelab/README.md`](deploy/homelab/README.md).

O componente `HomelabStats.astro` não é renderizado em `src/pages/index.astro`.
Os scripts `predev`/`prebuild` ainda executam `scripts/fetch-homelab.mjs --if-env`
(que não faz nada sem `PIHOLE_URL`/`PIHOLE_API_KEY`).

Coleta local (opcional):

```bash
cp .env.example .env    # preencha PIHOLE_URL / PIHOLE_API_KEY
npm run fetch:homelab   # grava src/data/homelab.json
```

## Deploy

O workflow `.github/workflows/deploy.yml` roda em push para `main`:
`check` → `build` → `upload-pages-artifact` → `deploy-pages`.

No GitHub: **Settings → Pages → Source: GitHub Actions**.

Commits automáticos do homelab (sem `[skip ci]`) disparam o deploy normalmente.
