// Dados centrais do site, iguais em todos os idiomas. Textos ficam em src/content/.
// Link ainda sem endereço fica null: o botão correspondente não aparece no site.
type Link = string | null;

export const site = {
  name: "Matheus Pessanha",
  domain: "mathpessa.dev",
  // Endereço público do site. Trocar por "https://mathpessa.dev" quando o domínio for comprado.
  url: "https://portifolio-mathdev.vercel.app",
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
} as const;
