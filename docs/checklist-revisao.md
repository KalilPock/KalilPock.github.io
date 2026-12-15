# Checklist de Revisão e Critérios de Aceite

> **Status:** revisão executada após a implementação (Fases 2–4). `npm run check` e `npm run build` passaram; screenshots em 1440 px e 390 px, links e SEO conferidos. Registro em [`../../plans.md`](../../plans.md), seção 7. Os itens abaixo ficam como critérios para futuras mudanças; métricas das landing pages não foram publicadas no card.

## Critérios de aceite por fase

### Fase 2 — Dados e Estrutura
- [ ] `src/data/projects.ts` modela estudo de caso (problema + arquitetura + tags + links + destaque) e contém apenas FastTique, Isótopos e Landing Pages.
- [ ] Cards de Homelab e Pipeline CI/CD removidos da renderização; nenhum projeto com status "em andamento".
- [ ] `src/data/stack.ts` tem 3 grupos (Back-end & Dados, Front-end, Infraestrutura & DevOps), sem Kotlin, React Native ou "Estudando".
- [ ] `Projects.astro` renderiza os 3 estudos de caso (destaque do FastTique visível) e a decisão sobre filtros foi aplicada de forma consistente em `Projects.astro` e `scripts/projects.ts`.
- [ ] `Stack.astro` usa grid adequado a 3 grupos em desktop.
- [ ] `npm run check` e `npm run build` passam sem erros.

### Fase 3 — Copywriting e SEO
- [ ] Hero: cargo, subtítulo de 2 linhas, 3 tags rápidas e CTAs `Ver projetos`, `GitHub`, `LinkedIn`; sem apelo a freela.
- [ ] Sobre: 4 pilares (Back-end, Entrega Web, Docência, Infraestrutura) sem repetir parágrafos do Ensino.
- [ ] Ensino: escopo técnico completo (modelagem relacional, SQL, APIs back-end em Node.js/Java, Git, arquitetura cliente-servidor) e tópicos atualizados.
- [ ] Contato: texto do plano aplicado; CTAs e e-mail preservados.
- [ ] Anti-IA: nenhuma frase com adjetivo vazio, nenhum excesso de travessões, nenhum parágrafo repetido.
- [ ] `site.title`, `site.description`, JSON-LD `jobTitle` atualizados; `og.png` verificado; `Footer.astro` atualizado.

### Fase 4 — Revisão Final
- [ ] Matriz de coerência abaixo sem itens "sem prova".
- [ ] Links externos testados (GitHub, LinkedIn, repositório e demo do Isótopos, links do FastTique/Landing Pages ou texto alternativo).
- [ ] Responsividade em 360, 390, 768, 1024 e 1440 px: Hero com 3 CTAs e 3 chips quebra bem; cards de estudo de caso legíveis; Stack em 1/2/3 colunas.
- [ ] Menu mobile abre, fecha ao clicar em link, fecha com Escape e mantém foco visível.
- [ ] Contraste de textos `subtle`/`muted` sobre `bg` e `surface` conferido; `focus-visible` presente em botões e links.
- [ ] `prefers-reduced-motion` respeitado (scripts de tilt/spotlight/reveal continuam condicionados).
- [ ] Sem resquícios do posicionamento antigo na superfície do site (grep abaixo).
- [ ] `README.md` atualizado para a nova estrutura.
- [ ] Revisão final do `git diff` sem arquivos inesperados.

## Matriz de coerência Stack × Projetos

Legenda: ✅ prova direta no site/repo · ⚠️ prova parcial ou decisão pendente · ❌ sem prova

| Item da Stack | Onde aparece nos projetos | Status |
| --- | --- | --- |
| Java | FastTique (back-end); Ensino (APIs em Java) | ✅ |
| Spring Boot | FastTique | ✅ (depende de link/validação do case) |
| Node.js | Isótopos (API); Ensino | ✅ |
| JavaScript | Isótopos (API Node); scripts do portfólio | ✅ |
| TypeScript | Código deste portfólio (`src/data/*.ts`, `scripts/*.ts`, `src/scripts/*.ts`) | ⚠️ provar via link do repositório ou remover da Stack |
| PostgreSQL | FastTique; Isótopos (via Supabase) | ✅ |
| Supabase | Descrição do Isótopos | ✅ (avaliar incluir nas tags do card) |
| APIs REST | FastTique (REST API); Isótopos; Ensino | ✅ |
| Astro | Isótopos (front); Landing Pages; este portfólio | ✅ |
| Tailwind CSS | Isótopos (front); Landing Pages | ✅ |
| HTML5 / CSS3 | Landing Pages (HTML estático gerado pelo Astro) | ✅ |
| Linux | Isótopos (servidor próprio); este portfólio (deploy) | ✅ |
| Docker | Isótopos (back-end containerizado) | ✅ |
| Git | FastTique/Isótopos (repositórios); Ensino (Git em aula) | ✅ |
| GitHub Actions | `.github/workflows/deploy.yml` deste repositório | ⚠️ decisão 3 em `decisoes-pendentes.md` |

## Checklist anti-IA (aplicar parágrafo a parágrafo)

- [ ] Existe adjetivo sem fato que o sustente ("inovador", "apaixonado", "robusto" sem contexto, "soluções")? Remover.
- [ ] Há mais de um travessão `—` no mesmo parágrafo ou aberturas em pares simétricos ("Não é só X, é Y")? Reescrever.
- [ ] A frase diz o que foi feito (verbo de ação) e a decisão técnica (por quê/como)? Se não, completar ou cortar.
- [ ] O parágrafo repete informação já dita em outra seção? Remover daqui ou de lá.
- [ ] Projeto sem entrega, link ou descrição de arquitetura? Não publicar.
- [ ] Promessa de "em andamento" ou "estudando"? Não publicar.

## Verificações de resquício (executar só na Fase 4, após as edições)

```bash
# na raiz KalilPock.github.io/
grep -rniE "full stack|autônomo|freela|consultoria|kotlin|react native|estudando|em andamento|pi-hole|homelab" \
  src README.md --include="*.ts" --include="*.astro" --include="*.md"

# conferir travessões na copy visível
grep -rn "—" src/components src/data

# conferir que os links de projetos existem nos dados
grep -rnE "repo:|demo:" src/data/projects.ts

# validações obrigatórias
npm run check
npm run build
npm run preview   # inspeção visual e de links
```

Observação: `full stack` pode continuar aparecendo legitimamente no texto de Contato ("Desenvolvedor Back-end ou Full Stack em times de produto", definido pelo plano) e em `Formação`/nomes próprios, se houver. Avaliar cada ocorrência no contexto.

## Roteiro de inspeção manual (Fase 4)

1. **Desktop 1440 e 1280:** primeira dobra com cargo, subtítulo, 3 CTAs e 3 chips sem quebrar; avatar alinhado; FastTique como destaque legível; Stack em 3 colunas.
2. **Tablet 768:** grid de Projetos e Stack em 1 ou 2 colunas sem overflow horizontal; painel de facts do Sobre abaixo do texto.
3. **Mobile 390 e 360:** menu hambúrguer; CTAs do Hero empilhados; tags com quebra; nenhum texto cortado nos cards.
4. **Teclado:** Tab percorre header, Hero, filtros (se existirem), links de projetos e contato; foco sempre visível.
5. **Links:** abrir todos os externos e conferir `target="_blank"` + `rel="noopener noreferrer"`.
6. **SEO:** inspecionar `<title>`, meta description, Open Graph, JSON-LD e `og.png` no build final.
7. **Consistência:** reler Stack e tags de cada card lado a lado com a matriz acima.
