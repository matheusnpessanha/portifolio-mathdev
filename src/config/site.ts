// Dados centrais do site. Troque os "#" pelos seus links reais.
export const site = {
  name: "Matheus Pessanha",
  domain: "mathpessa.dev",
  role: "Desenvolvedor full-stack",
  description:
    "Desenvolvedor full-stack. Construo sistemas de ponta a ponta: API, banco de dados, front-end e a infraestrutura que mantém tudo no ar.",
  location: "Recife, PE",
  year: 2026, // fixo: o site é estático; atualize ao virar o ano
  email: "contato.mathpessadev@gmail.com",
  links: {
    linkedin: "#",
    github: "#",
    instagram: "#",
    resume: "#", // ex.: "/curriculo-matheus-pessanha.pdf" dentro de /public
  },
  nav: [
    { href: "/#projetos", label: "Projetos" },
    { href: "/#lab", label: "Lab" },
    { href: "/#stack", label: "Stack" },
    { href: "/#experiencia", label: "Experiência" },
    { href: "/#contato", label: "Contato" },
  ],
} as const;
