import { Container } from "@/components/ui/container";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-wrap justify-between gap-3 py-6 text-sm text-muted">
        <span>
          © {site.year} {site.name}
        </span>
        <span className="font-mono">Feito com Next.js · {site.location}</span>
      </Container>
    </footer>
  );
}
