# Proposta de Copy e SEO (rascunho para revisão — Fase 3)

> **Documento histórico.** A copy final aplicada está em `src/data/` e nos componentes de seção; as diferenças em relação a este rascunho seguem as decisões registradas em [`decisoes-pendentes.md`](decisoes-pendentes.md) e em [`../../plans.md`](../../plans.md).

Rascunho baseado no plano. Textos marcados com **[validar]** dependiam de confirmação em [`decisoes-pendentes.md`](decisoes-pendentes.md).

## Regras aplicadas

- Sem travessões em excesso, sem adjetivos vazios, sem frases simétricas de efeito.
- Cada parágrafo diz o que foi feito e como, com decisão técnica explícita.
- Sem repetição entre Sobre e Ensino.
- Sem menção a "autônomo", "freela", "em andamento", Kotlin, React Native, "Estudando".

## Hero

| Campo | Proposta |
| --- | --- |
| Eyebrow / cargo | `desenvolvedor back-end · java & node.js` |
| `h1` (mantido) | `KalilPock` |
| Subtítulo (2 linhas, texto do plano) | `Projeto e construo APIs, sistemas transacionais e arquitetura de dados em Java (Spring Boot), Node.js e PostgreSQL — do banco de dados ao deploy em servidores Linux.` |
| Localização | `Curitiba, PR` (mantida na linha de chips ou em `secondary` curto, se definido) |
| Tags rápidas | `Java · Spring Boot` · `Node.js · PostgreSQL` · `Astro · Docker · Linux` |
| CTAs | `Ver projetos` (primário) · `GitHub` · `LinkedIn` |
| Remover | tagline atual sobre "ponta a ponta"; `secondary` sobre "autônomo/homelab"; chips com react native, kotlin e homelab |

Observações de layout: o Hero hoje renderiza `secondary` como segundo parágrafo; o plano prevê apenas o subtítulo. Sugestão: remover `secondary` ou usá-lo para "Curitiba, PR · disponível para oportunidades em times de produto" (frase opcional, confirmar preferência). O selo "disponível" abaixo do avatar pode permanecer ou virar "aberto a oportunidades".

## Sobre (01 — sobre)

**Eyebrow:** `01 — sobre`

**Título proposto:** `Back-end, entrega web e docência técnica`

**Descrição proposta:** `Desenvolvo sistemas em Java e Node.js, entrego interfaces em Astro e ensino back-end e banco de dados na rede pública estadual.`

**Parágrafos:**

1. **Back-end.** Trabalho com desenvolvimento back-end em Java (Spring Boot) e Node.js. No FastTique, plataforma de ingressos com split payment, implementei as regras de repasse entre produtores, o controle transacional dos lotes para evitar venda duplicada, os webhooks de confirmação de pagamento e a estrutura para múltiplos organizadores sobre PostgreSQL. No Isótopos, sistema de anotações em nuvem, a API em Node.js segue MVC com middlewares de autenticação e validação, persistindo em PostgreSQL via Supabase. **[validar detalhes técnicos do FastTique]**
2. **Entrega web.** Em parceria com agências de marketing, desenvolvi landing pages para clínicas médicas e odontológicas com Astro e Tailwind CSS. As páginas saem com JavaScript zero por padrão, o que reduz o tempo de carregamento para campanhas de tráfego pago, e são construídas com foco em Core Web Vitals, SEO técnico e responsividade.
3. **Docência.** Sou professor no Ensino Médio Técnico em Sistemas pela SEED-PR, nas disciplinas de back-end e banco de dados. Levar modelagem relacional, SQL e APIs para a sala de aula exige explicar cada decisão com clareza, o que melhora a documentação e a estrutura dos meus próprios projetos. *(Os tópicos específicos ficam apenas na seção Ensino, para evitar repetição.)*
4. **Infraestrutura.** O back-end do Isótopos roda em contêiner Docker em um servidor Linux próprio, enquanto o front-end fica hospedado na Netlify. Esse ambiente é onde testo deploy, backup e monitoramento antes de aplicar o mesmo processo em projetos maiores.

**Facts (painel lateral):**

| Label | Valor proposto |
| --- | --- |
| Atuação | Desenvolvedor Back-end (Java & Node.js) |
| Formação | Análise e Desenvolvimento de Sistemas — Universidade Positivo *(manter)* |
| Ensino | Ensino Médio Técnico em Sistemas — SEED-PR *(manter)* |
| Local | Curitiba, PR *(manter)* |
| Foco | APIs, sistemas transacionais e dados relacionais |

## Stack (02 — stack)

**Eyebrow:** `02 — stack`

**Título proposto:** `Stack que sustenta os projetos` *(alternativa: manter "Ferramentas que uso no dia a dia")*

**Descrição proposta:** `Tecnologias que aparecem nos estudos de caso abaixo, da camada de dados ao deploy.`

| Grupo | Blurb | Itens |
| --- | --- | --- |
| Back-end & Dados | APIs, regras de negócio e persistência relacional. | Java, Spring Boot, Node.js, JavaScript, TypeScript, PostgreSQL, Supabase, APIs REST |
| Front-end (Entrega & Performance) | Interfaces estáticas e rápidas para conversão. | Astro, Tailwind CSS, HTML5, CSS3 |
| Infraestrutura & DevOps | Onde os serviços rodam e como o código é entregue. | Linux, Docker, Git, GitHub Actions |

Nota: com 3 grupos, ajustar o grid de `lg:grid-cols-4` para `lg:grid-cols-3` em `Stack.astro` (Fase 2). "GitHub Actions" tem como prova o workflow de deploy deste repositório (ver decisão pendente).

## Projetos / Estudos de caso (03 — projetos)

**Eyebrow:** `03 — projetos`

**Título proposto:** `Estudos de caso` *(alternativa: "Projetos e estudos de caso")*

**Descrição proposta:** `Três entregas com problema, decisões de arquitetura e links para código ou demonstração.`

### 1. FastTique — Plataforma de Ingressos com Split Payment (destaque)

- **Selo:** `destaque` / categoria `back-end`
- **Problema:** Produtores de eventos independentes perdem margem em plataformas tradicionais, que cobram taxas altas e demoram para repassar o valor das vendas.
- **Arquitetura & Engenharia:** Back-end em Java com Spring Boot e PostgreSQL. As regras de split payment calculam e registram a parte de cada organizador na mesma transação da venda; o controle de lotes usa transação com bloqueio para impedir venda duplicada; webhooks de confirmação atualizam o status do pedido; o modelo de dados já separa organizadores, eventos e lotes. **[validar cada afirmação técnica]**
- **Tags:** `Java` · `Spring Boot` · `PostgreSQL` · `Split Payment` · `REST API`
- **Links:** **[pendente]** repositório GitHub público ou, se privado, botão de arquitetura/demo ou texto "código privado sob consulta".

### 2. Isótopos — Sistema de Anotações em Nuvem

- **Categoria:** `full stack` (ou `back-end` se os filtros forem removidos)
- **Problema:** Aplicação web para organizar notas com persistência em nuvem, autenticação e baixa latência.
- **Arquitetura & Engenharia:** API em Node.js organizada em MVC, com middlewares de autenticação e validação de entrada. Persistência em PostgreSQL via Supabase. Interface em Astro e Tailwind CSS. Deploy híbrido: front-end na Netlify e back-end containerizado em Docker, rodando em servidor Linux próprio.
- **Tags:** `Node.js` · `PostgreSQL` · `MVC` · `Astro` · `Docker`
- **Links:** código `https://github.com/KalilPock/Isotopos` · demo `https://isotopo.netlify.app/login/` (validar URL ativa).

### 3. Landing Pages de Alta Performance (Parceria com Agências)

- **Categoria:** `front-end`
- **Contexto:** Três páginas institucionais e de captação para clínicas médicas e odontológicas, entregues em parceria com agências de marketing.
- **Arquitetura & Engenharia:** Construção com Astro e Tailwind CSS sobre arquitetura zero-JS por padrão. O HTML é gerado estaticamente e só recebe JavaScript onde há interação, o que reduz o tempo de carregamento e melhora Core Web Vitals (LCP, INP e CLS) em tráfego pago. Inclui SEO técnico (metadados, dados estruturados, sitemap) e layout responsivo. **[validar dados estruturados/sitemap; ajustar ao que foi realmente entregue]**
- **Tags:** `Astro` · `Tailwind CSS` · `Performance Web` · `SEO Técnico`
- **Links:** **[pendente]** exibir links/nomes das clínicas ou texto "projetos entregues via agência; detalhes sob consulta".

## Ensino (04 — ensino)

**Eyebrow:** `04 — ensino`

**Título (manter):** `Ensino back-end e banco de dados`

**Descrição (manter):** `Aulas no Ensino Médio Técnico em Sistemas, pela SEED-PR.`

**Parágrafos:**

1. Leciono back-end e banco de dados no Ensino Médio Técnico em Sistemas, ofertado pela SEED-PR. O escopo cobre modelagem de banco de dados relacional, consultas SQL, construção de APIs back-end em Node.js e Java, controle de versão com Git e arquitetura cliente-servidor.
2. As turmas partem da modelagem e de consultas para chegar à construção de uma API com autenticação e persistência. A sequência é prática: cada conceito vira exercício e cada exercício entra em um projeto maior, versionado no Git desde a primeira aula.

**Topics (card "Na sala de aula"):** `Modelagem relacional` · `SQL` · `APIs REST` · `Node.js` · `Java` · `Git` · `Arquitetura cliente-servidor`

## Contato (05 — contato)

**Título (manter):** `Vamos conversar`

**Texto (do plano, verbatim):**

> Busco oportunidades como Desenvolvedor Back-end ou Full Stack em times de produto. Se você precisa de alguém que domine banco de dados, regras de negócio no servidor e entrega de ponta a ponta, vamos conversar.

**CTAs (manter):** GitHub · LinkedIn · E-mail · Copiar e-mail.

## SEO e metadados

| Campo | Atual | Proposta |
| --- | --- | --- |
| `site.title` (`<title>`, OG, Twitter) | `Kalil Maciel Pock — Desenvolvedor Full Stack` | `Kalil Maciel Pock — Desenvolvedor Back-end Java & Node.js` |
| `site.description` (meta description, OG, JSON-LD) | `Portfólio de Kalil Maciel Pock, desenvolvedor full stack em Curitiba. Node.js, Astro, Java e Supabase; professor de back-end e banco de dados na SEED-PR.` | `Desenvolvedor back-end em Curitiba. APIs e sistemas transacionais em Java, Spring Boot, Node.js e PostgreSQL. Entrega em Astro e deploy em Linux e Docker.` |
| JSON-LD `jobTitle` (`Seo.astro`) | `Desenvolvedor Full Stack` | `Desenvolvedor Back-end` |
| JSON-LD `knowsAbout` (opcional) | não existe | `["Java", "Spring Boot", "Node.js", "PostgreSQL", "Astro", "Docker", "Linux"]` |
| `og.png` | estático 1200×630 | verificar arte e regenerar se exibir "Full Stack" ou textos antigos |
| `Footer.astro` assinatura | `full stack · ensino · homelab` | `back-end · java & node.js · curitiba` |
| `README.md` | portfólio "full stack, ensino e homelab" | atualizar descrição e seção de conteúdo após a implementação |

Contagem de caracteres da meta description proposta: 154 caracteres (dentro do limite usual de ~155–160 para snippets de busca).

## Fora do escopo de copy, mas alinhado ao posicionamento

- `public/avatar.svg`: verificar se o terminal do avatar tem texto "full stack".
- `README.md`: descrever o novo conteúdo e remover a ênfase em "homelab" como identidade principal, mantendo a documentação operacional do pipeline se ele for mantido.
