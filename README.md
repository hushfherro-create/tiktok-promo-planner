# TikTok Promo Planner

Free 7-day TikTok content plans for African ebook sellers.

**Live app:** [https://ebook-promo-planner.apps.grok.bot](https://ebook-promo-planner.apps.grok.bot)

You finished the ebook. Now you have to turn it into a week of videos: a hook that stops the scroll, a short script you can film on a phone, a caption that points to the buy link, and a posting time that fits a West African evening. TikTok Promo Planner does that from the details you already know about the book. There is no account, no API key, and nothing you type is stored on a server.

Built by Habeeb Adesola, a marketer from Akure, Nigeria, who writes ebooks as BIBI. Built with Grok. This is his third open-source project, after [Ebook Launch Kit](https://ebook-launch-kit.apps.grok.bot).

## Who it is for

Independent ebook sellers in Nigeria, Ghana, Kenya, and francophone Africa who sell on Selar, Payhip, and similar stores, and who promote on TikTok. Most of them write, price, and post from a phone. They need a week of posts that sound like a person, not a generic content calendar.

## What it does

Enter:

- the ebook title
- a short blurb
- the target reader, for example “Nigerian women 25-40 in relationships”
- the key promise or pain point
- 3 to 5 key lessons
- the price and currency
- the buy link
- a tone: warm big-brother, bold, motivational, or playful

The planner returns a **7-day TikTok content plan**. Each day includes:

- a video format: talking head, POV, green-screen with a quote, storytime, “things nobody tells you”, a duet or stitch idea, or carousel / photo mode
- a scroll-stopping hook for the first 2 seconds
- a short script or beat-by-beat outline, about 15–45 seconds
- on-screen text
- a caption with a soft call to action to the buy link
- hashtags, mixing broad and niche tags, including African and Naija tags where they fit
- a suggested posting time in WAT

Each field has a copy button. You can also copy the whole week, export `.txt` or `.csv`, shuffle for a fresh mix, and switch the plan between English and French. The French templates are written in French. Your title, blurb, audience, and lessons stay in the words you typed.

A sample ebook, **Payday Calm**, is loaded on first visit so the planner can be tried immediately. It is a generic example, not a real book.

The page also keeps a short TikTok checklist: bio link, pinned video, reply to comments with a video, and a few other habits that make the week easier to sell from.

If you want more ideas, **Copy prompt for Grok** builds a ready-made prompt you can paste into Grok. The planner itself does not call an AI service.

## Screenshots

![TikTok Promo Planner on a phone, with the sample ebook loaded](docs/screenshots/mobile-home.jpg)

![Day 1 of the sample plan, with hook, script, and copy buttons](docs/screenshots/mobile-day.jpg)

![The same week rewritten in French](docs/screenshots/mobile-french.jpg)

![TikTok checklist with progress saved on the device](docs/screenshots/mobile-checklist.jpg)

![The 7-day plan on a desktop screen](docs/screenshots/desktop-plan.jpg)

## How the plan is made

The week follows a fixed arc:

1. Name the pain
2. Show the reader
3. Teach one lesson
4. Say what nobody tells them
5. Give a second useful step
6. Answer the quiet objection
7. Invite without shouting

Templates and rules fill that arc from your inputs. The same details and the same shuffle seed always produce the same week. Shuffle changes the seed, so the formats, hooks, and posting times move. No paid model is involved.

Hashtags follow the reader and the currency. A Nigerian audience gets Naija tags. Ghana, Kenya, and francophone Africa get their own local tags. A general African audience gets broader African tags.

Posting times are suggestions in WAT, spread across morning, lunch, and evening.

## Tech stack

- HTML, CSS, and TypeScript
- [Vite](https://vite.dev/) for local development and the production build
- [Vitest](https://vitest.dev/) for generator tests
- `localStorage` for the form draft, language, shuffle seed, and checklist

No backend. No API keys. No user accounts. No tracking.

## Run locally

You need Node.js 20 or newer.

```bash
git clone <this-repository>
cd tiktok-promo-planner
npm install
npm run dev
```

Open the local URL Vite prints.

```bash
npm test
npm run build
npm run preview
```

`npm test` checks that a plan has 7 days, stays stable for the same seed, changes when shuffled, includes the buy link and local hashtags, writes French output, and exports text and CSV. `npm run build` typechecks the project and writes the static site to `dist/`.

## Privacy

The planner runs in the browser. Book details, the chosen language, and checklist ticks stay in `localStorage` on that device. Clearing the browser data clears them.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Please keep the app client-side: no accounts, no server storage, and no paid AI API.

## Licence

[MIT](LICENSE). Copyright Habeeb Adesola.
