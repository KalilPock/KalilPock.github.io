export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  subtitle: string;
  category: string;
  highlight?: boolean;
  status?: string;
  challenge: {
    label: string;
    text: string;
  };
  engineering: string;
  tags: string[];
  links: ProjectLink[];
  linksNote?: string;
}

export const projects: Project[] = [
  {
    title: "FastTique",
    subtitle: "Plataforma de ingressos com split payment",
    category: "back-end",
    highlight: true,
    status: "Lançamento em janeiro de 2027",
    challenge: {
      label: "Problema",
      text: "Produtores de eventos independentes perdem margem em plataformas tradicionais, que cobram taxas altas e demoram para repassar o valor das vendas.",
    },
    engineering:
      "Back-end em Java com Spring Boot e PostgreSQL. As regras de split payment definem o repasse de cada organizador; o controle transacional impede a venda duplicada de lotes; webhooks atualizam a confirmação do pagamento; e a arquitetura já está preparada para múltiplos organizadores. O back-end está em fase final de testes.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "TypeScript", "Split Payment", "APIs REST"],
    links: [{ label: "front-end (prévia)", href: "https://fasttique.netlify.app/" }],
    linksNote:
      "A prévia mostra apenas o front-end. O back-end entra no ar com o lançamento, em janeiro de 2027.",
  },
  {
    title: "Isótopos",
    subtitle: "Sistema de anotações em nuvem",
    category: "full stack",
    status: "no ar",
    challenge: {
      label: "Problema",
      text: "Aplicação web para organizar notas com persistência em nuvem, autenticação e baixa latência.",
    },
    engineering:
      "API em Node.js organizada em MVC, com middlewares de autenticação e validação de entrada. Os dados ficam em PostgreSQL no Supabase e a interface é feita em Astro e Tailwind CSS. No deploy híbrido, o front-end fica na Netlify e o back-end roda containerizado em Docker, em um servidor Linux próprio.",
    tags: ["Node.js", "PostgreSQL", "MVC", "Astro", "Docker", "Supabase"],
    links: [
      { label: "código", href: "https://github.com/KalilPock/Isotopos" },
      { label: "demo", href: "https://isotopo.netlify.app/login/" },
    ],
  },
  {
    title: "Landing Pages de Alta Performance",
    subtitle: "Parceria com agências de marketing",
    category: "front-end",
    status: "2 de 3 no ar · 1 link público",
    challenge: {
      label: "Contexto",
      text: "Três páginas institucionais e de captação para clínicas médicas e odontológicas, desenvolvidas em parceria com agências de marketing. Duas já estão no ar e a terceira entra em janeiro de 2027.",
    },
    engineering:
      "Construção com Astro e Tailwind CSS sobre arquitetura zero-JS por padrão: o HTML é gerado estático e só recebe JavaScript onde há interação. O foco é carregamento rápido e Core Web Vitals para tráfego pago, com SEO técnico e layout responsivo.",
    tags: ["Astro", "Tailwind CSS", "TypeScript", "Performance Web", "SEO Técnico"],
    links: [{ label: "oralclin.com.br", href: "https://oralclin.com.br/" }],
    linksNote:
      "A segunda página está no ar, mas ainda sem domínio público; a terceira entra em janeiro de 2027.",
  },
];
