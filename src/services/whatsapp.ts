import { siteConfig } from "@/config/site";

const WHATSAPP_BASE_URL = "https://wa.me";

/** Monta o link wa.me com mensagem pré-preenchida. Função pura. */
export function buildWhatsAppLink(message: string = siteConfig.whatsapp.defaultMessage): string {
  const digits = siteConfig.whatsapp.number.replace(/\D/g, "");
  return `${WHATSAPP_BASE_URL}/${digits}?text=${encodeURIComponent(message)}`;
}
