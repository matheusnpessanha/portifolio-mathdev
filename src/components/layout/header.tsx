import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/config/site";

export function Header() {
  return (
    <header className="border-b border-line">
      <Container className="flex items-center justify-between gap-4 py-5">
        <Link href="/" className="font-mono text-base font-medium text-ink hover:text-ink">
          mathpessa<span className="text-accent">.dev</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px]">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hidden text-body hover:text-ink md:inline">
              {item.label}
            </Link>
          ))}
          {/* Seletor de idioma: a troca real entra na fase 2 (next-intl). */}
          <span className="hidden font-mono text-[13px] text-muted sm:inline">
            PT · <span className="text-faint">EN</span>
          </span>
          <ButtonLink href={site.businessHref} size="sm">
            Para o seu negócio
          </ButtonLink>
        </nav>
      </Container>
    </header>
  );
}
