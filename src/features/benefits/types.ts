import type { IconName } from "@/lib/icons";

export type BenefitId =
  | "auxilio-acidente"
  | "bpc-loas"
  | "auxilio-reclusao"
  | "aposentadoria-rural"
  | "salario-maternidade";

export interface Benefit {
  readonly id: BenefitId;
  readonly title: string;
  readonly icon: IconName;
  /** Frase curta exibida no card. */
  readonly summary: string;
  /** Frase de apoio exibida no topo do detalhe. */
  readonly subtitle: string;
  readonly whatItIs: string;
  readonly whoHasRight: readonly string[];
  readonly value: string;
  readonly notice: string;
  /** Mensagem pré-preenchida no WhatsApp ao falar sobre este benefício. */
  readonly whatsappMessage: string;
}
