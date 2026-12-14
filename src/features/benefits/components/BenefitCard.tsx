import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { Benefit } from "../types";

interface BenefitCardProps {
  readonly benefit: Benefit;
  readonly onOpen: (benefit: Benefit) => void;
}

export function BenefitCard({ benefit, onOpen }: BenefitCardProps) {
  return (
    <article className="relative flex flex-col rounded-3xl border border-gold/30 bg-surface p-6 shadow-card transition-shadow hover:shadow-float motion-reduce:transition-none">
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
          <Icon name={benefit.icon} className="h-5 w-5" />
        </span>
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-blue" />
      </div>

      <h3 className="mt-6 text-xl font-semibold text-navy">{benefit.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{benefit.summary}</p>

      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Ver detalhes: ${benefit.title}`}
        onClick={() => onOpen(benefit)}
        className="mt-6 self-start text-sm font-semibold text-blue after:absolute after:inset-0 after:rounded-3xl"
      >
        Ver detalhes
      </button>
    </article>
  );
}
