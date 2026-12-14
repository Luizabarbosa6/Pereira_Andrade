/**
 * ÚNICA fonte de valores que mudam todo ano (salário mínimo, limites de renda).
 * Ao atualizar qualquer número, atualize também `lastUpdated`.
 * Os textos dos benefícios derivam daqui: não escreva valores à mão em outros arquivos.
 */

const MINIMUM_WAGE = 1621;
const BPC_INCOME_FRACTION = 0.25;

export const legalValues = {
  /** Data da última conferência dos valores (AAAA-MM-DD). */
  lastUpdated: "2026-11-25",
  referenceYear: 2026,
  /** Decreto 12.797/2025. */
  minimumWage: MINIMUM_WAGE,
  /** BPC: renda familiar por pessoa de até 1/4 do salário mínimo. */
  bpcIncomeFraction: BPC_INCOME_FRACTION,
  bpcPerCapitaIncomeLimit: MINIMUM_WAGE * BPC_INCOME_FRACTION,
  /** Auxílio-reclusão: limite de baixa renda (prisões ocorridas em 2026). */
  prisonAidIncomeLimit: 1980.38,
  /** Auxílio-reclusão: contribuições mensais mínimas antes da prisão. */
  prisonAidMinContributions: 24,
  /** Aposentadoria rural por idade: meses de atividade rural e idades mínimas. */
  ruralRetirement: { minMonths: 180, minAgeMen: 60, minAgeWomen: 55 },
  /** Salário-maternidade: duração padrão em dias. */
  maternityDurationDays: 120,
} as const;
