import type { CleanPlanInput, Currency, Language, Market } from "./types";
import { slugHashtag } from "./text";

const STOPWORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "your",
  "you",
  "that",
  "this",
  "into",
  "about",
  "ebook",
  "book",
  "guide",
  "how",
  "why",
]);

export function detectMarket(input: Pick<CleanPlanInput, "audience" | "blurb" | "currency" | "promise">): Market {
  const text = `${input.audience} ${input.blurb} ${input.promise}`.toLowerCase();
  const currency: Currency = input.currency;

  if (
    currency === "XOF" ||
    currency === "XAF" ||
    /\b(francophone|c[oô]te d.?ivoire|ivoire|s[eé]n[eé]gal|cameroun|cameroon|abidjan|dakar|lom[eé]|cotonou|bamako|ouaga|kinshasa|brazzaville|douala|yaound)/i.test(
      text,
    )
  ) {
    return "francophone";
  }
  if (
    currency === "NGN" ||
    /\b(nigeria|nigerian|naija|lagos|abuja|ibadan|kano|port harcourt|enugu)\b/i.test(text)
  ) {
    return "nigeria";
  }
  if (currency === "GHS" || /\b(ghana|ghanaian|accra|kumasi|tema)\b/i.test(text)) {
    return "ghana";
  }
  if (currency === "KES" || /\b(kenya|kenyan|nairobi|mombasa|kisumu)\b/i.test(text)) {
    return "kenya";
  }
  return "africa";
}

export function buildHashtags(
  input: CleanPlanInput,
  market: Market,
  language: Language,
  dayIndex: number,
): string[] {
  const tags = new Set<string>();
  const add = (tag: string) => {
    const clean = tag.startsWith("#") ? tag : `#${tag}`;
    if (clean.length > 2) tags.add(clean.toLowerCase());
  };

  if (language === "fr") {
    add("livretiktok");
    add("ebook");
    add("conseillecture");
  } else {
    add("booktok");
    add("ebook");
    add("digitalproducts");
  }

  const titleTag = slugHashtag(input.title);
  if (titleTag.length >= 4) add(titleTag);

  const keyword = input.title
    .split(/\s+/)
    .map((word) => slugHashtag(word))
    .find((word) => word.length >= 5 && !STOPWORDS.has(word));
  if (keyword) add(`${keyword}tips`);

  for (const tag of marketTags(market, language, dayIndex)) add(tag);

  if (language === "fr") {
    add("afriquetiktok");
  } else {
    add("africanauthors");
  }

  return [...tags].slice(0, 8);
}

function marketTags(market: Market, language: Language, dayIndex: number): string[] {
  const nigeria =
    language === "fr"
      ? ["naija", "nigeriatiktok", "auteursafricains", "lagos"]
      : ["naijabooktok", "naijatiktok", "nigerianauthors", "lagostiktok"];
  const ghana =
    language === "fr"
      ? ["ghana", "accratiktok", "afriquedelouest"]
      : ["ghanabooks", "ghanatiktok", "accratiktok"];
  const kenya =
    language === "fr"
      ? ["kenya", "nairobietiktok", "afriquedelest"]
      : ["kenyanbooks", "kenyatiktok", "nairobietiktok"];
  const francophone =
    language === "fr"
      ? ["afrique", "abidjan", "dakar", "camerountiktok", "livreafrique"]
      : ["francophoneafrica", "abidjan", "dakar", "africanbooks"];
  const africa =
    language === "fr"
      ? ["afrique", "auteursafricains", "ebookafrique"]
      : ["africanbooks", "africantiktok", "selar"];

  const pool =
    market === "nigeria"
      ? nigeria
      : market === "ghana"
        ? ghana
        : market === "kenya"
          ? kenya
          : market === "francophone"
            ? francophone
            : africa;

  const start = dayIndex % pool.length;
  return [pool[start] as string, pool[(start + 1) % pool.length] as string, pool[(start + 2) % pool.length] as string];
}
