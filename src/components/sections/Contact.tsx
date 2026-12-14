import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SECTION_IDS } from "@/config/navigation";
import { contactContent } from "@/content/contact";
import { buildWhatsAppLink } from "@/services/whatsapp";

const TITLE_ID = "contact-title";

export function Contact() {
  const { eyebrow, title, description, cta, note } = contactContent;

  return (
    <section id={SECTION_IDS.contact} aria-labelledby={TITLE_ID} className="pb-20 pt-6 sm:pb-24">
      <Container>
        <div data-theme="dark" className="rounded-4xl bg-navy px-6 py-12 sm:px-12 sm:py-16">
          <p className="flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-eyebrow text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            {eyebrow}
          </p>
          <h2
            id={TITLE_ID}
            className="mt-5 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
          <ButtonLink href={buildWhatsAppLink()} variant="gold" className="mt-8">
            <WhatsAppIcon />
            {cta}
          </ButtonLink>
          <p className="mt-5 text-sm text-white/60">{note}</p>
        </div>
      </Container>
    </section>
  );
}
