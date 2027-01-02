import Link from "next/link";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes, type Locale } from "@/config/i18n";
import { content } from "@/content";

export function Header({ lang }: { lang: Locale }) {
  const { nav, cta, language } = content[lang].ui.header;
  return (
    <header className="border-b border-line">
      <Container className="flex items-center justify-between gap-2 py-5 sm:gap-4">
        <Link href={routes.home[lang]} className="font-mono text-base font-medium text-ink hover:text-ink">
          mathpessa<span className="text-accent">.dev</span>
        </Link>
        <nav className="flex items-center gap-2 text-[15px] sm:gap-7">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hidden text-body hover:text-ink lg:inline">
              {item.label}
            </Link>
          ))}
          <LanguageSwitch lang={lang} label={language} />
          <ButtonLink href={cta.href} size="sm" className="max-sm:!px-3 max-sm:!text-[13px]">
            {cta.label}
          </ButtonLink>
        </nav>
      </Container>
    </header>
  );
}
