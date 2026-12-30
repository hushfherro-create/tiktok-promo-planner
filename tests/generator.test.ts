import { describe, expect, it } from "vitest";
import { SAMPLE_EBOOK } from "../src/data/sample";
import { formatWeekCsv, formatWeekText } from "../src/lib/export";
import { generateSamplePlan, generateWeekPlan } from "../src/lib/generator";
import { detectMarket } from "../src/lib/market";
import { formatPrice, parsePrice } from "../src/lib/money";
import { buildGrokPrompt } from "../src/lib/prompt";
import { VIDEO_FORMATS, type PlanInput } from "../src/lib/types";
import { normalizeStoreLink, validatePlanInput } from "../src/lib/validate";

const ghanaBook: PlanInput = {
  ...SAMPLE_EBOOK,
  title: "Market Day Notes",
  audience: "Ghanaian traders in Accra who sell on market days",
  currency: "GHS",
  price: "45",
  buyLink: "https://payhip.com/market-day-notes",
};

const kenyaBook: PlanInput = {
  ...SAMPLE_EBOOK,
  title: "Side Hustle Ledger",
  audience: "Kenyan freelancers in Nairobi with irregular income",
  currency: "KES",
  price: "500",
};

const frenchBook: PlanInput = {
  ...SAMPLE_EBOOK,
  title: "Cahier Calme",
  audience: "Jeunes femmes à Abidjan qui gèrent un petit commerce",
  currency: "XOF",
  price: "2500",
  buyLink: "https://selar.com/cahier-calme",
};

describe("generateWeekPlan", () => {
  it("builds a 7-day plan with every required field", () => {
    const plan = generateSamplePlan({ seed: 1, language: "en" });
    expect(plan.days).toHaveLength(7);

    for (const day of plan.days) {
      expect(day.hook.length).toBeGreaterThan(8);
      expect(day.script.length).toBeGreaterThan(80);
      expect(day.onScreenText.length).toBeGreaterThan(3);
      expect(day.caption).toContain(SAMPLE_EBOOK.buyLink);
      expect(day.hashtags.length).toBeGreaterThanOrEqual(5);
      expect(day.postingTime).toMatch(/WAT/);
      expect(day.formatLabel.length).toBeGreaterThan(2);
      expect(day.formatNote.length).toBeGreaterThan(20);
    }
  });

  it("is deterministic for the same inputs and seed", () => {
    const first = generateWeekPlan(SAMPLE_EBOOK, { seed: 4, language: "en" });
    const second = generateWeekPlan(SAMPLE_EBOOK, { seed: 4, language: "en" });
    expect(second).toEqual(first);
  });

  it("changes the week when the seed changes", () => {
    const first = generateWeekPlan(SAMPLE_EBOOK, { seed: 1, language: "en" });
    const second = generateWeekPlan(SAMPLE_EBOOK, { seed: 2, language: "en" });
    const firstHooks = first.days.map((day) => `${day.format}:${day.hook}:${day.postingTime}`);
    const secondHooks = second.days.map((day) => `${day.format}:${day.hook}:${day.postingTime}`);
    expect(secondHooks).not.toEqual(firstHooks);
  });

  it("uses each listed video format once in a week", () => {
    const plan = generateSamplePlan({ seed: 3, language: "en" });
    expect(plan.days.map((day) => day.format).sort()).toEqual([...VIDEO_FORMATS].sort());
  });

  it("changes wording when the tone changes", () => {
    const warm = generateWeekPlan({ ...SAMPLE_EBOOK, tone: "warm" }, { seed: 1 });
    const bold = generateWeekPlan({ ...SAMPLE_EBOOK, tone: "bold" }, { seed: 1 });
    expect(bold.days.map((day) => day.hook)).not.toEqual(warm.days.map((day) => day.hook));
  });

  it("puts the book lessons and price into the week", () => {
    const plan = generateSamplePlan({ seed: 1, language: "en" });
    const blob = formatWeekText(plan);
    expect(blob).toContain(SAMPLE_EBOOK.lessons[0]);
    expect(blob).toContain("₦3,500");
    expect(blob).toContain(SAMPLE_EBOOK.title);
  });

  it("writes a French plan that is not a word-for-word English copy", () => {
    const english = generateSamplePlan({ seed: 1, language: "en" });
    const french = generateSamplePlan({ seed: 1, language: "fr" });
    expect(french.days.map((day) => day.roleLabel)).not.toEqual(
      english.days.map((day) => day.roleLabel),
    );
    expect(french.days.some((day) => /lien|livre|semaine|accroche/i.test(`${day.caption} ${day.script}`))).toBe(
      true,
    );
    expect(french.days[0]?.caption).toContain(SAMPLE_EBOOK.buyLink);
    expect(french.days[0]?.postingTime).toMatch(/WAT/);
    expect(formatWeekText(french)).toContain("Plan TikTok sur 7 jours");
  });

  it("adds Nigerian hashtags for a Nigerian reader", () => {
    const plan = generateSamplePlan({ seed: 1, language: "en" });
    const tags = plan.days.flatMap((day) => day.hashtags).join(" ");
    expect(tags).toMatch(/naija|nigeria|lagos/);
    expect(plan.market).toBe("nigeria");
  });

  it("detects Ghana, Kenya, and francophone markets", () => {
    expect(generateWeekPlan(ghanaBook, { seed: 1 }).market).toBe("ghana");
    expect(generateWeekPlan(kenyaBook, { seed: 1 }).market).toBe("kenya");
    expect(generateWeekPlan(frenchBook, { seed: 1 }).market).toBe("francophone");

    const ghanaTags = generateWeekPlan(ghanaBook, { seed: 1 }).days.flatMap((day) => day.hashtags).join(" ");
    const kenyaTags = generateWeekPlan(kenyaBook, { seed: 1 }).days.flatMap((day) => day.hashtags).join(" ");
    const frenchTags = generateWeekPlan(frenchBook, { seed: 1, language: "fr" })
      .days.flatMap((day) => day.hashtags)
      .join(" ");
    expect(ghanaTags).toMatch(/ghana|accra/);
    expect(kenyaTags).toMatch(/kenya|nairobi/);
    expect(frenchTags).toMatch(/afrique|abidjan|dakar|livre/);
  });
});

describe("validatePlanInput", () => {
  it("accepts the sample ebook", () => {
    const result = validatePlanInput(SAMPLE_EBOOK);
    expect(result.ok).toBe(true);
    expect(result.value?.lessons).toHaveLength(4);
  });

  it("rejects a dangerous buy link and fewer than 3 lessons", () => {
    expect(normalizeStoreLink("javascript:alert(1)")).toBeNull();
    expect(normalizeStoreLink("selar.com/payday-calm")).toBe("https://selar.com/payday-calm");

    const badLink = validatePlanInput({ ...SAMPLE_EBOOK, buyLink: "javascript:alert(1)" });
    expect(badLink.ok).toBe(false);
    expect(badLink.errors.buyLink).toMatch(/https/);

    const fewLessons = validatePlanInput({
      ...SAMPLE_EBOOK,
      lessons: ["Only one lesson here"],
    });
    expect(fewLessons.ok).toBe(false);
    expect(fewLessons.errors.lessons).toMatch(/3 to 5/);
  });

  it("refuses to generate from incomplete details", () => {
    expect(() => generateWeekPlan({ ...SAMPLE_EBOOK, title: "" })).toThrow(/Fix the ebook details/);
  });
});

describe("export and prompt", () => {
  it("exports a readable text plan and a CSV with one row per day", () => {
    const plan = generateSamplePlan({ seed: 1, language: "en" });
    const text = formatWeekText(plan);
    const csv = formatWeekCsv(plan);
    expect(text).toContain("Day 1");
    expect(text).toContain("Day 7");
    expect(text).toContain(SAMPLE_EBOOK.buyLink);
    expect(csv.split("\n")[0]).toContain("posting_time_wat");
    expect(csv).toContain(SAMPLE_EBOOK.buyLink);
    expect(countCsvRows(csv)).toBe(8);
  });

  it("builds a Grok prompt with the book details and existing hooks", () => {
    const checked = validatePlanInput(SAMPLE_EBOOK);
    expect(checked.value).toBeTruthy();
    const plan = generateSamplePlan({ seed: 1, language: "en" });
    const prompt = buildGrokPrompt(checked.value!, plan, "en");
    expect(prompt).toContain(SAMPLE_EBOOK.title);
    expect(prompt).toContain(SAMPLE_EBOOK.buyLink);
    expect(prompt).toContain(plan.days[0]?.hook ?? "");
    expect(prompt).toMatch(/WAT/);

    const frenchPrompt = buildGrokPrompt(checked.value!, generateSamplePlan({ seed: 1, language: "fr" }), "fr");
    expect(frenchPrompt).toContain("français naturel");
    expect(frenchPrompt).toContain(SAMPLE_EBOOK.title);
  });
});

describe("money and market helpers", () => {
  it("parses prices and formats naira and CFA francs", () => {
    expect(parsePrice("3,500")).toBe(3500);
    expect(parsePrice("0")).toBeNull();
    expect(formatPrice(3500, "NGN", "en")).toBe("₦3,500");
    expect(formatPrice(2500, "XOF", "fr")).toMatch(/FCFA/);
  });

  it("falls back to a general African market", () => {
    expect(
      detectMarket({
        audience: "busy parents",
        blurb: "A short guide to calmer evenings",
        promise: "Make bedtime less of a fight",
        currency: "USD",
      }),
    ).toBe("africa");
  });
});

function countCsvRows(csv: string): number {
  let rows = 1;
  let quoted = false;
  for (let i = 0; i < csv.length; i += 1) {
    const char = csv[i];
    if (char === '"') quoted = !quoted;
    if (char === "\n" && !quoted) rows += 1;
  }
  return csv.endsWith("\n") ? rows - 1 : rows;
}
