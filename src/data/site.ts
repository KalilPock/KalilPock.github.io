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
      "Sou Kalil Maciel Pock, desenvolvedor back-end em Curitiba. Minha base é Java (Spring Boot), Node.js e bancos relacionais — o tipo de trabalho que começa em regras de negócio, modelagem de dados e confiabilidade antes de qualquer interface. Gosto de entender o problema inteiro antes de escolher a ferramenta e de registrar decisões e limitações para quem vier depois.",
      "Daí vem a entrega web: em parceria com agências de marketing, levo ao ar páginas institucionais e de captação para clínicas, com foco em desempenho e SEO técnico. Cuidar também da infraestrutura ajuda a enxergar o sistema inteiro e a simplificar cada camada sem perder o que importa.",
      "Também sou professor na SEED-PR, no Ensino Médio Técnico em Sistemas. Ensinar fundamentos cobra clareza: explicar por que uma escolha técnica faz sentido, com exemplos concretos, virou parte do meu jeito de projetar e documentar sistemas. Os projetos abaixo reúnem essa prática.",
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
