import type { Metadata } from "next";
import PageNotFound from "@/components/page-not-found/PageNotFound";

export const metadata: Metadata = {
  title: "404 — Page not found | Metalmark",
};

export default function NotFound() {
  return <PageNotFound />;
}
