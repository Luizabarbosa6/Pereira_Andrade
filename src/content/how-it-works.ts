import type { IconName } from "@/lib/icons";

interface Step {
  readonly icon: IconName;
  readonly title: string;
  readonly description: string;
}

interface HowItWorksContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly steps: readonly Step[];
}

export const howItWorksContent: HowItWorksContent = {
  eyebrow: "Como funciona",
  title: "Um caminho claro, do primeiro contato ao acompanhamento",
  description:
    "Não é preciso entender de INSS para começar. Explicamos cada etapa, com calma, antes de qualquer decisão.",
  steps: [
    {
      icon: "messageCircle",
      title: "Conversa inicial",
      description:
        "Você chama o escritório no WhatsApp e conta o que aconteceu. Escutamos com atenção e explicamos, em linguagem simples, quais caminhos existem para a sua situação.",
    },
    {
      icon: "fileSearch",
      title: "Análise do caso",
      description:
        "Reunimos e conferimos documentos, prazos e requisitos. Você entende as possibilidades e decide o que fazer, sem pressa.",
    },
    {
      icon: "listChecks",
      title: "Acompanhamento",
      description:
        "Acompanhamos o pedido junto ao INSS e mantemos você informado a cada etapa, de forma direta e sem juridiquês.",
    },
  ],
};
