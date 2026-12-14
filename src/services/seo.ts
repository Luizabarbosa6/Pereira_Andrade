import { siteConfig } from "@/config/site";

interface LegalServiceJsonLd {
  readonly "@context": "https://schema.org";
  readonly "@type": "LegalService";
  readonly name: string;
  readonly url: string;
  readonly description: string;
  readonly telephone: string;
  readonly address: {
    readonly "@type": "PostalAddress";
    readonly streetAddress: string;
    readonly addressLocality: string;
    readonly addressRegion: string;
    readonly postalCode: string;
    readonly addressCountry: string;
  };
  readonly areaServed: readonly string[];
  readonly knowsAbout: readonly string[];
}

export function buildLegalServiceJsonLd(): LegalServiceJsonLd {
  const { name, url, seo, whatsapp, address, areaServed } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name,
    url,
    description: seo.description,
    telephone: `+${whatsapp.number.replace(/\D/g, "")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    areaServed,
    knowsAbout: seo.keywords,
  };
}

/** Serializa JSON-LD de forma segura para injetar em <script>. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
