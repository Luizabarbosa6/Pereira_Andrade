import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SECTION_IDS, navigationItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/services/whatsapp";
import { MobileMenu } from "./MobileMenu";

const CTA_LABEL = "Falar no WhatsApp";

export function Header() {
  const whatsAppHref = buildWhatsAppLink();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/20 bg-background/85 backdrop-blur-md">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <a href={`#${SECTION_IDS.hero}`} aria-label={`${siteConfig.name}, ir para o início`}>
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-heading text-sm font-medium text-navy hover:text-blue"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink href={whatsAppHref} className="hidden md:inline-flex">
          <WhatsAppIcon className="h-4 w-4" />
          {CTA_LABEL}
        </ButtonLink>

        <MobileMenu items={navigationItems} ctaHref={whatsAppHref} ctaLabel={CTA_LABEL} />
      </Container>
    </header>
  );
}
