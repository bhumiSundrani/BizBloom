import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PortfolioCarousel from "@/components/PortfolioCarousel";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <PortfolioCarousel />
      <TestimonialsCarousel />
      <Process />
      <FAQ />
      <ContactForm />
    </>
  );
}
