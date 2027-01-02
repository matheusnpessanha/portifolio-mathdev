// Dados centrais do site.
// Link ainda sem endereço fica null: o botão correspondente não aparece no site.
type Link = string | null;

export const site = {
  name: "Matheus Pessanha",
  domain: "mathpessa.dev",
  // Endereço público do site. Trocar por "https://mathpessa.dev" quando o domínio for comprado.
  url: "https://portifolio-mathdev.vercel.app",
  // O que aparece no Google e ao compartilhar o link.
  seo: {
    title: "Matheus Pessanha | Desenvolvedor Full-Stack Python e TypeScript",
    description:
      "Desenvolvedor full-stack em Recife. Construo APIs, sistemas web e automações com Python, TypeScript e AWS. Disponível para vagas e projetos freelance.",
  },
  role: "Desenvolvedor full-stack",
  description:
    "Desenvolvedor full-stack. Construo sistemas de ponta a ponta: API, banco de dados, front-end e a infraestrutura que mantém tudo no ar.",
  location: "Recife, PE",
  year: 2027, // fixo: o site é estático; atualize ao virar o ano
  email: "contato.mathpessadev@gmail.com",
  // WhatsApp da página de serviços, só dígitos com país e DDD. Para trocar de número, mude só aqui.
  // Se for null, os botões voltam a abrir o e-mail.
  whatsapp: "5581998043833" as string | null,
  links: {
    linkedin: "https://www.linkedin.com/in/matheus-nascimento-pessanha" as Link,
    github: "https://github.com/matheusnpessanha" as Link,
    instagram: "https://www.instagram.com/mathpessa.dev/" as Link,
    resume: "/curriculo-matheus-pessanha.pdf" as Link, // arquivo em /public
  },
  // Destino do botão "Para o seu negócio".
  businessHref: "/servicos",
  nav: [
    { href: "/#projetos", label: "Projetos" },
    { href: "/#lab", label: "Lab" },
    { href: "/#stack", label: "Stack" },
    { href: "/#experiencia", label: "Experiência" },
    { href: "/#contato", label: "Contato" },
  ],
} as const;
