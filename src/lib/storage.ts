import { SAMPLE_EBOOK } from "../data/sample";
import type { Language, PlanInput, Tone } from "./types";
import { CURRENCIES, TONES } from "./types";

const DRAFT_KEY = "tiktok-promo-planner:draft";
const SEED_KEY = "tiktok-promo-planner:seed";
const LANG_KEY = "tiktok-promo-planner:lang";
const CHECKLIST_KEY = "tiktok-promo-planner:checklist";
const SAMPLE_FLAG_KEY = "tiktok-promo-planner:sample";

export interface SavedDraft extends PlanInput {
  lessonsText: string;
}

export function loadDraft(): { draft: SavedDraft; usedSample: boolean } {
  const raw = read(DRAFT_KEY);
  if (!raw) {
    return { draft: toDraft(SAMPLE_EBOOK), usedSample: true };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<SavedDraft>;
    return { draft: normalizeDraft(parsed), usedSample: read(SAMPLE_FLAG_KEY) === "1" };
  } catch {
    return { draft: toDraft(SAMPLE_EBOOK), usedSample: true };
  }
}

export function saveDraft(draft: SavedDraft, usedSample: boolean): void {
  write(DRAFT_KEY, JSON.stringify(draft));
  write(SAMPLE_FLAG_KEY, usedSample ? "1" : "0");
}

export function loadSeed(): number {
  const raw = read(SEED_KEY);
  const seed = raw ? Number(raw) : 1;
  return Number.isFinite(seed) && seed > 0 ? Math.floor(seed) : 1;
}

export function saveSeed(seed: number): void {
  write(SEED_KEY, String(seed));
}

export function loadLanguage(): Language {
  return read(LANG_KEY) === "fr" ? "fr" : "en";
}

export function saveLanguage(language: Language): void {
  write(LANG_KEY, language);
}

export function loadChecklist(): Record<string, boolean> {
  const raw = read(CHECKLIST_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveChecklist(state: Record<string, boolean>): void {
  write(CHECKLIST_KEY, JSON.stringify(state));
}

export function toDraft(input: PlanInput): SavedDraft {
  return {
    ...input,
    lessons: [...input.lessons],
    lessonsText: input.lessons.join("\n"),
  };
}

function normalizeDraft(parsed: Partial<SavedDraft>): SavedDraft {
  const lessonsText =
    typeof parsed.lessonsText === "string"
      ? parsed.lessonsText
      : Array.isArray(parsed.lessons)
        ? parsed.lessons.join("\n")
        : SAMPLE_EBOOK.lessons.join("\n");
  const tone = TONES.includes(parsed.tone as Tone) ? (parsed.tone as Tone) : "warm";
  const currency = CURRENCIES.includes(parsed.currency as SavedDraft["currency"])
    ? (parsed.currency as SavedDraft["currency"])
    : "NGN";

  return {
    title: stringOr(parsed.title, SAMPLE_EBOOK.title),
    blurb: stringOr(parsed.blurb, SAMPLE_EBOOK.blurb),
    audience: stringOr(parsed.audience, SAMPLE_EBOOK.audience),
    promise: stringOr(parsed.promise, SAMPLE_EBOOK.promise),
    lessons: lessonsText.split("\n").map((line) => line.trim()).filter(Boolean),
    lessonsText,
    price: stringOr(parsed.price, SAMPLE_EBOOK.price),
    currency,
    buyLink: stringOr(parsed.buyLink, SAMPLE_EBOOK.buyLink),
    tone,
  };
}

function stringOr(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private mode can block storage. The planner still works for this visit.
  }
}
