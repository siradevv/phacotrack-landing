import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScanTypes from "@/components/ScanTypes";
import HowItWorks from "@/components/HowItWorks";
import Outcomes from "@/components/Outcomes";
import Features from "@/components/Features";
import Privacy from "@/components/Privacy";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar overDarkHero />
      <main id="content">
        <Hero />
        <ScanTypes />
        <HowItWorks />
        <Outcomes />
        <Features />
        <Privacy />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
