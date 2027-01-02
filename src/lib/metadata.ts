import type { Metadata } from "next";
import { htmlLang, routes, type Locale, type Route } from "@/config/i18n";
import { site } from "@/config/site";
import { content } from "@/content";

// Base do layout de cada idioma.
export function baseMetadata(lang: Locale): Metadata {
  const { seo } = content[lang].ui;
  return {
    metadataBase: new URL(site.url),
    title: { default: seo.title, template: `%s · ${site.name}` },
    description: seo.description,
    openGraph: openGraph(lang, "website", seo.title, seo.description),
    twitter: { card: "summary_large_image" },
  };
}

// Endereço oficial da página e o da mesma página no outro idioma, para o Google.
export function alternates(lang: Locale, route: Route): Metadata["alternates"] {
  const { pt, en } = routes[route];
  return {
    canonical: routes[route][lang],
    languages: { [htmlLang.pt]: pt, [htmlLang.en]: en, "x-default": en },
  };
}

// Metadados das páginas de projeto.
export function projectMetadata(lang: Locale, route: "sollar" | "cofris"): Metadata {
  const { seoTitle, summary } = content[lang][route];
  return {
    title: seoTitle,
    description: summary,
    alternates: alternates(lang, route),
    openGraph: openGraph(lang, "article", seoTitle, summary),
  };
}

function openGraph(lang: Locale, type: "website" | "article", title: string, description: string) {
  const { locale, image, imageAlt } = content[lang].ui.seo;
  return {
    type,
    locale,
    siteName: site.name,
    title,
    description,
    images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
  };
}
