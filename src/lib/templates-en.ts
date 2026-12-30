import type { DayRole, Tone, VideoFormat } from "./types";

export interface RoleCopy {
  hooks: Record<Tone, string[]>;
  onScreen: Record<Tone, string[]>;
  scripts: Record<Tone, string[]>;
  captions: Record<Tone, string[]>;
}

export const EN_FORMAT_LABELS: Record<VideoFormat, string> = {
  "talking-head": "Talking head",
  pov: "POV",
  "green-screen": "Green-screen with a quote",
  storytime: "Storytime",
  "nobody-tells-you": "Things nobody tells you",
  "duet-stitch": "Duet / stitch idea",
  carousel: "Carousel / photo mode",
};

export const EN_FORMAT_NOTES: Record<VideoFormat, string> = {
  "talking-head":
    "Film chest-up, phone at eye level, facing a window. Say the hook before you smile or introduce yourself.",
  pov: "Open on the on-screen line as if the viewer is already inside the moment. Then turn to camera and speak.",
  "green-screen":
    "Put one short quote or the book cover behind you. Point to a single line while you talk. Do not cover the words with your face.",
  storytime:
    "Tell one small moment. No lecture in the first 10 seconds. Sit or stand still so the story stays easy to follow.",
  "nobody-tells-you":
    "Put the phrase on screen first. Give three short points, one breath each. Count them on your fingers if that feels natural.",
  "duet-stitch":
    "Stitch a common clip or a question from your comments. React in one sentence, then teach. Keep the other video short.",
  carousel:
    "Use photo mode. One idea per slide. Slide 1 is the hook. The last slide is the soft invite and the price.",
};

export const EN_ROLE_LABELS: Record<DayRole, string> = {
  pain: "Name the pain",
  mirror: "Show the reader",
  lesson: "Teach one lesson",
  nobody: "Say what nobody tells them",
  practice: "Give a second useful step",
  objection: "Answer the quiet objection",
  invite: "Invite without shouting",
};

export const EN_TIMES = [
  "7:15 am WAT",
  "12:20 pm WAT",
  "1:05 pm WAT",
  "6:40 pm WAT",
  "7:30 pm WAT",
  "8:15 pm WAT",
  "9:00 pm WAT",
];

export const EN_DURATION = "About 25–40 seconds";
export const EN_CAROUSEL_DURATION = "6 slides, about 20–30 seconds to swipe";

export const EN_ROLES: Record<DayRole, RoleCopy> = {
  pain: {
    hooks: {
      warm: [
        "If this is you, {audience}, stay for twenty seconds.",
        "{promise}. I wrote {title} for that exact feeling.",
        "You are not lazy. The month is just badly arranged.",
      ],
      bold: [
        "Stop scrolling if {promise} is still unfinished business.",
        "This is for {audience}. The rest of you can keep scrolling.",
        "Your current plan is not working. Say it plainly.",
      ],
      motivational: [
        "You can change this week. Start with the sentence you keep avoiding.",
        "{audience}: {promise} is closer than it feels today.",
        "One honest video. Then one small decision.",
      ],
      playful: [
        "Be honest. Did the month humble you again?",
        "If {audience} had a group chat, this would be the pinned message.",
        "I made a tiny book for a very loud problem.",
      ],
    },
    onScreen: {
      warm: ["This is for you", "Stay for 20 seconds", "You are not behind"],
      bold: ["Say it plainly", "Stop scrolling", "This is the real problem"],
      motivational: ["This week can change", "Start here", "One honest step"],
      playful: ["The month did it again", "Pinned message energy", "A loud little problem"],
    },
    scripts: {
      warm: [
        "0–2s: Look at the camera and say the hook. Do not introduce yourself yet.\n3–12s: Name the reader: \"This is for {audience}.\"\n13–28s: Say the pain in plain words: {promise}. Add one line from the blurb: {blurb}\n29–40s: \"I put the steps in {title}. You do not have to figure this out alone.\"\nEnd: Point to the bio. \"If you want the book, the link is there.\"",
        "0–2s: On-screen text first, then your face.\n3–15s: \"A lot of people I talk to are tired of this: {promise}.\"\n16–30s: Describe one ordinary evening when the problem shows up. Keep it specific, not dramatic.\n31–42s: \"{title} is the short guide I wish someone had handed me.\" Soft close, no hard sell.",
      ],
      bold: [
        "0–2s: Hit the hook with no greeting.\n3–10s: \"If you are {audience}, listen.\"\n11–25s: Name the cost of waiting: time, money, or peace. Tie it to {promise}.\n26–38s: \"I wrote {title} because vague advice was not enough.\"\nEnd: \"Link in bio if you want the full steps.\"",
        "0–2s: \"Here is the sentence people avoid.\"\n3–18s: Read the promise out loud: {promise}.\n19–32s: Give one blunt reason the usual tips fail.\n33–42s: Hold up the cover or the store page for one second. Soft CTA only.",
      ],
      motivational: [
        "0–2s: Hook, then a breath.\n3–14s: \"{audience}, you are allowed to want this: {promise}.\"\n15–30s: Say that a short ebook will not change a life overnight, and that a clear next step still matters.\n31–42s: \"{title} is that next step. Link in bio if you want it.\"",
        "0–2s: Start mid-thought, as if the viewer walked in.\n3–16s: Repeat the pain without shame.\n17–32s: Offer hope that stays practical: one habit, one page, one evening.\n33–42s: Name the book and the bio link.",
      ],
      playful: [
        "0–2s: Light hook, then a small smile.\n3–14s: \"If you are {audience}, you already know the plot.\"\n15–28s: Joke once about the problem, then get useful: {promise}.\n29–40s: \"I wrote {title} so the joke can stop being the whole story.\"\nEnd: \"Link in bio, no pressure.\"",
        "0–2s: On-screen text, then a look to camera.\n3–18s: Describe the problem like a friend roasting the situation, not the person.\n19–32s: One sincere line from the blurb: {blurb}\n33–42s: Soft invite to the book.",
      ],
    },
    captions: {
      warm: [
        "If this felt familiar, you are not the only one.\n\n{promise}.\n\nI wrote {title} for {audience}. It is {priceLabel}.\nIf you want the steps, here is the book:\n{link}",
        "A quiet note for {audience}.\n\n{blurb}\n\n{title} is {priceLabel}. The link is here if you want it:\n{link}",
      ],
      bold: [
        "If the old advice has not moved this, try a clearer plan.\n\n{promise}.\n\n{title} — {priceLabel}.\n{link}",
        "For {audience} who are done circling the same problem.\n\n{title} is ready when you are.\n{link}",
      ],
      motivational: [
        "You do not need a perfect Monday. You need a next step.\n\n{promise}.\n\n{title} is {priceLabel}.\n{link}",
        "Save this if you want a calmer way through the same week.\n\nThe book is {title}.\n{link}",
      ],
      playful: [
        "If the month won again, this is the rematch plan.\n\n{title} is {priceLabel}, and the link is right here:\n{link}",
        "No drama. Just a short book for {audience}.\n\n{promise}.\n{link}",
      ],
    },
  },
  mirror: {
    hooks: {
      warm: [
        "POV: you are {audience}, and the day is already asking too much.",
        "This story is small. If you recognise it, the book was written with you in mind.",
        "I am not talking to everyone. I am talking to {audience}.",
      ],
      bold: [
        "If you keep saying \"that is just how life is\", watch this.",
        "POV: the advice was written for someone with a different week.",
        "{audience}, this is the part people pretend not to see.",
      ],
      motivational: [
        "POV: you decide this week will not look like last week.",
        "You already know the problem. Here is the reader I wrote for.",
        "{promise} starts when you stop calling it normal.",
      ],
      playful: [
        "POV: you open the banking app and immediately close it.",
        "Tell me you are {audience} without telling me.",
        "This is a very specific kind of tired. If you know, you know.",
      ],
    },
    onScreen: {
      warm: ["POV: this is your week", "Written with you in mind", "A small true story"],
      bold: ["Not everyone. You.", "Stop calling it normal", "The part people skip"],
      motivational: ["This week can differ", "You already know", "Start with the truth"],
      playful: ["Open app. Close app.", "If you know, you know", "Very specific tired"],
    },
    scripts: {
      warm: [
        "0–2s: Put the POV line on screen.\n3–16s: Tell a short scene from the reader's week. Use details that fit {audience}.\n17–30s: \"That is who I wrote {title} for.\" Read one line of the blurb.\n31–42s: \"If that is you, the book is in my bio.\"",
        "0–2s: \"Let me tell you who this is for.\"\n3–20s: Describe the reader without flattery: busy, careful, tired of generic tips.\n21–34s: Name the promise: {promise}.\n35–42s: Soft close.",
      ],
      bold: [
        "0–2s: POV text, then a direct look.\n3–15s: \"Generic advice keeps missing {audience}.\"\n16–30s: Give one example of advice that sounds nice and fails in real life.\n31–42s: \"{title} is written for the week you actually have.\" Link in bio.",
        "0–2s: Hook.\n3–18s: List two signs the viewer is the reader.\n19–32s: \"If both are true, stop collecting tips and use a short plan.\"\n33–42s: Name the book.",
      ],
      motivational: [
        "0–2s: POV hook.\n3–16s: Show the reader at the hard part of the day.\n17–30s: \"You can want more than survival. {promise}.\"\n31–42s: Invite them to the book without promising magic.",
        "0–2s: \"This is not a speech. It is a mirror.\"\n3–22s: Describe the reader in three short beats.\n23–36s: \"{title} meets you there.\"\n37–42s: Bio link.",
      ],
      playful: [
        "0–2s: Playful POV text.\n3–18s: Act out the tiny moment, then drop the joke.\n19–32s: \"That is the reader. {audience}.\"\n33–42s: \"The book is {title}. Link in bio if you want it.\"",
        "0–2s: \"Tell me you relate.\"\n3–20s: Two funny-but-true signs.\n21–34s: Turn sincere: {blurb}\n35–42s: Soft CTA.",
      ],
    },
    captions: {
      warm: [
        "POV: a normal week for {audience}.\n\n{blurb}\n\nIf you saw yourself here, {title} is {priceLabel}.\n{link}",
        "I wrote this for a specific reader, not for everyone.\n\n{audience}.\n\n{link}",
      ],
      bold: [
        "If generic tips keep missing you, the problem may be the advice.\n\n{title} is for {audience}.\n{link}",
        "Stop calling a hard pattern \"just life\".\n\n{promise}.\n{link}",
      ],
      motivational: [
        "You can recognise yourself and still choose a different week.\n\n{title} — {priceLabel}.\n{link}",
        "For the reader who is tired and still trying.\n\n{link}",
      ],
      playful: [
        "If you opened the app and closed it, this caption is for you.\n\n{title} is {priceLabel}.\n{link}",
        "A very specific reader. A short book. No long speech.\n\n{link}",
      ],
    },
  },
  lesson: {
    hooks: {
      warm: [
        "One lesson from {title}: {lesson}.",
        "If you only try one thing this week, try this.",
        "I wish someone had said this earlier, calmly.",
      ],
      bold: [
        "Do this before you buy another tip.",
        "The lesson is simple. Doing it is the work.",
        "{lesson}. That is the whole video.",
      ],
      motivational: [
        "This one habit is small enough to start today.",
        "You do not need a new personality. You need this lesson.",
        "Save this. Then do it once before Sunday.",
      ],
      playful: [
        "Free lesson. The book has the rest, but take this one.",
        "I am giving away the useful part first. Yes, on purpose.",
        "Tiny lesson. Slightly annoying. Weirdly effective.",
      ],
    },
    onScreen: {
      warm: ["One lesson", "Try this once", "Start small"],
      bold: ["Do this first", "Simple, not easy", "The whole video"],
      motivational: ["Start today", "One habit", "Before Sunday"],
      playful: ["Free lesson", "Take this one", "Tiny but useful"],
    },
    scripts: {
      warm: [
        "0–2s: Say the lesson as the hook.\n3–12s: \"This is one idea from {title}.\"\n13–30s: Explain this lesson in ordinary language: {lesson}. Give one example that fits {audience}.\n31–42s: \"The book walks through the rest. Link in bio if you want it.\"",
        "0–2s: \"Try this once.\"\n3–18s: Teach this: {lesson}.\n19–32s: Say what usually gets in the way, without scolding.\n33–42s: Soft invite.",
      ],
      bold: [
        "0–2s: No intro. State the lesson.\n3–16s: {lesson}.\n17–30s: Tell them exactly when to do it this week.\n31–42s: \"If you want the other lessons, {title} is {priceLabel}. Link in bio.\"",
        "0–2s: Hook.\n3–20s: Teach the step. Cut every extra sentence.\n21–34s: \"Do not wait to feel ready.\"\n35–42s: Bio link.",
      ],
      motivational: [
        "0–2s: Hook.\n3–14s: \"You can start this today.\"\n15–30s: Teach this and name the first 10 minutes: {lesson}.\n31–42s: Encourage one try, then mention the book.",
        "0–2s: \"Save this.\"\n3–22s: Lesson plus one reason it works for {audience}.\n23–36s: \"Small does not mean weak.\"\n37–42s: Soft CTA.",
      ],
      playful: [
        "0–2s: Light hook.\n3–16s: Teach this like a friend, not a seminar: {lesson}.\n17–30s: One joke, then the practical bit.\n31–42s: \"The rest is in {title}. Link in bio.\"",
        "0–2s: \"Free sample.\"\n3–24s: One lesson, one example, one warning about overcomplicating it.\n25–40s: Soft invite.",
      ],
    },
    captions: {
      warm: [
        "One lesson from the book:\n{lesson}.\n\n{title} has the rest. It is {priceLabel}.\n{link}",
        "Try this once this week.\n\n{lesson}.\n\nIf you want the full short guide:\n{link}",
      ],
      bold: [
        "Do this before you collect more tips.\n\n{lesson}.\n\n{title} — {priceLabel}.\n{link}",
        "Simple lesson. Real week.\n\n{link}",
      ],
      motivational: [
        "Small enough to start today:\n{lesson}.\n\nThe book is here if you want the rest:\n{link}",
        "Save the lesson. Then do it once.\n\n{title} is {priceLabel}.\n{link}",
      ],
      playful: [
        "Free lesson, no email wall.\n\n{lesson}.\n\nThe rest lives in {title}:\n{link}",
        "Tiny step. Take it.\n\n{link}",
      ],
    },
  },
  nobody: {
    hooks: {
      warm: [
        "Things nobody tells {audience}.",
        "Three quiet truths. Then I will stop talking.",
        "Nobody says this out loud, so I will.",
      ],
      bold: [
        "Things nobody tells you, because the soft version sells better.",
        "If you only hear the pretty advice, hear this too.",
        "Three things. No decoration.",
      ],
      motivational: [
        "Nobody tells you this, and it is the part that helps.",
        "The useful truth is usually less glamorous.",
        "Three things I wish I had heard sooner.",
      ],
      playful: [
        "Things nobody tells you, episode: real life.",
        "The brochure skipped these three lines.",
        "Unpopular, but your future self will nod.",
      ],
    },
    onScreen: {
      warm: ["Nobody tells you", "3 quiet truths", "Say it plainly"],
      bold: ["No decoration", "The soft version sells", "Hear this too"],
      motivational: ["The useful truth", "Less glamorous", "Wish I heard this"],
      playful: ["Brochure skipped this", "Real life edition", "Future you will nod"],
    },
    scripts: {
      warm: [
        "0–2s: On-screen: \"Things nobody tells you.\"\n3–12s: Point 1: {lesson}.\n13–22s: Point 2: {lessonAlt}.\n23–32s: Point 3: {lessonThird}.\n33–42s: \"I gathered the steps in {title}. Link in bio if you want them in one place.\"",
        "0–2s: Hook.\n3–28s: Share the three lessons as things people learn late.\n29–40s: Soft close, no scare tactics.",
      ],
      bold: [
        "0–2s: Hook, flat and clear.\n3–30s: Three points, no stories in between: {lesson}. {lessonAlt}. {lessonThird}.\n31–42s: \"{title} is the short version you can keep. Link in bio.\"",
        "0–2s: \"The pretty advice skipped this.\"\n3–32s: Three blunt lessons.\n33–42s: Price optional, link in bio.",
      ],
      motivational: [
        "0–2s: Hook.\n3–30s: Three lessons, each ending with \"you can practise this\".\n31–42s: Invite them to the book as a companion, not a rescue.",
        "0–2s: \"The useful truth.\"\n3–34s: Teach the three points slowly enough to screenshot.\n35–42s: Soft CTA.",
      ],
      playful: [
        "0–2s: Playful hook.\n3–30s: Count three lessons on your fingers. Keep each one short.\n31–42s: \"If you want the notes written down, the book is {title}.\"",
        "0–2s: \"Brochure versus real life.\"\n3–32s: Three truths, light tone, serious content.\n33–42s: Link in bio.",
      ],
    },
    captions: {
      warm: [
        "Things nobody tells {audience}:\n1. {lesson}\n2. {lessonAlt}\n3. {lessonThird}\n\n{title} is {priceLabel}.\n{link}",
        "Three quiet truths, written down.\n\nThe book is here if you want the full guide:\n{link}",
      ],
      bold: [
        "No decoration:\n{lesson}\n{lessonAlt}\n{lessonThird}\n\n{title} — {priceLabel}.\n{link}",
        "If you only save one post this week, save the useful one.\n\n{link}",
      ],
      motivational: [
        "The part that helps is usually simple.\n\n{lesson}\n{lessonAlt}\n\n{link}",
        "Three things worth practising.\n\n{title} is {priceLabel}.\n{link}",
      ],
      playful: [
        "The brochure skipped these.\n\n{lesson}\n{lessonAlt}\n{lessonThird}\n\n{link}",
        "Unpopular, practical, short.\n\n{title}: {link}",
      ],
    },
  },
  practice: {
    hooks: {
      warm: [
        "Here is the second step, after the first one feels possible.",
        "A practical lesson from {title}: {lessonAlt}.",
        "You do not need a perfect setup. You need a repeatable evening.",
      ],
      bold: [
        "The first tip is not enough. Do this next.",
        "{lessonAlt}. Put it on the calendar.",
        "Stop collecting. Practise this one.",
      ],
      motivational: [
        "Progress is usually a second small step.",
        "If the first lesson landed, here is what comes after.",
        "You can build a week around one repeatable action.",
      ],
      playful: [
        "Part two, because part one was too easy to nod at.",
        "The sequel nobody asked for, except your calendar.",
        "Another free lesson. I am being suspiciously generous.",
      ],
    },
    onScreen: {
      warm: ["The next step", "Make it repeatable", "Second lesson"],
      bold: ["Do this next", "Put it on the calendar", "Practise, don't collect"],
      motivational: ["Second small step", "What comes after", "Build the week"],
      playful: ["Part two", "Suspiciously generous", "Nodding is not practice"],
    },
    scripts: {
      warm: [
        "0–2s: Hook.\n3–12s: Remind them of the first lesson in one sentence: {lesson}.\n13–30s: Teach this with one example: {lessonAlt}.\n31–42s: \"{title} puts the steps in order. Link in bio.\"",
        "0–2s: \"Second step.\"\n3–28s: Walk through the practice slowly.\n29–40s: Soft invite.",
      ],
      bold: [
        "0–2s: Hook.\n3–18s: {lessonAlt}. Say when to do it.\n19–32s: Name the excuse people use to skip it.\n33–42s: Book link in bio. Price: {priceLabel}.",
        "0–2s: \"Next.\"\n3–30s: One practice, one deadline this week, no extra theory.\n31–42s: Soft CTA.",
      ],
      motivational: [
        "0–2s: Hook.\n3–16s: Celebrate that they stayed, without overdoing it.\n17–32s: Teach this: {lessonAlt}.\n33–42s: \"Keep the book nearby if you want the rest of the path.\"",
        "0–2s: \"What comes after.\"\n3–34s: Lesson plus a simple way to repeat it.\n35–42s: Bio link.",
      ],
      playful: [
        "0–2s: Light hook.\n3–18s: Tease part two, then teach {lessonAlt}.\n19–32s: One practical example.\n33–42s: \"Notes are in {title}. Link in bio.\"",
        "0–2s: Hook.\n3–30s: Lesson, joke, repeat the action.\n31–42s: Soft invite.",
      ],
    },
    captions: {
      warm: [
        "The next step after the first lesson:\n{lessonAlt}.\n\n{title} is {priceLabel}.\n{link}",
        "Make it repeatable.\n\n{blurb}\n\n{link}",
      ],
      bold: [
        "Do this next:\n{lessonAlt}.\n\n{title} — {priceLabel}.\n{link}",
        "Collecting tips is not the same as practising one.\n\n{link}",
      ],
      motivational: [
        "A second small step still counts.\n\n{lessonAlt}.\n\n{link}",
        "Build the week around one action.\n\n{title} is {priceLabel}.\n{link}",
      ],
      playful: [
        "Part two, as promised by nobody.\n\n{lessonAlt}.\n\n{link}",
        "Another free lesson. The full set is in the book.\n\n{link}",
      ],
    },
  },
  objection: {
    hooks: {
      warm: [
        "If you are thinking \"I already know this\", stay for the honest answer.",
        "The quiet objection is usually time, money, or \"this is not for me\".",
        "You can ask the hard question. I would.",
      ],
      bold: [
        "\"I will do it later\" is how the same month repeats.",
        "If the price is the question, here is the plain answer.",
        "Stitch this if someone told you a short ebook cannot help.",
      ],
      motivational: [
        "The doubt is normal. Leaving it unanswered is optional.",
        "You do not need more motivation. You need a fair answer.",
        "If you are waiting to feel ready, this video is the pause.",
      ],
      playful: [
        "Answering the comment you were too polite to type.",
        "Yes, I saw the \"is this just common sense?\" face.",
        "Price, time, and \"maybe later\". Let us do all three quickly.",
      ],
    },
    onScreen: {
      warm: ["The honest answer", "Time, money, or doubt", "Ask the hard question"],
      bold: ["Later is expensive", "Plain answer on price", "A short book can still help"],
      motivational: ["Doubt is normal", "A fair answer", "Ready is a feeling"],
      playful: ["The untyped comment", "Common sense face", "Three objections, one video"],
    },
    scripts: {
      warm: [
        "0–2s: Hook.\n3–14s: Name the objection: \"Maybe I already know this.\"\n15–28s: Answer kindly: knowing and doing are different. Point to this lesson: {lesson}.\n29–38s: \"{title} is {priceLabel}. It is a short guide, not a new lifestyle.\"\n39–42s: Link in bio.",
        "0–2s: \"If money is the worry.\"\n3–20s: Say the price clearly: {priceLabel}. Compare it to one impulse spend, without shaming.\n21–34s: Say who the book is not for, so trust stays intact.\n35–42s: Soft CTA.",
      ],
      bold: [
        "0–2s: Stitch or duet setup. If you have no clip, say the objection to camera.\n3–16s: Repeat the objection in one line.\n17–30s: Answer with {promise} and the price {priceLabel}.\n31–42s: \"If it is not for you, scroll on. If it is, link in bio.\"",
        "0–2s: Hook.\n3–22s: Handle \"later\" and \"too expensive\" in two beats.\n23–36s: \"A short book you use beats a long plan you postpone.\"\n37–42s: Bio link.",
      ],
      motivational: [
        "0–2s: Hook.\n3–16s: \"Doubt means you are taking this seriously.\"\n17–30s: Answer the readiness objection. Offer one lesson they can try free: {lesson}.\n31–42s: Invite them to the book if they want the full path.",
        "0–2s: \"A fair answer.\"\n3–28s: Time, price, and fit. Keep each answer to two sentences.\n29–42s: Soft close.",
      ],
      playful: [
        "0–2s: Hook.\n3–14s: Read an imaginary comment: \"Is this not just common sense?\"\n15–28s: \"Common sense is common. Doing it on a Tuesday is not.\" Then {lessonAlt}.\n29–40s: Price and link, light tone.",
        "0–2s: \"Three objections.\"\n3–32s: Time, money, fit. Short answers.\n33–42s: \"Still curious? {title} is in my bio.\"",
      ],
    },
    captions: {
      warm: [
        "If you are wondering whether this is for you, that is a fair question.\n\n{title} is {priceLabel}. It is for {audience}.\n{link}",
        "Knowing and doing are different.\n\n{lesson}.\n\n{link}",
      ],
      bold: [
        "Plain answer: the book is {priceLabel}.\n\nIf \"later\" is the plan, the month will repeat.\n{link}",
        "Not for everyone. For {audience}.\n\n{link}",
      ],
      motivational: [
        "Doubt is normal. You can still take one step.\n\n{title} — {priceLabel}.\n{link}",
        "Try one lesson first:\n{lesson}.\n\nThe full guide:\n{link}",
      ],
      playful: [
        "Answering the comment you did not type.\n\n{title} is {priceLabel}.\n{link}",
        "Common sense is common. Tuesday is the hard part.\n\n{link}",
      ],
    },
  },
  invite: {
    hooks: {
      warm: [
        "If this week of videos felt like your week, the book is ready.",
        "No countdown. Just a clear place to get {title}.",
        "I will leave the link here, and I will leave you in peace.",
      ],
      bold: [
        "If you watched and still want the steps, here they are.",
        "The free tips stop here. The ordered plan is in the book.",
        "{title} is {priceLabel}. That is the offer.",
      ],
      motivational: [
        "You already did the hard part: you paid attention.",
        "If you want a companion for the next seven days, this is it.",
        "Start with the book, or start with one lesson. Either way, start.",
      ],
      playful: [
        "Last video of the week. I will not sing.",
        "The link is here. My dignity is also intact.",
        "If you saved the lessons, the book is the tidy version.",
      ],
    },
    onScreen: {
      warm: ["The book is ready", "Link in bio", "No countdown"],
      bold: ["Here is the offer", "The ordered plan", "{priceLabel}"],
      motivational: ["You paid attention", "Next seven days", "Start somewhere"],
      playful: ["Last one this week", "Link, then peace", "The tidy version"],
    },
    scripts: {
      warm: [
        "0–2s: Hook.\n3–14s: Recap who the book is for: {audience}.\n15–28s: Recap the promise: {promise}. Mention the price once: {priceLabel}.\n29–40s: \"The link is in my bio and in the caption. If it is not for you, that is fine.\"\nEnd: Hold the cover for one second.",
        "0–2s: \"A soft close.\"\n3–22s: Thank them for watching the week. Repeat one lesson: {lesson}.\n23–36s: Invite them to get {title}.\n37–42s: Point to the bio.",
      ],
      bold: [
        "0–2s: Hook.\n3–16s: \"You have the free lessons. The book puts them in order.\"\n17–30s: Title, reader, price. No extra adjectives.\n31–42s: \"Link in bio. If you buy, start with lesson one the same day.\"",
        "0–2s: Show the price on screen.\n3–24s: Who it is for, who it is not for.\n25–38s: Buy link and bio.\n39–42s: Stop talking.",
      ],
      motivational: [
        "0–2s: Hook.\n3–16s: \"Attention is a start. Practice is the rest.\"\n17–30s: Invite them to use {title} for the next week.\n31–42s: Price, link, and one encouraging line that stays honest.",
        "0–2s: \"Start somewhere.\"\n3–20s: Offer two paths: try {lesson} today, or get the book.\n21–36s: Link in bio.\n37–42s: End on the promise.",
      ],
      playful: [
        "0–2s: Light hook.\n3–16s: Recap the week in three quick beats.\n17–30s: \"The tidy version is {title}, {priceLabel}.\"\n31–42s: Link in bio. Wave. Done.",
        "0–2s: \"No song.\"\n3–24s: One joke, then a clear invite.\n25–38s: Caption has the link.\n39–42s: Out.",
      ],
    },
    captions: {
      warm: [
        "If this week felt familiar, {title} is ready.\n\n{promise}.\n\n{priceLabel}. Link:\n{link}",
        "No countdown. Just the book, if you want it.\n\n{title} for {audience}.\n{link}",
      ],
      bold: [
        "{title} is {priceLabel}.\n\nThe free tips were the sample. The ordered plan is the book.\n{link}",
        "If you want the steps, here they are.\n\n{link}",
      ],
      motivational: [
        "You paid attention. That counts.\n\n{title} can walk with you for the next seven days.\n{priceLabel}.\n{link}",
        "Start with one lesson, or start with the book.\n\n{link}",
      ],
      playful: [
        "Last post of the week. Link, then peace.\n\n{title} — {priceLabel}.\n{link}",
        "The tidy version of the lessons is in the book.\n\n{link}",
      ],
    },
  },
};
