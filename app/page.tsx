import SiteHeader from "@/components/site-header/SiteHeader";
import Hero from "@/components/hero/Hero";
import CodingAgents from "@/components/coding-agents/CodingAgents";
import Features from "@/components/features/Features";
import QuickStart from "@/components/quick-start/QuickStart";
import SiteFooter from "@/components/site-footer/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="wrap">
        <Hero />
        <CodingAgents />
        <Features />
        <QuickStart />
      </main>
      <SiteFooter />
    </>
  );
}
