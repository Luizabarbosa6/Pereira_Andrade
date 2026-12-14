import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SECTION_IDS } from "@/config/navigation";
import { BenefitsGrid } from "@/features/benefits/components/BenefitsGrid";
import { benefits } from "@/features/benefits/data/benefits";

const TITLE_ID = "benefits-title";

export function BenefitsSection() {
  return (
    <section id={SECTION_IDS.benefits} aria-labelledby={TITLE_ID} className="py-20 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow="Benefícios do INSS"
          title="Direitos que existem, mas nem sempre chegam a quem precisa"
          titleId={TITLE_ID}
          description="Conheça cinco benefícios previdenciários e assistenciais, quem pode ter direito e o que costuma ser analisado em cada um."
        />
        <div className="mt-12">
          <BenefitsGrid benefits={benefits} />
        </div>
      </Container>
    </section>
  );
}
