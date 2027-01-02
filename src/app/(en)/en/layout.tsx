import type { ReactNode } from "react";
import { Document } from "@/components/layout/document";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { baseMetadata } from "@/lib/metadata";

export const metadata = baseMetadata("en");

// Layout raiz das páginas em inglês (/en).
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <Document lang="en">
      <Header lang="en" />
      <main className="flex-1">{children}</main>
      <Footer lang="en" />
    </Document>
  );
}
