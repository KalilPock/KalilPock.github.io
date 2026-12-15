export interface StackGroup {
  title: string;
  blurb: string;
  items: string[];
}

export const stack: StackGroup[] = [
  {
    title: "Back-end & Dados",
    blurb: "APIs, regras de negócio e persistência relacional.",
    items: [
      "Java",
      "Spring Boot",
      "Node.js",
      "JavaScript",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "APIs REST",
    ],
  },
  {
    title: "Front-end (Entrega & Performance)",
    blurb: "Interfaces estáticas e rápidas para conversão.",
    items: ["Astro", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Infraestrutura & DevOps",
    blurb: "Onde os serviços rodam e como o código é entregue.",
    items: ["Linux", "Docker", "Git", "GitHub Actions"],
  },
];
