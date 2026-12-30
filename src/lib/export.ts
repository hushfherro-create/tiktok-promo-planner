import type { Language, WeekPlan } from "./types";

export function formatDayText(plan: WeekPlan, dayIndex: number): string {
  const day = plan.days[dayIndex];
  if (!day) throw new Error("That day is not in the plan.");
  const labels = labelsFor(plan.language);
  return [
    `${labels.day} ${day.day} — ${day.roleLabel}`,
    `${labels.format}: ${day.formatLabel}`,
    `${labels.time}: ${day.postingTime}`,
    `${labels.duration}: ${day.durationHint}`,
    "",
    `${labels.hook}:`,
    day.hook,
    "",
    `${labels.note}:`,
    day.formatNote,
    "",
    `${labels.script}:`,
    day.script,
    "",
    `${labels.onScreen}:`,
    day.onScreenText,
    "",
    `${labels.caption}:`,
    day.caption,
    "",
    `${labels.hashtags}:`,
    day.hashtags.join(" "),
  ].join("\n");
}

export function formatWeekText(plan: WeekPlan): string {
  const labels = labelsFor(plan.language);
  const header =
    plan.language === "fr"
      ? `Plan TikTok sur 7 jours — ${plan.title}`
      : `7-day TikTok plan — ${plan.title}`;
  return [header, labels.watNote, ...plan.days.map((_, index) => formatDayText(plan, index))].join(
    "\n\n----------\n\n",
  );
}

export function formatWeekCsv(plan: WeekPlan): string {
  const header = [
    "day",
    "role",
    "format",
    "hook",
    "script",
    "on_screen_text",
    "caption",
    "hashtags",
    "posting_time_wat",
    "duration",
  ];
  const rows = plan.days.map((day) =>
    [
      String(day.day),
      day.roleLabel,
      day.formatLabel,
      day.hook,
      day.script,
      day.onScreenText,
      day.caption,
      day.hashtags.join(" "),
      day.postingTime,
      day.durationHint,
    ].map(csvCell),
  );
  return [header.join(","), ...rows.map((row) => row.join(","))].join("\n");
}

function csvCell(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

function labelsFor(language: Language) {
  if (language === "fr") {
    return {
      day: "Jour",
      format: "Format",
      time: "Heure",
      duration: "Durée",
      hook: "Accroche",
      note: "Note de format",
      script: "Script",
      onScreen: "Texte à l'écran",
      caption: "Légende",
      hashtags: "Hashtags",
      watNote: "Les heures sont en WAT (heure d'Afrique de l'Ouest).",
    };
  }
  return {
    day: "Day",
    format: "Format",
    time: "Time",
    duration: "Length",
    hook: "Hook",
    note: "Format note",
    script: "Script",
    onScreen: "On-screen text",
    caption: "Caption",
    hashtags: "Hashtags",
    watNote: "Posting times are in WAT (West Africa Time).",
  };
}
