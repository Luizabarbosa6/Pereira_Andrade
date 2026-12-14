interface WhatsAppConfig {
  /** Formato internacional, só dígitos: 55 + DDD + número. */
  readonly number: string;
  readonly defaultMessage: string;
}

interface AddressConfig {
  readonly street: string;
  readonly city: string;
  readonly state: string;
  readonly postalCode: string;
  readonly country: string;
}

interface SeoConfig {
  readonly title: string;
  readonly titleTemplate: string;
  readonly description: string;
  readonly keywords: readonly string[];
}

interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly initials: string;
  readonly tagline: string;
  readonly url: string;
  readonly locale: string;
  readonly whatsapp: WhatsAppConfig;
  readonly address: AddressConfig;
  readonly areaServed: readonly string[];
  readonly legalNotice: string;
  readonly seo: SeoConfig;
}

// TODO: substituir todos os valores marcados pelos dados reais da cliente.
export const siteConfig: SiteConfig = {
  name: "Pereira & Andrade Advocacia e Consultoria",
  shortName: "Pereira & Andrade",
  initials: "P&A",
  tagline: "Advocacia e Consultoria",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "pt-BR", // TODO: confirmar o formato exigido pela OAB
  whatsapp: {
    number: "5581936181760", 
    defaultMessage: "Olá! Gostaria de conversar sobre um benefício do INSS.",
  },
  address: {
    street: "Rua Nossa Senhora de Fátima, 123, Sala 04", 
    city: "Recife",
    state: "PE",
    postalCode: "50781-725", 
    country: "BR",
  },
  areaServed: ["Recife", "Pernambuco"],
  legalNotice: "Conteúdo informativo, não substitui a consulta jurídica.",
  seo: {
    title: "Direito Previdenciário em Recife e todo Pernambuco",
    titleTemplate: "%s | Pereira & Andrade",
    description:
      "Escritório de Direito Previdenciário em Recife. Explicamos benefícios do INSS em linguagem simples e acompanhamos o seu caso, com atendimento presencial e à distância.",
    keywords: [
      "direito previdenciário",
      "advogado previdenciário Recife",
      "INSS",
      "BPC LOAS",
      "aposentadoria rural",
      "salário-maternidade",
      "auxílio-acidente",
      "auxílio-reclusão",
    ],
  },
};
