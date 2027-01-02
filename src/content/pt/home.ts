import { routes } from "@/config/i18n";
import { cofris } from "./cofris";

// Conteúdo da página inicial. A versão em inglês fica em ../en/home.ts: mudou aqui, mude lá.
// Projeto sem endereço fica sem `page` e sem `link`: o card aparece, sem botões.

export type Status = "ok" | "wip";

export type Project = {
  name: string;
  status: { label: string; variant: Status };
  kind?: string; // ex.: "SaaS", aparece ao lado do status
  description: string;
  tags: string[];
  page?: string; // página do projeto neste site
  link?: { href: string; label: string }; // endereço externo, abre em outra aba
};

export const featuredProject = {
  name: "Sollar Gestão",
  badges: [
    { label: "Em produção", variant: "ok" as const },
    { label: "Projeto principal", variant: "neutral" as const },
  ],
  description:
    "Plataforma de gestão condominial usada por um grupo responsável por 17 condomínios: inspeções, ocorrências com histórico, pendências automáticas e usuários com permissões.",
  role: "Meu papel: todo o back-end, parte do front-end, deploy blue/green e infraestrutura na AWS como código.",
  tags: ["Python", "Django", "Next.js", "PostgreSQL", "AWS", "Docker", "OpenTofu"],
  href: routes.sollar.pt,
};

export const projects: Project[] = [
  {
    name: "CleaningOps",
    status: { label: "Em desenvolvimento", variant: "wip" },
    kind: "SaaS",
    description:
      "SaaS de gestão de limpeza para anfitriões de Airbnb organizarem equipes e serviços. Monorepo com autenticação JWT (access + refresh) e controle de acesso por papel.",
    tags: ["NestJS", "Prisma", "PostgreSQL", "Docker"],
  },
  {
    name: "Cofri$",
    status: { label: "Em desenvolvimento", variant: "wip" },
    kind: "SaaS",
    description:
      "App de finanças pessoais que nasceu da minha própria planilha. Destaque: importação flexível de planilhas, porque cada pessoa organiza os gastos de um jeito.",
    tags: ["React", "Supabase", "Prototipado com IA"],
    page: routes.cofris.pt,
    link: { href: cofris.appUrl, label: cofris.openApp },
  },
  {
    name: "Automação para pesquisa",
    status: { label: "Entregue", variant: "ok" },
    description:
      "Planilhas que se montam sozinhas para a revisão de artigos científicos: modelos de extração prontos e geração automática de abas.",
    tags: ["Google Apps Script", "JavaScript"],
  },
];

export const labIntro: string =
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
  { group: "Back-end", items: ["Python", "Django", "FastAPI", "NestJS", "Node.js"] },
  { group: "Front-end", items: ["TypeScript", "Next.js", "React", "Tailwind CSS"] },
  { group: "Dados", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Supabase"] },
  { group: "Infra e DevOps", items: ["AWS", "Docker", "Traefik", "OpenTofu"] },
];

export const experience = [
  {
    period: "jun 2024 — atual",
    title: "Desenvolvedor full-stack · Autônomo",
    description:
      "Sistemas web sob demanda e produtos próprios (SaaS), do levantamento de requisitos ao deploy e à manutenção.",
    highlights: [
      "Sollar Gestão, plataforma de gestão condominial em produção: todo o backend, parte do frontend, infraestrutura na AWS e deploy blue/green.",
      "SaaS próprios em desenvolvimento: CleaningOps (desde jul 2025) e Cofri$.",
    ],
  },
  {
    period: "jun 2022 — mar 2023",
    title: "Auxiliar jurídico · Martorelli Advogados",
    description:
      "Controle de prazos processuais, audiências e documentos, e acompanhamento de processos em sistemas eletrônicos.",
  },
];

export const education = [
  {
    period: "mar 2023 — abr 2025",
    title: "Análise e Desenvolvimento de Sistemas",
    place: "UNINASSAU · Tecnólogo · Recife, PE",
  },
  { period: "fev 2015 — out 2020", title: "Direito", place: "FOCCA · Bacharelado · Olinda, PE" },
];
