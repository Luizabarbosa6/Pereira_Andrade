import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SECTION_IDS } from "@/config/navigation";
import { aboutContent } from "@/content/about";
import { Reveal } from "@/components/ui/Reveal";

const TITLE_ID = "about-title";

export function About() {
  const { eyebrow, title, paragraphs, pillars, image } = aboutContent;

  return (
    <section id={SECTION_IDS.about} aria-labelledby={TITLE_ID} className="py-20 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="rounded-[2.5rem] border border-gold/40 p-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl bg-surface-muted">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <SectionTitle eyebrow={eyebrow} title={title} titleId={TITLE_ID} />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <li key={pillar.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-navy">
                  <Icon name={pillar.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
