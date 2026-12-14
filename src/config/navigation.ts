import type { NavItem } from "@/types/global";

export const SECTION_IDS = {
  hero: "inicio",
  benefits: "beneficios",
  quiz: "descubra",
  howItWorks: "como-funciona",
  about: "sobre",
  faq: "duvidas",
  contact: "contato",
} as const;

export const MAIN_CONTENT_ID = "conteudo";


export const navigationItems: readonly NavItem[] = [
  { label: "Benefícios", href: `#${SECTION_IDS.benefits}` },
  { label: "Como funciona", href: `#${SECTION_IDS.howItWorks}` },
  { label: "Sobre", href: `#${SECTION_IDS.about}` },
  { label: "Dúvidas", href: `#${SECTION_IDS.faq}` },
  { label: "Contato", href: `#${SECTION_IDS.contact}` },
];

