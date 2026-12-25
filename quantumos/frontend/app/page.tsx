import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { AgentRoster } from "@/components/landing/AgentRoster";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { LiveDemo } from "@/components/landing/LiveDemo";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <AgentRoster />
      <FeatureGrid />
      <LiveDemo />
      <FinalCTA />
      <Footer />
    </main>
  );
}
