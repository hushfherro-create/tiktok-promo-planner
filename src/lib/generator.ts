import { SAMPLE_EBOOK } from "../data/sample";
import { buildHashtags, detectMarket } from "./market";
import { formatPrice } from "./money";
import { fill, hashString, mulberry32, pick, rotate } from "./text";
import {
  EN_CAROUSEL_DURATION,
  EN_DURATION,
  EN_FORMAT_LABELS,
  EN_FORMAT_NOTES,
  EN_ROLE_LABELS,
  EN_ROLES,
  EN_TIMES,
} from "./templates-en";
import {
  FR_CAROUSEL_DURATION,
  FR_DURATION,
  FR_FORMAT_LABELS,
  FR_FORMAT_NOTES,
  FR_ROLE_LABELS,
  FR_ROLES,
  FR_TIMES,
} from "./templates-fr";
import {
  DAY_ROLES,
  VIDEO_FORMATS,
  type CleanPlanInput,
  type CopyContext,
  type DayPlan,
  type Language,
  type PlanInput,
  type VideoFormat,
  type WeekPlan,
} from "./types";
import { validatePlanInput } from "./validate";

export interface GenerateOptions {
  seed?: number;
  language?: Language;
}

export function generateWeekPlan(
  input: PlanInput,
  options: GenerateOptions = {},
): WeekPlan {
  const checked = validatePlanInput(input);
  if (!checked.ok || !checked.value) {
    throw new Error("Fix the ebook details before generating a plan.");
  }
  return buildPlan(checked.value, options.seed ?? 1, options.language ?? "en");
}

export function generateSamplePlan(options: GenerateOptions = {}): WeekPlan {
  return generateWeekPlan(SAMPLE_EBOOK, options);
}

function buildPlan(
  input: CleanPlanInput,
  seed: number,
  language: Language,
): WeekPlan {
  const market = detectMarket(input);
  const priceLabel = formatPrice(input.price, input.currency, language);
  const formats = rotate(VIDEO_FORMATS, seed);
  const times = rotate(language === "fr" ? FR_TIMES : EN_TIMES, seed + 3);
  const fingerprint = [
    input.title,
    input.blurb,
    input.audience,
    input.promise,
    input.lessons.join("|"),
    String(input.price),
    input.currency,
    input.buyLink,
    input.tone,
    language,
    String(seed),
  ].join("::");
  const rng = mulberry32(hashString(fingerprint));

  const days: DayPlan[] = DAY_ROLES.map((role, index) => {
    const lesson = lessonAt(input.lessons, index);
    const lessonAlt = lessonAt(input.lessons, index + 1);
    const lessonThird = lessonAt(input.lessons, index + 2);
    const ctx: CopyContext = {
      title: input.title,
      blurb: input.blurb,
      audience: input.audience,
      promise: input.promise,
      lesson,
      lessonAlt,
      lessonThird,
      priceLabel,
      link: input.buyLink,
    };
    const values = { ...ctx };
    const bank = language === "fr" ? FR_ROLES[role] : EN_ROLES[role];
    const format = formats[index] as VideoFormat;
    const hook = fill(pick(rng, bank.hooks[input.tone]), values);
    const onScreenText = fill(pick(rng, bank.onScreen[input.tone]), values);
    const baseScript = fill(pick(rng, bank.scripts[input.tone]), values);
    const caption = fill(pick(rng, bank.captions[input.tone]), values);
    const hashtags = buildHashtags(input, market, language, index);
    const script = adaptScript(format, baseScript, ctx, language);

    return {
      day: index + 1,
      role,
      roleLabel: language === "fr" ? FR_ROLE_LABELS[role] : EN_ROLE_LABELS[role],
      format,
      formatLabel:
        language === "fr" ? FR_FORMAT_LABELS[format] : EN_FORMAT_LABELS[format],
      formatNote:
        language === "fr" ? FR_FORMAT_NOTES[format] : EN_FORMAT_NOTES[format],
      hook,
      script,
      onScreenText,
      caption,
      hashtags,
      postingTime: times[index] as string,
      durationHint:
        format === "carousel"
          ? language === "fr"
            ? FR_CAROUSEL_DURATION
            : EN_CAROUSEL_DURATION
          : language === "fr"
            ? FR_DURATION
            : EN_DURATION,
    };
  });

  return {
    language,
    seed,
    market,
    title: input.title,
    days,
  };
}

function lessonAt(lessons: string[], index: number): string {
  return lessons[index % lessons.length] as string;
}

function adaptScript(
  format: VideoFormat,
  script: string,
  ctx: CopyContext,
  language: Language,
): string {
  if (format === "carousel") {
    return language === "fr"
      ? [
          "Slide 1 — Accroche : le texte à l'écran, en grand.",
          `Slide 2 — Pour qui : ${ctx.audience}.`,
          `Slide 3 — La promesse : ${ctx.promise}.`,
          `Slide 4 — Une leçon : ${ctx.lesson}.`,
          `Slide 5 — Une deuxième leçon : ${ctx.lessonAlt}.`,
          `Slide 6 — Invitation douce : ${ctx.title}, ${ctx.priceLabel}. Lien en bio.`,
          "",
          "Note de tournage : une idée par slide, peu de mots, fond simple.",
        ].join("\n")
      : [
          "Slide 1 — Hook: the on-screen line, large.",
          `Slide 2 — Who it is for: ${ctx.audience}.`,
          `Slide 3 — The promise: ${ctx.promise}.`,
          `Slide 4 — One lesson: ${ctx.lesson}.`,
          `Slide 5 — A second lesson: ${ctx.lessonAlt}.`,
          `Slide 6 — Soft invite: ${ctx.title}, ${ctx.priceLabel}. Link in bio.`,
          "",
          "Filming note: one idea per slide, few words, plain background.",
        ].join("\n");
  }

  if (format === "green-screen") {
    const lead =
      language === "fr"
        ? `Fond vert : place cette ligne derrière toi — « ${ctx.lesson} ».\n\n`
        : `Green screen: put this line behind you — "${ctx.lesson}".\n\n`;
    return lead + script;
  }

  return script;
}

export function nextSeed(seed: number): number {
  return seed + 1;
}
