import { routes } from "@/config/i18n";
import type { Content } from "@/content";
import { cofris } from "./cofris";

type Home = Content["home"];

export const featuredProject: Home["featuredProject"] = {
  name: "Sollar Gestão",
  badges: [
    { label: "In production", variant: "ok" },
    { label: "Main project", variant: "neutral" },
  ],
  description:
    "Condominium management platform used by a group responsible for 17 condominiums: inspections, issues with full history, automatic overdue tracking and users with permissions.",
  role: "My role: the entire back end, part of the front end, blue/green deployment and AWS infrastructure as code.",
  tags: ["Python", "Django", "Next.js", "PostgreSQL", "AWS", "Docker", "OpenTofu"],
  href: routes.sollar.en,
};

export const projects: Home["projects"] = [
  {
    name: "CleaningOps",
    status: { label: "In development", variant: "wip" },
    kind: "SaaS",
    description:
      "Cleaning management SaaS that helps Airbnb hosts organize teams and jobs. Monorepo with JWT authentication (access + refresh) and role-based access control.",
    tags: ["NestJS", "Prisma", "PostgreSQL", "Docker"],
  },
  {
    name: "Cofri$",
    status: { label: "In development", variant: "wip" },
    kind: "SaaS",
    description:
      "Personal finance app that grew out of my own spreadsheet. Highlight: flexible spreadsheet import, because everyone tracks their spending differently.",
    tags: ["React", "Supabase", "Prototyped with AI"],
    page: routes.cofris.en,
    link: { href: cofris.appUrl, label: cofris.openApp },
  },
  {
    name: "Research automation",
    status: { label: "Delivered", variant: "ok" },
    description:
      "Spreadsheets that build themselves for scientific literature reviews: ready-made extraction templates and automatic tab generation.",
    tags: ["Google Apps Script", "JavaScript"],
  },
];

export const labIntro: Home["labIntro"] =
  "Products for niches that still run on notebooks and WhatsApp. Follow along as each one takes shape.";

export const experiments: Home["experiments"] = [
  {
    code: "exp_01 · planning",
    name: "Management for jiu-jitsu gyms",
    description: "Students, promotions and belts, class attendance and monthly fees, all in one place.",
  },
  {
    code: "exp_02 · planning",
    name: "Scheduling for barbershops and nail salons",
    description:
      "Clients book through a link and get a WhatsApp reminder, while the owner sees the day's schedule and cash flow.",
  },
  {
    code: "exp_03 · idea",
    name: "Legal deadline tracking",
    description:
      "Court deadlines with alerts, for self-employed lawyers. It brings together my law degree and my code.",
  },
];

export const stack: Home["stack"] = [
  { group: "Back end", items: ["Python", "Django", "FastAPI", "NestJS", "Node.js"] },
  { group: "Front end", items: ["TypeScript", "Next.js", "React", "Tailwind CSS"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Supabase"] },
  { group: "Infra and DevOps", items: ["AWS", "Docker", "Traefik", "OpenTofu"] },
];

export const experience: Home["experience"] = [
  {
    period: "Jun 2024 — present",
    title: "Full-stack developer · Self-employed",
    description:
      "Custom web systems and my own products (SaaS), from requirements gathering to deployment and maintenance.",
    highlights: [
      "Sollar Gestão, a condominium management platform in production: the entire back end, part of the front end, AWS infrastructure and blue/green deployment.",
      "My own SaaS products in development: CleaningOps (since Jul 2025) and Cofri$.",
    ],
  },
  {
    period: "Jun 2022 — Mar 2023",
    title: "Legal assistant · Martorelli Advogados",
    description:
      "Tracked procedural deadlines, hearings and documents, and monitored cases in electronic court systems.",
  },
];

export const education: Home["education"] = [
  {
    period: "Mar 2023 — Apr 2025",
    title: "Systems Analysis and Development",
    place: "UNINASSAU · Undergraduate technology degree (Tecnólogo) · Recife, Brazil",
  },
  { period: "Feb 2015 — Oct 2020", title: "Law", place: "FOCCA · Bachelor's degree · Olinda, Brazil" },
];
