// Idiomas do site e o endereço de cada página em cada um.
// /servicos não entra aqui: existe só em português.
export type Locale = "pt" | "en";

export type Route = "home" | "sollar" | "cofris";

export const routes: Record<Route, Record<Locale, string>> = {
  home: { pt: "/", en: "/en" },
  sollar: { pt: "/projetos/sollar", en: "/en/projects/sollar" },
  cofris: { pt: "/projetos/cofris", en: "/en/projects/cofris" },
};

// Valor do atributo lang do HTML e do hreflang.
export const htmlLang = { pt: "pt-BR", en: "en" } as const;
