import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navigationItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/services/whatsapp";

export function Footer() {
  const { address, legalNotice, name, oabRegistration } = siteConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer data-theme="dark" className="bg-navy pb-24 pt-14 text-white/70 sm:pb-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo tone="dark" />
            <p className="mt-6 max-w-xs leading-relaxed">
              Direito Previdenciário em {address.city}, com atendimento em todo o Pernambuco.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <address className="space-y-4 not-italic">
            <p className="flex items-start gap-2.5">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {address.street}
                <br />
                {address.city}-{address.state}
              </span>
            </p>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold" />
              Atendimento por WhatsApp
            </a>
          </address>
        </div>

        <div className="mt-12 space-y-2 border-t border-white/15 pt-6 text-sm text-white/60">
          <p>{legalNotice}</p>
          <p>
            © {currentYear} {name}. Todos os direitos reservados. {oabRegistration}
          </p>
        </div>
      </Container>
    </footer>
  );
}
