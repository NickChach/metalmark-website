import type { Metadata } from "next";
import Documentation from "@/components/documentation/Documentation";
import SiteFooter from "@/components/site-footer/SiteFooter";
import SiteHeader from "@/components/site-header/SiteHeader";

export const metadata: Metadata = {
  title: "Documentation — Metalmark",
  description: "Explore a TypeScript project, trace callers, preview refactors and prioritise tests with the Metalmark CLI.",
};

export default function DocsPage() {
  return (
    <>
      <SiteHeader docs />
      <Documentation />
      <SiteFooter />
    </>
  );
}
