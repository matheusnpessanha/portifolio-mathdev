import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

// Páginas do portfólio (tema escuro). O "(site)" não aparece na URL;
// /servicos fica fora porque tem cabeçalho e cores próprios.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header lang="pt" />
      <main className="flex-1">{children}</main>
      <Footer lang="pt" />
    </>
  );
}
