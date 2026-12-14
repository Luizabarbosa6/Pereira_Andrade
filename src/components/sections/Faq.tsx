import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SECTION_IDS } from "@/config/navigation";
import { faqItems } from "@/features/faq/data/faq";
import { buildWhatsAppLink } from "@/services/whatsapp";

const TITLE_ID = "faq-title";

export function Faq() {
  return (
    <section id={SECTION_IDS.faq} aria-labelledby={TITLE_ID} className="py-20 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionTitle
            eyebrow="Dúvidas frequentes"
            title="Perguntas que ouvimos todos os dias"
            titleId={TITLE_ID}
            description="Se a sua dúvida não estiver aqui, ela também pode ser respondida pelo WhatsApp, sem compromisso."
          />
          <ButtonLink href={buildWhatsAppLink()} variant="outline" className="mt-8">
            <WhatsAppIcon className="h-4 w-4" />
            Tirar uma dúvida
          </ButtonLink>
        </div>
        <Accordion items={faqItems} />
      </Container>
    </section>
  );
}
