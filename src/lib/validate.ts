import { cleanBlock, cleanLine } from "./text";
import { parsePrice } from "./money";
import {
  CURRENCIES,
  TONES,
  type CleanPlanInput,
  type Currency,
  type PlanInput,
  type Tone,
} from "./types";

export interface PlanValidation {
  ok: boolean;
  errors: Partial<Record<keyof PlanInput, string>>;
  value?: CleanPlanInput;
}

export function normalizeStoreLink(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function parseLessons(raw: string | string[]): string[] {
  const lines = Array.isArray(raw)
    ? raw
    : cleanBlock(raw)
        .split("\n")
        .flatMap((line) => line.split(/[;•]/));
  return lines.map((line) => cleanLine(line.replace(/^[-*\d.)\s]+/, ""))).filter(Boolean);
}

export function validatePlanInput(input: PlanInput): PlanValidation {
  const title = cleanLine(input.title);
  const blurb = cleanLine(input.blurb);
  const audience = cleanLine(input.audience);
  const promise = cleanLine(input.promise);
  const lessons = parseLessons(input.lessons);
  const price = parsePrice(input.price);
  const errors: PlanValidation["errors"] = {};

  if (title.length < 2) errors.title = "Enter the ebook title.";
  if (title.length > 80) errors.title = "Keep the title under 80 characters.";
  if (blurb.length < 12) errors.blurb = "Write a short blurb of at least 12 characters.";
  if (blurb.length > 280) errors.blurb = "Keep the blurb under 280 characters.";
  if (audience.length < 4) errors.audience = "Say who the book is for.";
  if (audience.length > 120) errors.audience = "Keep the reader under 120 characters.";
  if (promise.length < 8) {
    errors.promise = "Write the key promise or pain point.";
  }
  if (promise.length > 180) {
    errors.promise = "Keep the promise under 180 characters.";
  }
  if (lessons.length < 3) errors.lessons = "Add 3 to 5 key lessons, one on each line.";
  if (lessons.length > 5) errors.lessons = "Use at most 5 key lessons.";
  if (lessons.some((lesson) => lesson.length < 4)) {
    errors.lessons = "Each lesson needs a few words.";
  }
  if (lessons.some((lesson) => lesson.length > 140)) {
    errors.lessons = "Keep each lesson under 140 characters.";
  }
  if (price === null) errors.price = "Enter a price greater than zero.";
  if (!CURRENCIES.includes(input.currency)) {
    errors.currency = "Choose a currency.";
  }
  if (!TONES.includes(input.tone)) errors.tone = "Choose a tone.";

  const buyLink = normalizeStoreLink(input.buyLink);
  if (!buyLink) {
    errors.buyLink = "Enter a buy link that starts with https://";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    errors,
    value: {
      title,
      blurb,
      audience,
      promise,
      lessons,
      price: price as number,
      currency: input.currency as Currency,
      buyLink: buyLink as string,
      tone: input.tone as Tone,
    },
  };
}
