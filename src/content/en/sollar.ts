import { routes } from "@/config/i18n";
import type { Content } from "@/content";

// Vale a mesma regra do português: sem imagens, IP, domínios internos nem nomes de repositório.

export const sollar: Content["sollar"] = {
  seoTitle: "Sollar Gestão Project",
  eyebrow: "Project",
  title: "Sollar Gestão",
  summary:
    "How I moved the management of 17 condominiums out of spreadsheets and scattered messages and into a single platform with history, deadlines and permissions.",
  facts: [
    { label: "Role", value: "Full-stack developer" },
    { label: "Client", value: "Group with 17 condominiums" },
    { label: "Status", value: "In production", highlight: true },
  ],
  headings: {
    problem: "The problem",
    solution: "The solution",
    architecture: { eyebrow: "Architecture", title: "From the browser to the database" },
    decisions: { eyebrow: "Technical decisions", title: "Why I built it this way" },
    result: "Result",
  },
  problem:
    "Inspections and issues across the condominiums were scattered. There was no record of the work done on each piece of equipment, and no way to tell which jobs were overdue.",
  solution:
    "A web platform with inspections for each condominium, issues organized by area, item, model and manufacturer, and a history of every service visit and rescheduling.",
  architecture: {
    nodes: [
      { title: "Users", detail: "condo managers · staff" },
      { title: "Front end", detail: "Next.js · S3 + CloudFront" },
      { title: "Proxy", detail: "Traefik · HTTPS" },
      { title: "Django API", detail: "blue / green · JWT", highlight: true },
      { title: "PostgreSQL", detail: "Docker" },
    ],
    footnote: "AWS · EC2 provisioned with OpenTofu (infrastructure as code)",
  },
  decisions: [
    {
      title: "Blue/green deployment",
      text: "Two versions of the API run side by side, and the new one only receives traffic after passing its health check. I ship updates without taking the system down.",
    },
    {
      title: "Infrastructure as code",
      text: "Servers and network are described in OpenTofu, so the environment can be recreated and reviewed like any other code.",
    },
    {
      title: "Automatic overdue tracking",
      text: "An issue becomes overdue on its own once it passes its review date or its latest rescheduled date. Nobody has to check by hand.",
    },
    {
      title: "Custom user model with UUIDs",
      text: "Email login, JWT tokens and IDs that don't reveal how many records exist.",
    },
  ],
  result: "17 condominiums managed on a single platform.",
  tags: ["Python", "Django", "SimpleJWT", "Next.js", "PostgreSQL", "Docker", "Traefik", "AWS", "OpenTofu"],
  next: { label: "CleaningOps", href: `${routes.home.en}#projects` },
};
