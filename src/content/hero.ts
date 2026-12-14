import type { IconName } from "@/lib/icons";
import type { ImageAsset } from "@/types/global";

interface TrustItem {
  readonly icon: IconName;
  readonly label: string;
}

interface HeroContent {
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly note: string;
  readonly trustItems: readonly TrustItem[];
  readonly image: ImageAsset;
  readonly floatingCard: { readonly label: string; readonly text: string };
}

export const heroContent: HeroContent = {
  badge: "Direito previdenciário · Recife e todo Pernambuco",
  title: "Seus direitos previdenciários, defendidos com estratégia e proximidade",
  description:
    "Se você busca um benefício para si ou ajuda alguém da sua família, analisamos o caso com atenção, explicamos cada etapa em linguagem simples e acompanhamos você junto ao INSS. Atendimento presencial no Recife e à distância em todo o Pernambuco.",
  primaryCta: "Falar no WhatsApp",
  secondaryCta: "Conhecer os benefícios",
  note: "Se hoje você está sem renda, comece contando o que aconteceu. Não é preciso entender de INSS para dar o primeiro passo.",
  trustItems: [
    { icon: "ear", label: "Escuta atenta" },
    { icon: "fileText", label: "Linguagem clara" },
    { icon: "heartHandshake", label: "Acompanhamento próximo" },
  ],
  // TODO: trocar pela foto real (ex.: /images/hero.webp) mantendo o alt descritivo.
  image: { src: "/images/ap-advocacia.png", alt: "Vista do Recife ao entardecer, com a ponte sobre o rio" },
  floatingCard: {
    label: "Atendimento",
    text: "Presencial no Recife e à distância para clientes de todo o Pernambuco.",
  },
};
