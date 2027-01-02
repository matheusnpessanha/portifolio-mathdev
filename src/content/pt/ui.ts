import { routes } from "@/config/i18n";

// Textos fixos da interface: menu, títulos das seções, botões e SEO.

// Âncoras das seções da página inicial.
const ids = { projects: "projetos", lab: "lab", stack: "stack", experience: "experiencia", contact: "contato" };
const anchor = (id: string) => `${routes.home.pt}#${id}`;

export const ui = {
  ids,
  // O que aparece no Google e ao compartilhar o link.
  seo: {
    title: "Matheus Pessanha | Desenvolvedor Full-Stack Python e TypeScript",
    description:
      "Desenvolvedor full-stack em Recife. Construo APIs, sistemas web e automações com Python, TypeScript e AWS. Disponível para vagas e projetos freelance.",
    locale: "pt_BR",
    image: "/opengraph-image.jpg", // arquivo em /public
    imageAlt: "Matheus Pessanha, desenvolvedor full-stack. Python, TypeScript, Django, NestJS, Next.js e AWS. Recife, Brasil.",
  },
  header: {
    nav: [
      { href: anchor(ids.projects), label: "Projetos" },
      { href: anchor(ids.lab), label: "Lab" },
      { href: anchor(ids.stack), label: "Stack" },
      { href: anchor(ids.experience), label: "Experiência" },
      { href: anchor(ids.contact), label: "Contato" },
    ],
    cta: { href: "/servicos", label: "Para o seu negócio" },
    language: "Idioma",
  },
  footer: "Feito com Next.js · Recife, PE",
  hero: {
    availability: "Disponível para vagas e projetos freelance",
    greeting: "Olá, eu sou",
    description:
      "Desenvolvedor full-stack. Construo sistemas de ponta a ponta: API, banco de dados, front-end e a infraestrutura que mantém tudo no ar.",
    place: "Recife, Brasil",
    projects: "Ver projetos",
    resume: "Baixar currículo",
    photoAlt: "Foto de Matheus Pessanha",
    whoami: "backend · infra · produto",
  },
  sections: {
    projects: { eyebrow: "Projetos", title: "O que eu construí" },
    lab: { eyebrow: "Lab", title: "Em construção" },
    stack: { eyebrow: "Stack", title: "Ferramentas do dia a dia" },
    experience: { eyebrow: "Experiência", title: "Trajetória" },
    education: { eyebrow: "Formação", title: "Estudos" },
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos construir algo juntos?",
    text: "Vagas, projetos freelance ou uma ideia de produto: me chame e eu respondo em até um dia útil.",
  },
  projects: {
    view: "Ver projeto",
    back: "Voltar aos projetos",
    next: "Próximo projeto",
  },
};
