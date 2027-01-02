// Página do projeto Sollar, por enquanto sem imagens. Não cite IP,
// domínios internos nem nomes de repositório.

export const sollar = {
  seoTitle: "Projeto Sollar Gestão",
  eyebrow: "Projeto",
  title: "Sollar Gestão",
  summary:
    "Como tirei a gestão de 17 condomínios de planilhas e mensagens soltas e coloquei tudo em uma plataforma com histórico, prazos e permissões.",
  facts: [
    { label: "Papel", value: "Dev full-stack" },
    { label: "Cliente", value: "Grupo com 17 condomínios" },
    { label: "Status", value: "Em produção", highlight: true },
  ],
  headings: {
    problem: "O problema",
    solution: "A solução",
    architecture: { eyebrow: "Arquitetura", title: "Do navegador ao banco de dados" },
    decisions: { eyebrow: "Decisões técnicas", title: "Por que fiz assim" },
    result: "Resultado",
  },
  problem:
    "As inspeções e ocorrências dos condomínios ficavam espalhadas. Não havia histórico do que foi feito em cada equipamento, nem como saber quais serviços estavam atrasados.",
  solution:
    "Uma plataforma web com inspeções por condomínio, ocorrências organizadas por área, item, modelo e fabricante, e um histórico de cada atendimento e reagendamento.",
  architecture: {
    nodes: [
      { title: "Usuários", detail: "síndicos · equipe" },
      { title: "Front-end", detail: "Next.js · S3 + CloudFront" },
      { title: "Proxy", detail: "Traefik · HTTPS" },
      { title: "API Django", detail: "blue / green · JWT", highlight: true },
      { title: "PostgreSQL", detail: "Docker" },
    ],
    footnote: "AWS · EC2 provisionada com OpenTofu (infraestrutura como código)",
  },
  decisions: [
    {
      title: "Deploy blue/green",
      text: "Duas versões da API lado a lado: a nova só recebe tráfego depois de passar no health check. Atualizo sem tirar o sistema do ar.",
    },
    {
      title: "Infra como código",
      text: "Servidores e rede descritos em OpenTofu: o ambiente pode ser recriado e revisado como qualquer outro código.",
    },
    {
      title: "Pendências automáticas",
      text: "Uma ocorrência vira atrasada sozinha quando passa da data de revisão ou do último reagendamento. Ninguém precisa conferir à mão.",
    },
    {
      title: "Usuário próprio com UUID",
      text: "Login por e-mail, tokens JWT e IDs que não revelam quantos registros existem.",
    },
  ],
  result: "17 condomínios gerenciados em uma única plataforma.",
  tags: ["Python", "Django", "SimpleJWT", "Next.js", "PostgreSQL", "Docker", "Traefik", "AWS", "OpenTofu"],
  next: { label: "CleaningOps", href: "/#projetos" }, // trocar quando existir a página do CleaningOps
};
