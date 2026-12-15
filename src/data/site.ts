export const site = {
  name: "Kalil Maciel Pock",
  handle: "KalilPock",
  title: "Kalil Maciel Pock — Desenvolvedor Back-end Java & Node.js",
  description:
    "Desenvolvedor back-end em Curitiba. APIs e sistemas transacionais em Java, Spring Boot, Node.js e PostgreSQL. Entrega em Astro e deploy em Linux e Docker.",
  url: "https://kalilpock.github.io",
  locale: "pt-BR",
  location: "Curitiba, PR",
  email: "kalilpock54@gmail.com",
  links: {
    github: "https://github.com/KalilPock",
    linkedin: "https://www.linkedin.com/in/kalilpock",
  },
  hero: {
    kicker: "desenvolvedor back-end · java & node.js",
    tagline:
      "Projeto e construo APIs, sistemas transacionais e arquitetura de dados em Java (Spring Boot), Node.js e PostgreSQL — do banco de dados ao deploy em servidores Linux.",
    chips: [
      "Java · Spring Boot",
      "Node.js · PostgreSQL",
      "Astro · Docker · Linux",
    ],
  },
  about: {
    paragraphs: [
      "Trabalho com desenvolvimento back-end em Java (Spring Boot) e Node.js. No FastTique, plataforma de ingressos com split payment, implementei as regras de repasse entre produtores, o controle transacional dos lotes para evitar venda duplicada, os webhooks de confirmação de pagamento e a estrutura para múltiplos organizadores sobre PostgreSQL. O back-end está em fase de testes e Q.A, com lançamento previsto para janeiro de 2027. No Isótopos, sistema de anotações em nuvem, a API em Node.js segue MVC com middlewares de autenticação e validação, com persistência em PostgreSQL via Supabase.",
      "Em parceria com agências de marketing, desenvolvo três landing pages para clínicas médicas e odontológicas com Astro e Tailwind CSS. Duas já estão no ar e a terceira entra em janeiro de 2027. As páginas saem com JavaScript zero por padrão, o que reduz o tempo de carregamento para campanhas de tráfego pago, e são construídas com foco em Core Web Vitals, SEO técnico e responsividade.",
      "Sou professor no Ensino Médio Técnico em Sistemas pela SEED-PR, nas disciplinas de back-end e banco de dados. A rotina em sala exige comunicação clara e domínio dos fundamentos, e isso se reflete na forma como documento e apresento decisões técnicas.",
      "O back-end do Isótopos roda em contêiner Docker em um servidor Linux próprio, enquanto o front-end fica hospedado na Netlify. O deploy deste portfólio roda em GitHub Actions. Esse ambiente é onde testo deploy e configuração de servidor antes de aplicar o mesmo processo em projetos maiores.",
    ],
    facts: [
      { label: "Atuação", value: "Desenvolvedor Back-end (Java & Node.js)" },
      {
        label: "Formação",
        value:
          "Análise e Desenvolvimento de Sistemas — Universidade Positivo",
      },
      { label: "Ensino", value: "Ensino Médio Técnico em Sistemas — SEED-PR" },
      { label: "Local", value: "Curitiba, PR" },
      {
        label: "Foco",
        value: "APIs, sistemas transacionais e dados relacionais",
      },
    ],
  },
  nav: [
    { label: "Sobre", href: "#sobre" },
    { label: "Stack", href: "#stack" },
    { label: "Projetos", href: "#projetos" },
    { label: "Ensino", href: "#ensino" },
    { label: "Contato", href: "#contato" },
  ],
} as const;

export type Site = typeof site;
