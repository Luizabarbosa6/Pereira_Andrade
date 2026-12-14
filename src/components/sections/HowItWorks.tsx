import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SECTION_IDS } from "@/config/navigation";
import { howItWorksContent } from "@/content/how-it-works";
import { HowItWorksSteps } from "./HowItWorksSteps";

const TITLE_ID = "how-it-works-title";

export function HowItWorks() {
  const { eyebrow, title, description, steps } = howItWorksContent;

  return (
    <section
      id={SECTION_IDS.howItWorks}
      aria-labelledby={TITLE_ID}
      data-theme="dark"
      className="relative overflow-hidden bg-navy py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full border border-white/10"
      />
      <Container className="relative">
        <SectionTitle
          eyebrow={eyebrow}
          title={title}
          titleId={TITLE_ID}
          description={description}
          tone="dark"
        />
        <HowItWorksSteps steps={steps} />
      </Container>
    </section>
  );
}