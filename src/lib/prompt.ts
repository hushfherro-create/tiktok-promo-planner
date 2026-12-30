import type { CleanPlanInput, Language, WeekPlan } from "./types";
import { formatPrice } from "./money";

export function buildGrokPrompt(
  input: CleanPlanInput,
  plan: WeekPlan,
  language: Language,
): string {
  const price = formatPrice(input.price, input.currency, language);
  const lessons = input.lessons.map((lesson, index) => `${index + 1}. ${lesson}`).join("\n");
  const existingHooks = plan.days.map((day) => `Day ${day.day}: ${day.hook}`).join("\n");

  if (language === "fr") {
    return [
      "Tu aides un vendeur d'ebooks en Afrique à préparer des vidéos TikTok.",
      "Écris en français naturel, pas en traduction mot à mot.",
      "Le ton doit rester utile, concret, et adapté à un téléphone.",
      "",
      "Détails du livre :",
      `Titre : ${input.title}`,
      `Résumé : ${input.blurb}`,
      `Lecteur : ${input.audience}`,
      `Promesse : ${input.promise}`,
      "Leçons :",
      lessons,
      `Prix : ${price}`,
      `Lien d'achat : ${input.buyLink}`,
      `Ton : ${input.tone}`,
      "",
      "Donne 7 nouvelles idées de vidéos TikTok, une par jour.",
      "Pour chaque jour, indique : format, accroche des 2 premières secondes, script de 15 à 45 secondes, texte à l'écran, légende avec un appel doux vers le lien, hashtags (mélange large et niche, avec des tags africains si c'est pertinent), et une heure de publication en WAT.",
      "N'utilise pas ces accroches déjà prévues :",
      existingHooks,
      "",
      "Pas de fausses preuves, pas de pression agressive, pas de promesse de richesse.",
    ].join("\n");
  }

  return [
    "You are helping an African ebook seller plan TikTok videos.",
    "Write in clear, natural English. Keep it practical for someone filming on a phone.",
    "",
    "Book details:",
    `Title: ${input.title}`,
    `Blurb: ${input.blurb}`,
    `Target reader: ${input.audience}`,
    `Promise or pain point: ${input.promise}`,
    "Key lessons:",
    lessons,
    `Price: ${price}`,
    `Buy link: ${input.buyLink}`,
    `Tone: ${input.tone}`,
    "",
    "Give 7 new TikTok video ideas, one for each day.",
    "For each day include: video format, a scroll-stopping hook for the first 2 seconds, a 15-45 second script or beat outline, on-screen text, a caption with a soft call to action to the buy link, hashtags (a mix of broad and niche, including African or Naija tags where relevant), and a posting time in WAT.",
    "Do not reuse these hooks:",
    existingHooks,
    "",
    "No fake testimonials, no hard sell, and no get-rich promises.",
  ].join("\n");
}
