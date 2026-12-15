# Plano de Refatoração — Portfólio KalilPock

> **Documento histórico.** Plano original aprovado; as Fases 1–4 foram executadas. Status atual, decisões finais e registro de execução em [`../../plans.md`](../../plans.md).

## 1. Objetivo e Posicionamento

Reposicionar o portfólio de "desenvolvedor generalista / freelancer" para **Desenvolvedor Back-end (Java / Spring Boot & Node.js)** com capacidade de entrega ponta a ponta (Astro, Linux, Docker) e experiência comprovada em ensino técnico.

- **Público-alvo:** Tech Recruiters, Tech Leads e Engineering Managers buscando engenheiros Back-end (ou Full Stack com viés forte em Back-end) para times de produto.
- **Tese central:** Construo APIs robustas, regras de negócio críticas (pagamentos, autenticação, dados relacionais) e sustento minhas próprias aplicações em produção com infraestrutura Linux/Docker.

## 2. Regras de Redação (Anti-IA)

- **Proibido:** Frases simétricas com travessões excessivos (`—`), adjetivos vazios ("apaixonado por tecnologia", "soluções inovadoras"), repetição de parágrafos entre seções e projetos marcados como "em andamento" sem entrega.
- **Obrigatório:** Verbos de ação concretos, decisões arquiteturais explícitas (por que escolheu tal banco, como resolveu autenticação ou split de pagamento) e 100% de coerência entre a seção *Stack* e os *Projetos* exibidos.

## 3. Arquitetura das Seções

### 3.1 Hero (Primeira Dobra)

- **Cargo/Título:** Desenvolvedor Back-end · Java & Node.js
- **Subtítulo direto (2 linhas):** Projeto e construo APIs, sistemas transacionais e arquitetura de dados em Java (Spring Boot), Node.js e PostgreSQL — do banco de dados ao deploy em servidores Linux.
- **Tags rápidas:** `Java · Spring Boot` | `Node.js · PostgreSQL` | `Astro · Docker · Linux`
- **CTAs:** `Ver projetos` + `GitHub` + `LinkedIn` (remover apelo de captação de freela do topo).

### 3.2 Sobre (01 — sobre)

Conectar os pilares sem dispersão:

1. **Engenharia Back-end:** Desenvolvimento de sistemas reais como o *FastTique* (bilheteria e split payment) e *Isótopos* (gestão de notas com autenticação e arquitetura MVC).
2. **Entrega Web & Performance:** Parceria técnica com agências de marketing entregando landing pages de alta conversão e carregamento instantâneo em Astro + Tailwind para clínicas.
3. **Docência Técnica (SEED-PR):** Professor de Back-end e Banco de Dados no Ensino Médio Técnico, o que exige domínio profundo de fundamentos (SQL, modelagem, APIs REST, boas práticas) e comunicação clara.
4. **Infraestrutura:** Ambiente próprio em Linux e Docker para hospedar APIs e testar deploys reais.

> Nota: o plano cita "3 pilares" e lista 4 itens. A leitura adotada nos documentos é: três pilares de atuação (Back-end, Entrega Web, Docência) sustentados por Infraestrutura como base transversal.

### 3.3 Stack Enxuta (02 — stack)

Remover **Kotlin**, **React Native** e a subseção "Estudando". Manter apenas o que possui prova visível nos projetos abaixo:

- **Back-end & Dados:** Java, Spring Boot, Node.js, JavaScript/TypeScript, PostgreSQL, Supabase, APIs REST.
- **Front-end (Entrega & Performance):** Astro, Tailwind CSS, HTML5, CSS3.
- **Infraestrutura & DevOps:** Linux, Docker, Git, GitHub Actions.

### 3.4 Projetos / Estudos de Caso (03 — projetos)

Remover os cards isolados de *Homelab (Pi-hole)* e *Pipeline CI/CD (em andamento)*. Reestruturar em **3 estudos de caso técnicos**:

1. **FastTique — Plataforma de Ingressos com Split Payment (Destaque Principal)**
   - *Problema:* Altas taxas e repasse lento das plataformas tradicionais para produtores de eventos independentes.
   - *Arquitetura & Engenharia:* Back-end em **Java com Spring Boot** e **PostgreSQL**. Implementação de regras de split de pagamento, controle transacional para evitar venda duplicada de lotes, webhooks de confirmação e arquitetura preparada para múltiplos organizadores.
   - *Tags:* `Java` · `Spring Boot` · `PostgreSQL` · `Split Payment` · `REST API`
   - *Links:* Repositório GitHub (ou arquitetura/demo se privado).

2. **Isótopos — Sistema de Anotações em Nuvem**
   - *Problema:* Aplicação web segura para organização de notas com persistência em nuvem e baixa latência.
   - *Arquitetura & Engenharia:* API em **Node.js** estruturada em **MVC** com middlewares de autenticação e validação, banco relacional no **Supabase (PostgreSQL)** e interface em **Astro + Tailwind**. Deploy híbrido: front-end na Netlify e back-end containerizado em **Docker** rodando em servidor **Linux** próprio.
   - *Tags:* `Node.js` · `PostgreSQL` · `MVC` · `Astro` · `Docker`
   - *Links:* Código + Demo no ar.

3. **Landing Pages de Alta Performance (Parceria com Agências)**
   - *Contexto:* Desenvolvimento de 3 páginas institucionais e de captação para clínicas médicas/odontológicas em parceria com agências de marketing.
   - *Arquitetura & Engenharia:* Construção com **Astro** e **Tailwind CSS** focada em arquitetura *Zero-JS by default*, otimização extrema de Core Web Vitals, SEO técnico e responsividade para tráfego pago.
   - *Tags:* `Astro` · `Tailwind CSS` · `Performance Web` · `SEO Técnico`

### 3.5 Ensino (04 — ensino)

- Reescrever do zero (eliminar a frase duplicada da seção *Sobre*).
- Detalhar o escopo técnico ministrado na SEED-PR: modelagem de banco de dados relacional, consultas SQL, construção de APIs back-end em Node.js/Java, controle de versão com Git e arquitetura cliente-servidor.

### 3.6 Contato (05 — contato)

Ajustar o texto para atrair recrutadores:

> "Busco oportunidades como Desenvolvedor Back-end ou Full Stack em times de produto. Se você precisa de alguém que domine banco de dados, regras de negócio no servidor e entrega de ponta a ponta, vamos conversar."

## 4. Plano de Execução (Fases)

| Fase | Escopo | Status |
| --- | --- | --- |
| **Fase 1 — Mapeamento** | Ler os arquivos atuais do projeto (`src/pages`, `src/components`, `src/data`) para entender como os textos e cards de projetos são renderizados. | Concluída (documentada em [`mapeamento-atual.md`](mapeamento-atual.md)) |
| **Fase 2 — Dados e Estrutura** | Atualizar a estrutura de dados dos projetos e da stack conforme a Seção 3, removendo itens sem lastro e adicionando o *FastTique* e o case das *Landing Pages*. | Bloqueada por [`decisoes-pendentes.md`](decisoes-pendentes.md) |
| **Fase 3 — Copywriting e SEO** | Reescrever os textos de *Hero*, *Sobre*, *Ensino* e *Contato* seguindo as regras anti-IA (Seção 2) e atualizar `<title>` e `<meta description>` da página. | Rascunho em [`copy-proposta.md`](copy-proposta.md) |
| **Fase 4 — Revisão Final** | Validar responsividade mobile/desktop, links externos, contrastes e consistência entre a stack listada e as tags dos projetos. | Critérios em [`checklist-revisao.md`](checklist-revisao.md) |
