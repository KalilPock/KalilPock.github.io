# Fase 1 — Mapeamento do Estado Atual

> **Documento histórico.** Retrata o repositório antes da refatoração (leitura em 2026-12-15). O estado final está descrito em [`../../plans.md`](../../plans.md), seção 7.

Inventário feito por leitura dos arquivos em 2026-12-15, antes de qualquer alteração.

## 1. Visão geral do projeto

- Framework: Astro 7 + Tailwind CSS 4 + Motion, saída estática (`output: "static"`), publicada no GitHub Pages via `.github/workflows/deploy.yml`.
- Página principal: `src/pages/index.astro` renderiza, nesta ordem:
  `Hero` → `About` → `Stack` → `Projects` → `Teaching` → `Contact`.
  `HomelabStats` está importado apenas como comentário TODO e não é renderizado.
- Idiomas: todo o conteúdo em pt-BR. Fontes locais Inter e JetBrains Mono (`astro.config.mjs`).
- Scripts de UI: `src/scripts/main.ts` inicializa partículas, cursor, tilt, spotlight, scrollspy, filtros de projetos, contato e reveal.

## 2. Onde cada conteúdo vive

| Arquivo | Conteúdo controlado |
| --- | --- |
| `src/data/site.ts` | `name`, `handle`, `title` (SEO), `description` (SEO/OG/JSON-LD), `url`, `locale`, localização, e-mail, links, `hero` (kicker, tagline, secondary, chips), `about` (paragraphs, facts), `nav` |
| `src/data/stack.ts` | 4 grupos da seção Stack (incluindo "Estudando") |
| `src/data/projects.ts` | Tipo `ProjectCategory = "fullstack" \| "homelab" \| "ci-cd"`, interface `Project` e 3 cards (Isótopos, Homelab, Pipeline CI/CD) |
| `src/data/teaching.ts` | Título, descrição, 2 parágrafos e 3 tópicos da seção Ensino |
| `src/data/homelab.ts` + `src/data/homelab.json` | Tipos e snapshot estático do Pi-hole; consumidos por `HomelabStats.astro` e `scripts/fetch-homelab.mjs` |
| `src/pages/index.astro` | Ordem das seções e comentário TODO do HomelabStats |

## 3. Textos hardcoded fora de `src/data/`

Estes pontos não são alterados apenas editando os arquivos de dados:

| Arquivo | Texto atual | Situação frente ao plano |
| --- | --- | --- |
| `src/components/sections/Hero.astro` | `h1` "KalilPock", CTAs "Ver projetos" + "GitHub" (sem LinkedIn), status "disponível", localização ao lado dos chips | Adicionar CTA LinkedIn; reposicionar cargo/subtítulo; remover leitura de "disponível/freela" se necessário |
| `src/components/sections/About.astro` | eyebrow, título "Desenvolvo, ensino e mantenho meus próprios serviços", descrição "Desenvolvedor full stack autônomo, professor no ensino técnico e um homelab como laboratório." | Título e descrição precisam acompanhar o novo posicionamento Back-end |
| `src/components/sections/Stack.astro` | título "Ferramentas que uso no dia a dia", descrição "O que uso hoje e o que estou estudando agora." | Remover referência a "estudando"; grid está em `lg:grid-cols-4` e passará a ter 3 grupos |
| `src/components/sections/Projects.astro` | título "Projetos e experimentos", descrição, mapa `categoryLabels`, `filterTabs` (Todos, Full Stack, Homelab, CI/CD), renderização de card único com `summary` e `status` | Precisa suportar estudo de caso (problema + arquitetura) e destaque; decidir sobre filtros |
| `src/components/sections/Teaching.astro` | Estrutura de 2 colunas (parágrafos + card "Na sala de aula" com tags) | Compatível com o novo conteúdo; topics em `teaching.ts` precisam refletir o escopo detalhado |
| `src/components/sections/Contact.astro` | Parágrafo "Estou aberto a projetos como desenvolvedor full stack, consultoria e trocas sobre back-end, ensino técnico e infraestrutura." | Hardcoded; substituir pelo texto da Seção 3.6 do plano (ou mover para `site.ts`) |
| `src/components/base/Seo.astro` | `jobTitle: "Desenvolvedor Full Stack"` no JSON-LD; `title`/`description` vêm de `site.ts` | Atualizar `jobTitle` para "Desenvolvedor Back-end" |
| `src/components/base/Footer.astro` | Assinatura "full stack · ensino · homelab" | Atualizar para o novo posicionamento |
| `src/components/base/Header.astro` | Navegação gerada de `site.nav`; botão GitHub fixo | Sem mudança estrutural obrigatória |
| `src/pages/404.astro` | Título e descrição próprios | Revisar apenas se houver resquício de posicionamento |
| `README.md` | Descreve o portfólio como "full stack, ensino e homelab"; documenta pipeline do Homelab | Atualizar ao final para refletir a nova estrutura (documentação, não código) |

## 4. Acoplamentos técnicos que a Fase 2 precisa considerar

1. **Filtros de projetos:** `Projects.astro` gera botões `data-project-filter` e cards `data-project-category`; `src/scripts/projects.ts` (chamado por `main.ts`) filtra por categoria e usa as classes `fullstack`, `homelab`, `ci-cd`. Mudar o tipo `ProjectCategory` ou remover os filtros exige ajustar os dois lados em conjunto. `initProjectFilters()` já retorna cedo se não houver botões/cards, então a remoção dos filtros é de baixo risco.
2. **Cartões como estudo de caso:** a interface `Project` atual só tem `title`, `summary`, `category`, `tags`, `repo?`, `demo?`, `status?`, `featured?`. Campos como `problem`, `architecture` (ou lista de pontos) e um selo de destaque não existem; `featured` está declarado mas não é usado na renderização. Será necessária alteração de tipo + template do card (Fase 2).
3. **Grid da Stack:** `Stack.astro` usa `sm:grid-cols-2 lg:grid-cols-4`; com 3 grupos, avaliar `lg:grid-cols-3`.
4. **Homelab:** remover o card de projetos não remove automaticamente `HomelabStats.astro`, `StatCard.astro`, `homelab.ts`, `homelab.json`, `scripts/fetch-homelab.mjs`, `deploy/homelab/**`, os scripts `predev`/`prebuild`/`fetch:homelab` do `package.json`, `.env.example` ou as variáveis `PIHOLE_*` do workflow. A seção já não é renderizada. Decisão de limpeza está em `decisoes-pendentes.md`.
5. **SEO:** `site.title` e `site.description` alimentam `<title>`, meta description, Open Graph, Twitter e JSON-LD via `BaseLayout` → `Seo`. `public/og.png` é estático e pode conter o posicionamento antigo; verificar visualmente.
6. **`site.nav`:** labels "Sobre, Stack, Projetos, Ensino, Contato" batem com os ids `#sobre`, `#stack`, `#projetos`, `#ensino`, `#contato`. Não há âncora para Hero ("inicio") na navegação; o logo aponta para `/`.
7. **Numeração das seções:** os eyebrows "01 — sobre" até "05 — contato" estão hardcoded nos componentes; o Hero não tem número. O plano mantém a ordem e a numeração.
8. **`site.hero.secondary`:** existe campo e renderização, mas o plano prevê apenas o subtítulo direto; decidir se o parágrafo secundário é removido ou substituído por uma linha curta de localização/disponibilidade.

## 5. Inventário atual por seção vs. alvo do plano

### Hero
- **Hoje:** kicker "desenvolvedor full stack · curitiba"; `h1` "KalilPock"; tagline "Desenvolvo aplicações web de ponta a ponta — do back-end em Node.js e Java à interface em Astro."; secondary "Sou autônomo, professor no ensino técnico e mantenho um homelab com Pi-hole e o back-end dos meus projetos."; chips `java · node.js · astro`, `react native · kotlin · supabase`, `linux · docker · homelab`; CTAs Ver projetos + GitHub.
- **Alvo:** cargo "Desenvolvedor Back-end · Java & Node.js"; subtítulo de 2 linhas; 3 tags rápidas (`Java · Spring Boot`, `Node.js · PostgreSQL`, `Astro · Docker · Linux`); CTAs Ver projetos + GitHub + LinkedIn; sem apelo a freela.

### Sobre (01)
- **Hoje:** 3 parágrafos (full stack autônomo com Kotlin/React Native; docência; homelab/cloud) + 5 facts (Atuação, Formação, Ensino, Local, Interesses "Infraestrutura, cloud e DevOps").
- **Alvo:** 4 pilares (Back-end com FastTique e Isótopos; Entrega Web com landing pages em Astro/Tailwind; Docência SEED-PR; Infraestrutura Linux/Docker). Ajustar facts: Atuação, Interesses/Foco. Formação, Ensino e Local permanecem.

### Stack (02)
- **Hoje:** 4 grupos — "Linguagens & back-end" (Java, Node.js, JavaScript, PostgreSQL, Supabase), "Front-end & mobile" (Astro, Tailwind, HTML, CSS, React Native, Kotlin), "Infra & ferramentas" (Linux, Docker, Git), "Estudando" (GitHub Actions, Infraestrutura & cloud, DevOps).
- **Alvo:** 3 grupos — Back-end & Dados (Java, Spring Boot, Node.js, JavaScript/TypeScript, PostgreSQL, Supabase, APIs REST); Front-end (Entrega & Performance) (Astro, Tailwind CSS, HTML5, CSS3); Infraestrutura & DevOps (Linux, Docker, Git, GitHub Actions). Remover Kotlin, React Native e "Estudando".

### Projetos (03)
- **Hoje:** 3 cards — Isótopos (fullstack, featured, repo + demo, status "no ar"); Homelab (categoria homelab, sem link, featured); Pipeline CI/CD (categoria ci-cd, status "em andamento"). Filtros por categoria.
- **Alvo:** 3 estudos de caso — FastTique (destaque principal; problema + arquitetura; tags Java, Spring Boot, PostgreSQL, Split Payment, REST API; link pendente); Isótopos (problema + arquitetura; tags Node.js, PostgreSQL, MVC, Astro, Docker; repo + demo); Landing Pages (contexto + arquitetura; tags Astro, Tailwind CSS, Performance Web, SEO Técnico; links a definir). Remover Homelab e Pipeline CI/CD.

### Ensino (04)
- **Hoje:** título "Ensino back-end e banco de dados"; descrição "Aulas no Ensino Médio Técnico em Sistemas, pela SEED-PR."; 2 parágrafos, sendo o segundo idêntico ao 2º parágrafo do Sobre ("Ensinar me obriga a explicar o porquê das escolhas técnicas — e isso melhora o que eu construo."); topics "Back-end", "Banco de dados", "Node.js".
- **Alvo:** reescrita completa sem repetição; escopo técnico detalhado (modelagem relacional, SQL, APIs back-end em Node.js/Java, Git, arquitetura cliente-servidor); topics alinhados ao escopo.

### Contato (05)
- **Hoje:** parágrafo voltado a freela/consultoria; CTAs GitHub, LinkedIn, E-mail, Copiar e-mail; e-mail exibido em mono.
- **Alvo:** texto da Seção 3.6 do plano, voltado a recrutadores; manter CTAs e e-mail.

### Metadados / SEO
- **Hoje:** `title`: "Kalil Maciel Pock — Desenvolvedor Full Stack"; `description`: "Portfólio de Kalil Maciel Pock, desenvolvedor full stack em Curitiba. Node.js, Astro, Java e Supabase; professor de back-end e banco de dados na SEED-PR."; JSON-LD `jobTitle`: "Desenvolvedor Full Stack".
- **Alvo:** propostas em [`copy-proposta.md`](copy-proposta.md), `jobTitle` ajustado no `Seo.astro` e `og.png` verificado.

## 6. Resquícios do posicionamento antigo (para grep na Fase 4)

Termos presentes hoje no código e que não devem sobrar na superfície do site depois da refatoração: "full stack" (como posicionamento principal), "autônomo", "freela"/"consultoria", "Kotlin", "React Native", "Estudando"/"estudando", "em andamento", "Pi-hole", "homelab" (na copy visível; a palavra pode reaparecer apenas se necessária para descrever o servidor Linux próprio, conforme decisão), "—" em excesso.
