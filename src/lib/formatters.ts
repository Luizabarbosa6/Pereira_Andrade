const LOCALE = "pt-BR";

const currencyFormatter = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "BRL",
});

export function formatCurrencyBRL(value: number): string {
  return currencyFormatter.format(value);
}

/** Recebe uma data ISO (AAAA-MM-DD) e devolve DD/MM/AAAA, sem deslocamento de fuso. */
export function formatDateBR(isoDate: string): string {
  return new Intl.DateTimeFormat(LOCALE, { timeZone: "UTC" }).format(new Date(isoDate));
}
