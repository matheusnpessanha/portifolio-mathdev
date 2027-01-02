import Link from "next/link";
import { ContactLink } from "@/components/services/contact-link";
import { Container } from "@/components/ui/container";

const nav = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como", label: "Como funciona" },
  { href: "#precos", label: "Preços" },
];

export function ServicesHeader() {
  return (
    <header className="border-b border-day-line bg-day-surface">
      <Container className="flex items-center justify-between gap-4 py-[18px]">
        <Link href="/" className="font-mono text-base font-medium text-day-ink hover:text-day-ink">
          mathpessa<span className="text-day-accent">.dev</span>
        </Link>
        <nav className="flex items-center gap-6 text-[15px]">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hidden text-day-muted hover:text-day-ink md:inline">
              {item.label}
            </a>
          ))}
          <ContactLink size="sm" />
        </nav>
      </Container>
    </header>
  );
}
