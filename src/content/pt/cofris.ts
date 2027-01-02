// Página do SaaS Cofri$. Só entra aqui o que dá para confirmar no app ou com o Matheus.

export const cofris = {
  seoTitle: "SaaS Cofri$",
  title: "Cofri$",
  summary:
    "App de finanças pessoais que nasceu da minha própria planilha: transações, cartões e categorias em um só lugar, com importação da planilha que a pessoa já usa.",
  appUrl: "https://cofris-finance.lovable.app",
  openApp: "Abrir o app",
  appNote: "A página inicial é aberta. Para usar o app, é preciso criar uma conta gratuita.",
  imageAlt: "Página inicial do Cofri$, com o título Suas finanças, do seu jeito",
  facts: [
    { label: "Tipo", value: "SaaS próprio" },
    { label: "Papel", value: "Criador e desenvolvedor" },
    { label: "Status", value: "Em desenvolvimento", highlight: true },
  ],
  headings: {
    problem: "O problema",
    solution: "A solução",
    features: "O que o app faz",
    stack: "Como é feito",
    next: "Próximo passo, planejado",
  },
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
  // Ainda não existe no app: manter no futuro até ele avisar que está pronto.
  next: {
    summary:
      "Uma assistente com IA: a pessoa escreve “gastei 45 reais no mercado hoje no cartão Nubank” e o app prepara o lançamento. Ela também vai analisar os gastos e apontar onde dá para economizar.",
    decisions: [
      {
        title: "Resposta estruturada",
        text: "Uma Edge Function no Supabase vai enviar o texto à API do Claude e receber um JSON com valor, descrição, cartão e categoria. Cartão e categoria são comparados com os que a pessoa já cadastrou.",
      },
      {
        title: "Nada é salvo sem confirmação",
        text: "A IA só preenche uma prévia editável. Quem confirma ou corrige é a pessoa. Se faltar o valor ou a descrição, a assistente pergunta no próprio chat.",
      },
      {
        title: "Custo sob controle",
        text: "Cada mensagem gera custo de API, por isso a assistente fará parte do plano pago.",
      },
    ],
  },
  tags: ["React", "TypeScript", "Supabase", "Prototipado com IA"],
};
