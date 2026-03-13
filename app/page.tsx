import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AnimatedShowcase } from "@/components/AnimatedShowcase";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { PhoneMockup } from "@/components/PhoneMockup";
import { BetaCapture } from "@/components/BetaCapture";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[--color-background]">
      <Navbar />
      <Hero />
      <AnimatedShowcase />
      <Features />
      <HowItWorks />
      <PhoneMockup />
      <BetaCapture />
      <Footer />
    </main>
  );
}
