import type { Metadata } from "next";
import { Document } from "@/components/layout/document";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { routes } from "@/config/i18n";
import { baseMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...baseMetadata("pt"),
  title: "Página não encontrada · Page not found",
};

// Endereço que não existe. Vale para os dois idiomas, por isso o texto em inglês junto.
export default function GlobalNotFound() {
  return (
    <Document lang="pt">
      <Header lang="pt" />
      <main className="flex-1">
        <Section className="flex flex-col items-start gap-5">
          <p className="font-mono text-[13px] text-accent">404</p>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-[40px]">Página não encontrada</h1>
          <p lang="en" className="text-lg text-body">
            Page not found
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={routes.home.pt}>Voltar ao início</ButtonLink>
            <ButtonLink href={routes.home.en} variant="outline" lang="en" hrefLang="en">
              Back to home
            </ButtonLink>
          </div>
        </Section>
      </main>
      <Footer lang="pt" />
    </Document>
  );
}
