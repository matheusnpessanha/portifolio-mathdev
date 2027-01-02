// Dados centrais do site.
// Link ainda sem endereço fica null: o botão correspondente não aparece no site.
type Link = string | null;

export const site = {
  name: "Matheus Pessanha",
  domain: "mathpessa.dev",
  role: "Desenvolvedor full-stack",
  description:
    "Desenvolvedor full-stack. Construo sistemas de ponta a ponta: API, banco de dados, front-end e a infraestrutura que mantém tudo no ar.",
  location: "Recife, PE",
  year: 2027, // fixo: o site é estático; atualize ao virar o ano
  email: "contato.mathpessadev@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/matheus-nascimento-pessanha" as Link,
    github: "https://github.com/matheusnpessanha" as Link,
    instagram: "https://www.instagram.com/mathpessa.dev/" as Link,
    resume: "/curriculo-matheus-pessanha.pdf" as Link, // arquivo em /public
  },
  // Destino do botão "Para o seu negócio". Trocar por "/servicos" quando a página existir.
  businessHref: "/#contato",
  nav: [
    { href: "/#projetos", label: "Projetos" },
    { href: "/#lab", label: "Lab" },
    { href: "/#stack", label: "Stack" },
    { href: "/#experiencia", label: "Experiência" },
    { href: "/#contato", label: "Contato" },
  ],
} as const;
