import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { KitContent } from "@/components/KitContent";
import { Testimonials } from "@/components/Testimonials";
import { Producer } from "@/components/Producer";
import { HowItWorks } from "@/components/HowItWorks";
import { Guarantee } from "@/components/Guarantee";
import { Attention } from "@/components/Attention";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { LastChancePopup } from "@/components/LastChancePopup";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <KitContent />
        <Testimonials />
        <Producer />
        <HowItWorks />
        <Guarantee />
        <Attention />
        <FAQ />
      </main>
      <Footer />
      <FloatingCTA />
      <LastChancePopup />
    </div>
  );
};

export default Index;
