import type { Currency, Language } from "./types";

const SYMBOLS: Record<Currency, string> = {
  NGN: "₦",
  GHS: "GH₵",
  KES: "KSh",
  ZAR: "R",
  XOF: "FCFA",
  XAF: "FCFA",
  USD: "$",
  GBP: "£",
  EUR: "€",
  CAD: "CA$",
};

export function parsePrice(raw: string): number | null {
  const normalized = raw.trim().replace(/,/g, "").replace(/\s+/g, "");
  if (!normalized) return null;
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0) return null;
  return value;
}

export function formatPrice(
  amount: number,
  currency: Currency,
  language: Language,
): string {
  const fraction = Number.isInteger(amount) ? 0 : 2;
  const locale = language === "fr" ? "fr-FR" : "en-NG";
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: fraction,
    maximumFractionDigits: fraction,
  }).format(amount);

  if (currency === "XOF" || currency === "XAF") {
    return `${formatted} FCFA`;
  }
  if (currency === "KES") {
    return `KSh ${formatted}`;
  }
  if (currency === "NGN" && language === "fr") {
    return `${formatted} ₦`;
  }
  return `${SYMBOLS[currency]}${formatted}`;
}

export function currencyLabel(currency: Currency): string {
  const labels: Record<Currency, string> = {
    NGN: "NGN · Nigerian naira",
    GHS: "GHS · Ghanaian cedi",
    KES: "KES · Kenyan shilling",
    ZAR: "ZAR · South African rand",
    XOF: "XOF · West African CFA franc",
    XAF: "XAF · Central African CFA franc",
    USD: "USD · US dollar",
    GBP: "GBP · British pound",
    EUR: "EUR · Euro",
    CAD: "CAD · Canadian dollar",
  };
  return labels[currency];
}
