"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { htmlLang, routes, type Locale } from "@/config/i18n";

const names = { pt: "Português", en: "English" } as const;
const locales = ["pt", "en"] as const;

// Abre a mesma página no outro idioma. Página sem tradução leva ao início.
export function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  const current = Object.values(routes).find((r) => r[lang] === pathname) ?? routes.home;

  return (
    <div role="group" aria-label={label} className="flex items-center font-mono text-[13px]">
      {locales.map((l, i) => (
        <span key={l} className={l === lang ? "hidden sm:inline" : ""}>
          {i > 0 && (
            <span aria-hidden className="hidden text-faint sm:inline">
              ·
            </span>
          )}
          {l === lang ? (
            <span aria-current="true" className="px-1.5 py-2 text-ink">
              {l.toUpperCase()}
            </span>
          ) : (
            <Link
              href={current[l]}
              hrefLang={htmlLang[l]}
              lang={htmlLang[l]}
              aria-label={names[l]}
              className="inline-block px-1.5 py-2 text-muted underline decoration-border-hover underline-offset-4 hover:text-ink"
            >
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
