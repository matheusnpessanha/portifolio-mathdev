import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "Página não encontrada" };

// Endereço que não existe: mantém o menu do site, que mora no layout de (site).
export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Section className="flex flex-col items-start gap-5">
          <p className="font-mono text-[13px] text-accent">404</p>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-[40px]">Página não encontrada</h1>
          <ButtonLink href="/">Voltar ao início</ButtonLink>
        </Section>
      </main>
      <Footer />
    </>
  );
}
