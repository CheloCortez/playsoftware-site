import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCta } from "@/components/layout/FloatingCta";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Levels } from "@/components/sections/Levels";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { About } from "@/components/sections/About";
import { QuoteSection } from "@/components/sections/QuoteSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Work />
        <Levels />
        <HowItWorks />
        <About />
        <QuoteSection />
      </main>
      <Footer />
      <FloatingCta />
    </>
  );
}
