import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SlideToTalk } from "@/components/ui/SlideToTalk";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SECTION_IDS } from "@/config/navigation";
import { heroContent } from "@/content/hero";
import { buildWhatsAppLink } from "@/services/whatsapp";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const {
    badge,
    title,
    description,
    primaryCta,
    secondaryCta,
    note,
    trustItems,
    image,
    floatingCard,
  } = heroContent;
  const whatsAppHref = buildWhatsAppLink();

  return (
    <section
      id={SECTION_IDS.hero}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-gold/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-navy/10 blur-3xl"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Badge>{badge}</Badge>
          <h1
            id="hero-title"
            className="mt-7 text-4xl font-semibold leading-[1.1] text-navy sm:text-5xl lg:text-[3.4rem]"
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <SlideToTalk href={whatsAppHref} className="sm:hidden" />
            <ButtonLink href={whatsAppHref} className="hidden sm:inline-flex">
              <WhatsAppIcon />
              {primaryCta}
            </ButtonLink>
            <ButtonLink href={`#${SECTION_IDS.benefits}`} variant="outline">
              {secondaryCta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">{note}</p>

          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink/15 pt-6">
            {trustItems.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2.5 text-sm font-medium text-blue"
              >
                <Icon name={item.icon} className="h-4 w-4" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pb-10">
          <div className="rounded-[2.5rem] border border-gold/40 p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-4xl bg-surface-muted">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-0 left-8 max-w-[18rem] rounded-2xl border border-white/60 bg-white/60 p-5 shadow-card backdrop-blur-xl">
            <p className="text-[0.65rem] font-semibold uppercase tracking-eyebrow text-blue">
              {floatingCard.label}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{floatingCard.text}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}