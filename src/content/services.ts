// Conteúdo da página /servicos.
// Para tirar um serviço do ar, basta apagar o item da lista.

export type ServiceIcon = "calendar" | "client" | "bolt" | "globe" | "bag" | "code";

export type Service = { icon: ServiceIcon; name: string; description: string };

export const servicesSeo = {
  title: "Sistemas e sites para pequenos negócios",
  description:
    "Agenda online, controle de clientes e vendas, automações, sites e catálogos com pedidos pelo WhatsApp para pequenos negócios. A primeira conversa é gratuita.",
};

export const audiences = [
  "Barbearias",
  "Manicures e salões",
  "Padarias",
  "Pet shops",
  "Personal trainers",
  "Academias de luta",
  "Condomínios",
];

export const services: Service[] = [
  {
    icon: "calendar",
    name: "Agenda online",
    description:
      "O cliente marca pelo link, recebe lembrete no WhatsApp e você para de perder horário por esquecimento.",
  },
  {
    icon: "client",
    name: "Clientes e vendas",
    description:
      "Cadastro de clientes, o que cada um comprou, quem está devendo e o caixa do dia e do mês.",
  },
  {
    icon: "bolt",
    name: "Automações",
    description:
      "Tarefas repetidas feitas sozinhas: relatórios, planilhas que se preenchem e avisos automáticos.",
  },
  {
    icon: "globe",
    name: "Site profissional",
    description:
      "Uma página bonita e rápida com seus serviços, endereço, horários e um botão para o cliente falar com você.",
  },
  {
    icon: "bag",
    name: "Cardápio ou catálogo",
    description:
      "Seus produtos com foto e preço em um link. O cliente monta o pedido e ele chega pronto no seu WhatsApp.",
  },
  {
    icon: "code",
    name: "Sistema sob medida",
    description:
      "Seu negócio tem um jeito próprio de funcionar? Eu desenho e construo o sistema em volta dele.",
  },
];

export const steps = [
  {
    title: "Conversa",
    description: "Entendo como o seu negócio funciona hoje e onde está a dor de cabeça.",
  },
  {
    title: "Proposta",
    description: "Mostro como o sistema vai ficar e quanto custa, sem letra miúda.",
  },
  {
    title: "Construção",
    description: "Você acompanha e testa cada parte antes de começar a usar.",
  },
  {
    title: "Suporte",
    description: "Treino você e sua equipe, e sigo cuidando do sistema todo mês.",
  },
];

// Valores ainda não definidos. A forma de cobrança já está: mensalidade sem taxa de
// implantação, com entrada só em site profissional e sistema sob medida.
export const pricing = {
  title: "Um valor para o tamanho do seu negócio.",
  description:
    "O preço depende do que você precisa. Depois da primeira conversa, você recebe uma proposta com o que será feito e quanto custa, antes de decidir.",
  models: [
    {
      services: "Agenda, clientes e vendas, automações e catálogo",
      terms: "Só mensalidade, sem taxa de implantação.",
    },
    {
      services: "Site profissional e sistema sob medida",
      terms: "Uma entrada para começar, combinada na proposta.",
    },
  ],
  label: "Seu projeto",
  value: "Sob consulta",
  items: [
    "Primeira conversa gratuita",
    "Solução feita para o seu negócio",
    "Acesso pelo celular e computador",
    "Valor combinado antes de começar",
  ],
};

// Exemplo ilustrativo no topo da página, não são clientes reais.
export const sampleAgenda = [
  { slot: "09:00 · Corte + barba", status: "Confirmado", waiting: false },
  { slot: "10:30 · Manicure", status: "Confirmado", waiting: false },
  { slot: "14:00 · Corte", status: "Lembrete enviado", waiting: true },
];
