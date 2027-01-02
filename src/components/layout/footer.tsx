import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/i18n";
import { site } from "@/config/site";
import { content } from "@/content";

export function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-wrap justify-between gap-3 py-6 text-sm text-muted">
        <span>
          © {site.year} {site.name}
        </span>
        <span className="font-mono">{content[lang].ui.footer}</span>
      </Container>
    </footer>
  );
}
