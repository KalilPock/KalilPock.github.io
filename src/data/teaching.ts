export interface TeachingInfo {
  title: string;
  description: string;
  paragraphs: string[];
  topics: string[];
}

export const teaching: TeachingInfo = {
  title: "Ensino back-end e banco de dados",
  description: "Aulas no Ensino Médio Técnico em Sistemas, pela SEED-PR.",
  paragraphs: [
    "Leciono back-end e banco de dados no Ensino Médio Técnico em Sistemas, ofertado pela SEED-PR. Na disciplina de banco de dados, o escopo cobre modelagem relacional e consultas SQL; na de back-end, a construção de APIs em Node.js e Java, arquitetura cliente-servidor e controle de versão com Git.",
    "Cada tópico é tratado a partir do problema que resolve: por que normalizar uma tabela, como uma requisição chega à API e qual o papel do Git no histórico de mudanças. O objetivo é que o aluno saia da disciplina conseguindo ler, modelar e construir um sistema cliente-servidor simples.",
  ],
  topics: [
    "Modelagem relacional",
    "SQL",
    "APIs REST",
    "Node.js",
    "Java",
    "Git",
    "Arquitetura cliente-servidor",
  ],
};
