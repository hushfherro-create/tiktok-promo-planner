export type Tone = "warm" | "bold" | "motivational" | "playful";
export type Language = "en" | "fr";
export type Currency =
  | "NGN"
  | "GHS"
  | "KES"
  | "ZAR"
  | "XOF"
  | "XAF"
  | "USD"
  | "GBP"
  | "EUR"
  | "CAD";

export type VideoFormat =
  | "talking-head"
  | "pov"
  | "green-screen"
  | "storytime"
  | "nobody-tells-you"
  | "duet-stitch"
  | "carousel";

export type Market = "nigeria" | "ghana" | "kenya" | "francophone" | "africa";

export type DayRole =
  | "pain"
  | "mirror"
  | "lesson"
  | "nobody"
  | "practice"
  | "objection"
  | "invite";

export interface PlanInput {
  title: string;
  blurb: string;
  audience: string;
  promise: string;
  lessons: string[];
  price: string;
  currency: Currency;
  buyLink: string;
  tone: Tone;
}

export interface CleanPlanInput {
  title: string;
  blurb: string;
  audience: string;
  promise: string;
  lessons: string[];
  price: number;
  currency: Currency;
  buyLink: string;
  tone: Tone;
}

export interface DayPlan {
  day: number;
  role: DayRole;
  roleLabel: string;
  format: VideoFormat;
  formatLabel: string;
  formatNote: string;
  hook: string;
  script: string;
  onScreenText: string;
  caption: string;
  hashtags: string[];
  postingTime: string;
  durationHint: string;
}

export interface WeekPlan {
  language: Language;
  seed: number;
  market: Market;
  title: string;
  days: DayPlan[];
}

export interface CopyContext {
  title: string;
  blurb: string;
  audience: string;
  promise: string;
  lesson: string;
  lessonAlt: string;
  lessonThird: string;
  priceLabel: string;
  link: string;
}

export const TONES: Tone[] = ["warm", "bold", "motivational", "playful"];

export const CURRENCIES: Currency[] = [
  "NGN",
  "GHS",
  "KES",
  "ZAR",
  "XOF",
  "XAF",
  "USD",
  "GBP",
  "EUR",
  "CAD",
];

export const VIDEO_FORMATS: VideoFormat[] = [
  "talking-head",
  "pov",
  "green-screen",
  "storytime",
  "nobody-tells-you",
  "duet-stitch",
  "carousel",
];

export const DAY_ROLES: DayRole[] = [
  "pain",
  "mirror",
  "lesson",
  "nobody",
  "practice",
  "objection",
  "invite",
];
