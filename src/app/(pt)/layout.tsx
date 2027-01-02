import type { ReactNode } from "react";
import { Document } from "@/components/layout/document";
import { baseMetadata } from "@/lib/metadata";

export const metadata = baseMetadata("pt");

// Layout raiz das páginas em português. O "(pt)" não aparece na URL.
export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return <Document lang="pt">{children}</Document>;
}
