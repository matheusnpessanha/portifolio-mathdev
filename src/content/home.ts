// Conteúdo da página inicial. Ficar separado dos componentes facilita
// a versão em inglês depois (fase 2, next-intl).
// Textos entre [COLCHETES] ainda precisam ser preenchidos.

export type Status = "ok" | "wip";

export type Project = {
  name: string;
  status: { label: string; variant: Status };
  description: string;
  tags: string[];
  link: { href: string; label: string };
};

export const projects: Project[] = [
  {
    name: "CleaningOps",
    status: { label: "Em desenvolvimento", variant: "wip" },
    description:
      "SaaS para empresas de limpeza organizarem equipes, serviços e clientes. Monorepo com autenticação JWT (access + refresh) e controle de acesso por papel.",
    tags: ["NestJS", "Prisma", "PostgreSQL", "Docker"],
    link: { href: "#", label: "Ver arquitetura" },
  },
  {
    name: "Cofri$",
    status: { label: "Em desenvolvimento", variant: "wip" },
    description:
      "App de finanças pessoais que nasceu da minha própria planilha. Destaque: importação flexível de planilhas, porque cada pessoa organiza os gastos de um jeito.",
    tags: ["React", "Supabase", "Prototipado com IA"],
    link: { href: "#", label: "Ver projeto" },
  },
  {
    name: "Automação para pesquisa",
    status: { label: "Entregue", variant: "ok" },
    description:
      "Planilhas que se montam sozinhas para a revisão de artigos científicos: modelos de extração prontos e geração automática de abas.",
    tags: ["Google Apps Script", "JavaScript"],
    link: { href: "#", label: "Ver projeto" },
  },
];

export const labIntro =
  "Produtos para nichos que ainda dependem de caderno e WhatsApp. Acompanhe a evolução de cada um.";

export const experiments = [
  {
    code: "exp_01 · planejamento",
    name: "Gestão para academias de jiu-jitsu",
    description: "Alunos, graduações e faixas, presença nos treinos e mensalidades em um só lugar.",
  },
  {
    code: "exp_02 · planejamento",
    name: "Agenda para barbearias e manicures",
    description:
      "O cliente marca pelo link, recebe lembrete no WhatsApp, e o dono vê a agenda e o caixa do dia.",
  },
  {
    code: "exp_03 · ideia",
    name: "Controle de prazos jurídicos",
    description:
      "Prazos processuais com alertas, para advogados autônomos. Une minha formação em Direito ao código.",
  },
];

export const stack = [
  { group: "Back-end", items: ["Python", "Django", "NestJS", "Node.js"] },
  { group: "Front-end", items: ["TypeScript", "Next.js", "React"] },
  { group: "Dados", items: ["PostgreSQL", "Prisma", "Supabase"] },
  { group: "Infra e DevOps", items: ["AWS", "Docker", "Traefik", "OpenTofu"] },
];

export const experience = [
  {
    period: "[INÍCIO] — atual",
    title: "Desenvolvedor back-end · CleaningOps",
    description: "Projeto próprio em parceria. Arquitetura da API, autenticação e controle de acesso.",
  },
];

export const education = [
  { period: "[ANO]", title: "Análise e Desenvolvimento de Sistemas", place: "[INSTITUIÇÃO]" },
  { period: "[ANO]", title: "Direito", place: "[INSTITUIÇÃO]" },
];
