import "./styles.css";
import { TIKTOK_TIPS } from "./data/checklist";
import { SAMPLE_EBOOK } from "./data/sample";
import { formatDayText, formatWeekCsv, formatWeekText } from "./lib/export";
import { generateWeekPlan, nextSeed } from "./lib/generator";
import { currencyLabel } from "./lib/money";
import { buildGrokPrompt } from "./lib/prompt";
import {
  loadChecklist,
  loadDraft,
  loadLanguage,
  loadSeed,
  saveChecklist,
  saveDraft,
  saveLanguage,
  saveSeed,
  toDraft,
  type SavedDraft,
} from "./lib/storage";
import { CURRENCIES, type Language, type PlanInput, type WeekPlan } from "./lib/types";
import { parseLessons, validatePlanInput } from "./lib/validate";

const form = required<HTMLFormElement>("#plan-form");
const errorBox = required<HTMLElement>("#form-error");
const sampleBanner = required<HTMLElement>("#sample-banner");
const results = required<HTMLElement>("#results");
const resultsNote = required<HTMLElement>("#results-note");
const resultsTitle = required<HTMLElement>("#results-title");
const resultsHelp = required<HTMLElement>("#results-help");
const dayList = required<HTMLElement>("#day-list");
const toast = required<HTMLElement>("#toast");
const currencySelect = required<HTMLSelectElement>("#currency");
const tipList = required<HTMLElement>("#tip-list");
const tipProgress = required<HTMLElement>("#tip-progress");
const tipBar = required<HTMLElement>("#tip-bar");

let language: Language = loadLanguage();
let seed = loadSeed();
let usedSample = false;
let currentPlan: WeekPlan | null = null;
let currentInput: PlanInput | null = null;
let toastTimer = 0;

fillCurrencies();
const loaded = loadDraft();
usedSample = loaded.usedSample;
writeForm(loaded.draft);
sampleBanner.hidden = !usedSample;
setLanguageButtons();
renderTips();
generateFromForm(false);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generateFromForm(true);
});

form.addEventListener("input", () => {
  usedSample = false;
  sampleBanner.hidden = true;
  persistDraft();
});

required<HTMLButtonElement>("#load-sample").addEventListener("click", () => {
  usedSample = true;
  writeForm(toDraft(SAMPLE_EBOOK));
  sampleBanner.hidden = false;
  persistDraft();
  generateFromForm(true);
});

required<HTMLButtonElement>("#clear-form").addEventListener("click", () => {
  usedSample = false;
  writeForm({
    title: "",
    blurb: "",
    audience: "",
    promise: "",
    lessons: [],
    lessonsText: "",
    price: "",
    currency: "NGN",
    buyLink: "",
    tone: "warm",
  });
  sampleBanner.hidden = true;
  results.hidden = true;
  currentPlan = null;
  persistDraft();
});

required<HTMLButtonElement>("#shuffle").addEventListener("click", () => {
  seed = nextSeed(seed);
  saveSeed(seed);
  generateFromForm(true);
  if (currentPlan) {
    showToast(language === "fr" ? "Nouvelle semaine prête" : "New week ready");
  }
});

required<HTMLButtonElement>("#copy-week").addEventListener("click", async () => {
  if (!currentPlan) return;
  await copyText(formatWeekText(currentPlan), language === "fr" ? "Semaine copiée" : "Week copied");
});

required<HTMLButtonElement>("#export-txt").addEventListener("click", () => {
  if (!currentPlan) return;
  downloadFile(`${slug(currentPlan.title)}-tiktok-week.txt`, formatWeekText(currentPlan), "text/plain");
});

required<HTMLButtonElement>("#export-csv").addEventListener("click", () => {
  if (!currentPlan) return;
  downloadFile(`${slug(currentPlan.title)}-tiktok-week.csv`, formatWeekCsv(currentPlan), "text/csv");
});

required<HTMLButtonElement>("#copy-prompt").addEventListener("click", async () => {
  if (!currentPlan || !currentInput) return;
  const checked = validatePlanInput(currentInput);
  if (!checked.ok || !checked.value) return;
  await copyText(
    buildGrokPrompt(checked.value, currentPlan, language),
    language === "fr" ? "Prompt copié" : "Prompt copied",
  );
});

for (const button of document.querySelectorAll<HTMLButtonElement>("[data-lang]")) {
  button.addEventListener("click", () => {
    language = button.dataset.lang === "fr" ? "fr" : "en";
    saveLanguage(language);
    setLanguageButtons();
    renderTips();
    if (currentInput) generateFromForm(false);
  });
}

required<HTMLButtonElement>("#reset-tips").addEventListener("click", () => {
  saveChecklist({});
  renderTips();
});

for (const link of document.querySelectorAll<HTMLAnchorElement>(".tool-nav a")) {
  link.addEventListener("click", () => {
    for (const other of document.querySelectorAll<HTMLAnchorElement>(".tool-nav a")) {
      other.removeAttribute("aria-current");
    }
    link.setAttribute("aria-current", "page");
  });
}

function generateFromForm(scroll: boolean): void {
  const input = readForm();
  currentInput = input;
  persistDraft();
  const checked = validatePlanInput(input);
  if (!checked.ok) {
    errorBox.hidden = false;
    errorBox.textContent = Object.values(checked.errors)[0] ?? "Check the form.";
    results.hidden = true;
    currentPlan = null;
    focusFirstError(checked.errors);
    return;
  }
  clearInvalid();

  errorBox.hidden = true;
  currentPlan = generateWeekPlan(input, { seed, language });
  renderPlan(currentPlan);
  results.hidden = false;
  if (scroll) results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderPlan(plan: WeekPlan): void {
  const french = plan.language === "fr";
  resultsTitle.textContent = french ? "Le plan de la semaine" : "This week's plan";
  resultsNote.textContent = french
    ? `Plan pour « ${plan.title} ». Les heures sont en WAT. Tes mots restent tels que tu les as écrits.`
    : `Plan for “${plan.title}”. Posting times are in WAT. Switch language to rewrite the templates in French.`;
  required<HTMLButtonElement>("#shuffle").textContent = french ? "Mélanger la semaine" : "Shuffle the week";
  required<HTMLButtonElement>("#copy-week").textContent = french ? "Copier toute la semaine" : "Copy whole week";
  required<HTMLButtonElement>("#export-txt").textContent = french ? "Exporter .txt" : "Export .txt";
  required<HTMLButtonElement>("#export-csv").textContent = french ? "Exporter .csv" : "Export .csv";
  required<HTMLButtonElement>("#copy-prompt").textContent = french
    ? "Copier le prompt pour Grok"
    : "Copy prompt for Grok";
  resultsHelp.textContent = french
    ? "Mélanger garde les détails du livre et propose d'autres accroches, formats et heures. Le prompt Grok est facultatif : copie-le et colle-le dans Grok si tu veux plus d'idées. Ce planner n'a besoin d'aucune clé API."
    : "Shuffle keeps your book details and writes a fresh mix of hooks, formats, and posting times. The Grok prompt is optional: copy it and paste it into Grok if you want more ideas. This planner itself needs no API key.";

  dayList.replaceChildren();
  for (const [index, day] of plan.days.entries()) {
    const card = document.createElement("article");
    card.className = "day-card";

    const header = document.createElement("header");
    const headingWrap = document.createElement("div");
    const kicker = document.createElement("p");
    kicker.className = "day-kicker";
    kicker.textContent =
      plan.language === "fr"
        ? `Jour ${day.day} · ${day.roleLabel}`
        : `Day ${day.day} · ${day.roleLabel}`;
    const title = document.createElement("h3");
    title.textContent = day.formatLabel;
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = `${day.postingTime} · ${day.durationHint}`;
    headingWrap.append(kicker, title, meta);

    const copyDay = document.createElement("button");
    copyDay.type = "button";
    copyDay.className = "copy-button";
    copyDay.textContent = plan.language === "fr" ? "Copier" : "Copy day";
    copyDay.addEventListener("click", () => {
      void copyText(
        formatDayText(plan, index),
        plan.language === "fr" ? "Jour copié" : "Day copied",
      );
    });
    header.append(headingWrap, copyDay);
    card.append(header);

    card.append(
      field(plan, plan.language === "fr" ? "Accroche" : "Hook", day.hook),
      field(plan, plan.language === "fr" ? "Note de format" : "Format note", day.formatNote),
      field(plan, plan.language === "fr" ? "Script" : "Script", day.script),
      field(plan, plan.language === "fr" ? "Texte à l'écran" : "On-screen text", day.onScreenText),
      field(plan, plan.language === "fr" ? "Légende" : "Caption", day.caption),
      field(
        plan,
        "Hashtags",
        day.hashtags.join(" "),
        true,
      ),
      field(plan, plan.language === "fr" ? "Heure de publication" : "Best posting time", day.postingTime),
    );
    dayList.append(card);
  }
}

function field(plan: WeekPlan, label: string, value: string, hashtags = false): HTMLElement {
  const wrap = document.createElement("div");
  wrap.className = "field";
  const head = document.createElement("div");
  head.className = "field-head";
  const title = document.createElement("h4");
  title.textContent = label;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-button";
  button.textContent = plan.language === "fr" ? "Copier" : "Copy";
  button.addEventListener("click", () => {
    void copyText(value, plan.language === "fr" ? "Copié" : "Copied");
  });
  head.append(title, button);
  const body = document.createElement(hashtags ? "p" : "pre");
  if (hashtags) body.className = "hashtags";
  body.textContent = value;
  wrap.append(head, body);
  return wrap;
}

function renderTips(): void {
  const state = loadChecklist();
  tipList.replaceChildren();
  for (const tip of TIKTOK_TIPS) {
    const row = document.createElement("div");
    row.className = "check-item";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = `tip-${tip.id}`;
    input.checked = Boolean(state[tip.id]);
    input.addEventListener("change", () => {
      const next = loadChecklist();
      next[tip.id] = input.checked;
      saveChecklist(next);
      updateTipProgress(next);
    });
    const label = document.createElement("label");
    label.htmlFor = input.id;
    label.textContent = language === "fr" ? tip.fr : tip.en;
    row.append(input, label);
    tipList.append(row);
  }
  updateTipProgress(state);
}

function updateTipProgress(state: Record<string, boolean>): void {
  const done = TIKTOK_TIPS.filter((tip) => state[tip.id]).length;
  tipProgress.textContent =
    language === "fr"
      ? `${done} sur ${TIKTOK_TIPS.length} faits`
      : `${done} of ${TIKTOK_TIPS.length} done`;
  tipBar.style.width = `${(done / TIKTOK_TIPS.length) * 100}%`;
}

function fillCurrencies(): void {
  currencySelect.replaceChildren();
  for (const currency of CURRENCIES) {
    const option = document.createElement("option");
    option.value = currency;
    option.textContent = currencyLabel(currency);
    currencySelect.append(option);
  }
}

function readForm(): PlanInput {
  const data = new FormData(form);
  const lessonsText = String(data.get("lessons") ?? "");
  return {
    title: String(data.get("title") ?? ""),
    blurb: String(data.get("blurb") ?? ""),
    audience: String(data.get("audience") ?? ""),
    promise: String(data.get("promise") ?? ""),
    lessons: parseLessons(lessonsText),
    price: String(data.get("price") ?? ""),
    currency: (String(data.get("currency") ?? "NGN") as PlanInput["currency"]),
    buyLink: String(data.get("buyLink") ?? ""),
    tone: (String(data.get("tone") ?? "warm") as PlanInput["tone"]),
  };
}

function writeForm(draft: SavedDraft): void {
  setValue("#title", draft.title);
  setValue("#blurb", draft.blurb);
  setValue("#audience", draft.audience);
  setValue("#promise", draft.promise);
  setValue("#lessons", draft.lessonsText);
  setValue("#price", draft.price);
  currencySelect.value = draft.currency;
  setValue("#buyLink", draft.buyLink);
  const tone = form.querySelector<HTMLInputElement>(`input[name="tone"][value="${draft.tone}"]`);
  if (tone) tone.checked = true;
}

function persistDraft(): void {
  const input = readForm();
  saveDraft(
    {
      ...input,
      lessonsText: required<HTMLTextAreaElement>("#lessons").value,
    },
    usedSample,
  );
}

function setLanguageButtons(): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-lang]")) {
    button.setAttribute("aria-pressed", button.dataset.lang === language ? "true" : "false");
  }
}

async function copyText(value: string, message: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  showToast(message);
}

function downloadFile(filename: string, contents: string, type: string): void {
  const blob = new Blob([contents], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function showToast(message: string): void {
  toast.hidden = false;
  toast.textContent = message;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 1800);
}

function slug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "ebook";
}

function focusFirstError(errors: Partial<Record<keyof PlanInput, string>>): void {
  clearInvalid();
  const order: Array<keyof PlanInput> = [
    "title",
    "blurb",
    "audience",
    "promise",
    "lessons",
    "price",
    "currency",
    "buyLink",
    "tone",
  ];
  const first = order.find((key) => errors[key]);
  if (!first) return;
  const field = form.querySelector<HTMLElement>(`[name="${first}"]`);
  if (!field) return;
  field.setAttribute("aria-invalid", "true");
  field.focus();
  field.scrollIntoView({ behavior: "smooth", block: "center" });
}

function clearInvalid(): void {
  for (const field of form.querySelectorAll("[aria-invalid]")) {
    field.removeAttribute("aria-invalid");
  }
}

function setValue(selector: string, value: string): void {
  required<HTMLInputElement | HTMLTextAreaElement>(selector).value = value;
}

function required<T extends Element>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Missing ${selector}`);
  return node;
}
