import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppLink } from "@/services/whatsapp";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold shadow-float transition-colors hover:bg-navy-hover motion-reduce:transition-none"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
