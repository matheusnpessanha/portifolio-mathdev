import type { Metadata } from "next";
import { SollarPage } from "@/components/pages/sollar-page";
import { projectMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...projectMetadata("pt", "sollar"),
  // Fora do Google até o cliente autorizar a publicação.
  robots: { index: false, follow: false },
};

export default function Page() {
  return <SollarPage lang="pt" />;
}
