"use client";

import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import type { Benefit } from "../types";
import { BenefitCard } from "./BenefitCard";
import { BenefitDetail } from "./BenefitDetail";

interface BenefitsGridProps {
  readonly benefits: readonly Benefit[];
}

export function BenefitsGrid({ benefits }: BenefitsGridProps) {
  const [activeBenefit, setActiveBenefit] = useState<Benefit | null>(null);
  const titleId = activeBenefit ? `benefit-${activeBenefit.id}-title` : "benefit-title";

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit) => (
          <BenefitCard key={benefit.id} benefit={benefit} onOpen={setActiveBenefit} />
        ))}
      </div>

      <Dialog
        open={activeBenefit !== null}
        onClose={() => setActiveBenefit(null)}
        labelledBy={titleId}
      >
        {activeBenefit ? <BenefitDetail benefit={activeBenefit} titleId={titleId} /> : null}
      </Dialog>
    </>
  );
}
