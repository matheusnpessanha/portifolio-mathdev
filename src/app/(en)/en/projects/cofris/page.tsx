import type { Metadata } from "next";
import { CofrisPage } from "@/components/pages/cofris-page";
import { projectMetadata } from "@/lib/metadata";

export const metadata: Metadata = projectMetadata("en", "cofris");

export default function Page() {
  return <CofrisPage lang="en" />;
}
