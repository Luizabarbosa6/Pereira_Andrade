import { Check, CircleAlert } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { formatDateBR } from "@/lib/formatters";
import { buildWhatsAppLink } from "@/services/whatsapp";
import { legalValues } from "../data/legal-values";
import type { Benefit } from "../types";

interface BenefitDetailProps {
  readonly benefit: Benefit;
  readonly titleId: string;
}

const LABEL_STYLES = "text-[0.68rem] font-semibold uppercase tracking-eyebrow text-blue";

export function BenefitDetail({ benefit, titleId }: BenefitDetailProps) {
  return (
    <div>
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold">
        <Icon name={benefit.icon} className="h-6 w-6" />
      </span>

      <h2 id={titleId} className="mt-5 text-2xl font-semibold text-navy">
        {benefit.title}
      </h2>
      <p className="mt-2 leading-relaxed text-muted">{benefit.subtitle}</p>

      <h3 className={`${LABEL_STYLES} mt-8`}>O que é</h3>
      <p className="mt-3 leading-relaxed text-ink">{benefit.whatItIs}</p>

      <h3 className={`${LABEL_STYLES} mt-8`}>Quem tem direito</h3>
      <ul className="mt-3 space-y-3">
        {benefit.whoHasRight.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-ink">
            <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <h3 className={`${LABEL_STYLES} mt-8`}>Valor</h3>
      <p className="mt-3 rounded-2xl bg-surface-muted p-5 leading-relaxed text-ink">
        {benefit.value}
      </p>

      <div className="mt-6 rounded-2xl border border-notice-border bg-notice p-5">
        <p className="flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-eyebrow text-notice-text">
          <CircleAlert aria-hidden="true" className="h-4 w-4" />
          Aviso importante
        </p>
        <p className="mt-3 leading-relaxed text-ink">{benefit.notice}</p>
      </div>

      <p className="mt-4 text-xs text-muted">
        Valores de referência de {legalValues.referenceYear}, conferidos em{" "}
        {formatDateBR(legalValues.lastUpdated)}.
      </p>

      <ButtonLink href={buildWhatsAppLink(benefit.whatsappMessage)} fullWidth className="mt-6">
        <WhatsAppIcon />
        Falar sobre este benefício
      </ButtonLink>
    </div>
  );
}
