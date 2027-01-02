import type { Content } from "@/content";

export const cofris: Content["cofris"] = {
  seoTitle: "Cofri$ SaaS",
  title: "Cofri$",
  summary:
    "Personal finance app that grew out of my own spreadsheet: transactions, cards and categories in one place, with import from the spreadsheet you already use.",
  appUrl: "https://cofris-finance.lovable.app",
  openApp: "Open the app",
  appNote: "The app is in Portuguese. The home page is open to everyone; using the app requires a free account.",
  imageAlt: "Cofri$ home page, in Portuguese, with a headline that means Your finances, your way",
  facts: [
    { label: "Type", value: "My own SaaS" },
    { label: "Role", value: "Creator and developer" },
    { label: "Status", value: "In development", highlight: true },
  ],
  headings: {
    problem: "The problem",
    solution: "The solution",
    features: "What the app does",
    stack: "How it's built",
    next: "Next step, planned",
  },
  problem:
    "Cofri$ started as the spreadsheet I used to track my own spending. Making it work for other people came with an obstacle: everyone organizes their expenses differently.",
  solution:
    "An app with flexible import: you upload your spreadsheet as CSV or Excel and the columns are mapped automatically, with no template to follow.",
  features: [
    { title: "Transactions", text: "Income and expenses, with filters by period, card, type and category." },
    { title: "Visual summary", text: "Charts of expenses by category and by card, with Excel export." },
    { title: "Cards and categories", text: "Spending organized into custom cards and categories." },
    { title: "Data kept separate by account", text: "Each user sees only their own finances." },
  ],
  stack: [
    { title: "React and TypeScript", text: "The app's interface." },
    { title: "Supabase", text: "Relational database, on PostgreSQL." },
    { title: "Prototyped with AI", text: "I used AI to get quickly to a first version people can open and try." },
  ],
  next: {
    summary:
      "An AI assistant: you type “I spent 45 reais on groceries today with my Nubank card” and the app prepares the entry. It will also analyze your spending and point out where you could save.",
    decisions: [
      {
        title: "Structured response",
        text: "A Supabase Edge Function will send the text to the Claude API and get back JSON with the amount, description, card and category. Card and category are matched against the ones the user has already set up.",
      },
      {
        title: "Nothing is saved without confirmation",
        text: "The AI only fills in an editable preview. The user is the one who confirms or corrects it. If the amount or description is missing, the assistant asks right in the chat.",
      },
      {
        title: "Costs under control",
        text: "Every message has an API cost, so the assistant will be part of the paid plan.",
      },
    ],
  },
  tags: ["React", "TypeScript", "Supabase", "Prototyped with AI"],
};
