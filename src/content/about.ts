import type { IconName } from "@/lib/icons";
import type { ImageAsset } from "@/types/global";

interface Pillar {
  readonly icon: IconName;
  readonly title: string;
  readonly description: string;
}

interface AboutContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly pillars: readonly Pillar[];
  readonly image: ImageAsset;
}

export const aboutContent: AboutContent = {
  eyebrow: "Sobre o escritório",
  title: "Um escritório feito de escuta, método e presença",
  paragraphs: [
    "Nosso escritório nasceu com a missão de transformar desafios jurídicos em soluções eficazes. Atuamos com estratégia, comprometimento e excelência, oferecendo um atendimento próximo, claro e responsável.",
    "Trabalhamos com Direito Previdenciário no Recife, e é justamente por isso que cada pessoa atendida recebe atenção redobrada: tempo para ouvir, clareza para explicar e cuidado com cada documento.",
  ],
  pillars: [
    {
      icon: "compass",
      title: "Estratégia",
      description:
        "Cada caso é lido por inteiro antes de qualquer decisão sobre o caminho a seguir.",
    },
    {
      icon: "heartHandshake",
      title: "Comprometimento",
      description: "Você fala com quem cuida do seu caso, do primeiro contato ao acompanhamento.",
    },
    {
      icon: "sparkles",
      title: "Excelência",
      description: "Cuidado com prazos, documentos e detalhes que fazem diferença no resultado.",
    },
  ],
  // TODO: trocar pela foto real do escritório (ex.: /images/office.webp).
  image: {
    src: "/images/ad-advocacia.png",
    alt: "Mesa de trabalho do escritório com pastas e documentos",
  },
};
