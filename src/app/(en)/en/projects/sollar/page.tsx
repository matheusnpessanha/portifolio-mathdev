import type { Metadata } from "next";
import { SollarPage } from "@/components/pages/sollar-page";
import { projectMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...projectMetadata("en", "sollar"),
  // Fora do Google até o cliente autorizar a publicação.
  robots: { index: false, follow: false },
};

export default function Page() {
  return <SollarPage lang="en" />;
}
