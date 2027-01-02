import { routes } from "@/config/i18n";
import type { Content } from "@/content";

const ids = { projects: "projects", lab: "lab", stack: "stack", experience: "experience", contact: "contact" };
const anchor = (id: string) => `${routes.home.en}#${id}`;

export const ui: Content["ui"] = {
  ids,
  seo: {
    title: "Matheus Pessanha | Full-Stack Developer, Python and TypeScript",
    description:
      "Full-stack developer in Recife, Brazil. I build APIs, web systems and automations with Python, TypeScript and AWS. Open to job opportunities and freelance projects.",
    locale: "en_US",
    image: "/opengraph-image-en.jpg", // arquivo em /public
    imageAlt: "Matheus Pessanha, full-stack developer. Python, TypeScript, Django, NestJS, Next.js and AWS. Recife, Brazil.",
  },
  header: {
    nav: [
      { href: anchor(ids.projects), label: "Projects" },
      { href: anchor(ids.lab), label: "Lab" },
      { href: anchor(ids.stack), label: "Stack" },
      { href: anchor(ids.experience), label: "Experience" },
      { href: anchor(ids.contact), label: "Contact" },
    ],
    // /servicos existe só em português, então aqui o botão leva ao contato.
    cta: { href: anchor(ids.contact), label: "Get in touch" },
    language: "Language",
  },
  footer: "Built with Next.js · Recife, Brazil",
  hero: {
    availability: "Open to job opportunities and freelance projects",
    greeting: "Hi, I'm",
    description:
      "Full-stack developer. I build systems end to end: the API, the database, the front end and the infrastructure that keeps it all running.",
    place: "Recife, Brazil",
    projects: "View projects",
    resume: "Download résumé (in Portuguese)", // o PDF só existe em português
    photoAlt: "Photo of Matheus Pessanha",
    whoami: "backend · infra · product",
  },
  sections: {
    projects: { eyebrow: "Projects", title: "What I've built" },
    lab: { eyebrow: "Lab", title: "In the works" },
    stack: { eyebrow: "Stack", title: "My everyday tools" },
    experience: { eyebrow: "Experience", title: "Career path" },
    education: { eyebrow: "Education", title: "Academic background" },
  },
  contact: {
    eyebrow: "Contact",
    title: "Shall we build something together?",
    text: "A job opening, a freelance project or a product idea: drop me a line and I'll reply within one business day.",
  },
  projects: {
    view: "View project",
    back: "Back to projects",
    next: "Next project",
  },
};
