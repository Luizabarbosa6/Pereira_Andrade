import { About } from "@/components/sections/About";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { BenefitQuiz } from "@/components/sections/BenefitQuiz";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BenefitsSection />
      <HowItWorks />
      <About />
      <Faq />
      <Contact />
      <BenefitQuiz />
    </>
  );
}
