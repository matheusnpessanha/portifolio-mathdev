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

// Valores e forma de pagamento definidos pelo Matheus em 02/01/2027.
type Price = { service: string; price: string; prefix?: string; suffix?: string };

export const pricing = {
  title: "Mensalidade a partir de R$ 97.",
  description:
    "Agenda, catálogo e clientes e vendas têm só mensalidade, sem taxa de implantação. Os outros serviços são por projeto, com o valor combinado antes de começar.",
  label: "Quanto custa",
  items: [
    { service: "Agenda online", price: "R$ 97", suffix: "por mês" },
    { service: "Cardápio ou catálogo", price: "R$ 97", suffix: "por mês" },
    { service: "Clientes e vendas", price: "R$ 127", suffix: "por mês" },
    { service: "Site profissional", price: "R$ 1.200", prefix: "a partir de" },
    { service: "Automações", price: "Orçamento", suffix: "por projeto" },
    { service: "Sistema sob medida", price: "Orçamento", suffix: "por projeto" },
  ] as Price[],
  payment: {
    title: "Site e sistema sob medida: pague em três partes",
    parts: [
      { share: "30%", when: "de entrada, para começar" },
      { share: "30%", when: "na entrega da primeira versão" },
      { share: "40%", when: "na entrega do projeto completo" },
    ],
  },
};

// Exemplo ilustrativo no topo da página, não são clientes reais.
export const sampleAgenda = [
  { slot: "09:00 · Corte + barba", status: "Confirmado", waiting: false },
  { slot: "10:30 · Manicure", status: "Confirmado", waiting: false },
  { slot: "14:00 · Corte", status: "Lembrete enviado", waiting: true },
];
