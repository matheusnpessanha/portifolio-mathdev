import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { alternates } from "@/lib/metadata";

export const metadata: Metadata = { alternates: alternates("pt", "home") };

export default function Page() {
  return <HomePage lang="pt" />;
}
