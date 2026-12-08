import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCta } from "@/components/layout/FloatingCta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="conteudo"></main>
      <Footer />
      <FloatingCta />
    </>
  );
}
