// Página do SaaS Cofri$. Só entra aqui o que dá para confirmar no app ou com o Matheus.

export const cofris = {
  title: "Cofri$",
  summary:
    "App de finanças pessoais que nasceu da minha própria planilha: transações, cartões e categorias em um só lugar, com importação da planilha que a pessoa já usa.",
  appUrl: "https://cofris-finance.lovable.app",
  appNote: "A página inicial é aberta. Para usar o app, é preciso criar uma conta gratuita.",
  facts: [
    { label: "Tipo", value: "SaaS próprio" },
    { label: "Papel", value: "Criador e desenvolvedor" },
    { label: "Status", value: "Em desenvolvimento", highlight: true },
  ],
  problem:
    "O Cofri$ começou na planilha em que eu controlava meus gastos. Para servir a outras pessoas, havia um obstáculo: cada uma organiza os gastos de um jeito.",
  solution:
    "Um app com importação flexível: a pessoa envia a planilha em CSV ou Excel e as colunas são mapeadas automaticamente, sem precisar seguir um modelo pronto.",
  // Funções descritas na página inicial do app. As marcadas lá como "em breve" ficam fora.
  features: [
    { title: "Transações", text: "Receitas e despesas com filtros por período, cartão, tipo e categoria." },
    { title: "Resumo visual", text: "Gráficos de despesas por categoria e por cartão, com exportação em Excel." },
    { title: "Cartões e categorias", text: "Gastos organizados em cartões e categorias personalizadas." },
    { title: "Dados separados por conta", text: "Cada usuário vê apenas as próprias finanças." },
  ],
  stack: [
    { title: "React e TypeScript", text: "A interface do app." },
    { title: "Supabase", text: "Banco de dados relacional, em PostgreSQL." },
    { title: "Prototipado com IA", text: "Usei IA para chegar rápido a uma primeira versão que dá para abrir e testar." },
  ],
  next: "Em andamento: uma assistente com IA que vai analisar os gastos, mostrar como foi o período e apontar onde dá para economizar.",
  tags: ["React", "TypeScript", "Supabase", "Prototipado com IA"],
};
