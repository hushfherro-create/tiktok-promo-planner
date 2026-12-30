# Contributing to TikTok Promo Planner

Thank you for helping African ebook sellers plan a week of TikTok posts. This is a small client-side tool. A useful change is one a seller can feel on a phone: a clearer hook, a script that is easier to film, a French line that sounds natural, or a checklist item that prevents a wasted post.

## Ways to help

- Fix a template that reads badly once a real title or lesson is filled in.
- Improve keyboard access, contrast, or the small-screen layout.
- Add a market, a currency, or a checklist tip.
- Report a bug with the phone or browser you used, what you entered, and what you expected.

Please do not add accounts, analytics, a server database, or a paid AI API. The point of this project is that a seller can plan a week without handing over their book details.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL Vite prints.

## Check your change

```bash
npm test
npm run build
```

`npm test` covers the 7-day generator, validation, market hashtags, French output, and exports. `npm run build` typechecks the app and writes a production build to `dist/`.

If you change the generator, add or update a test in `tests/`.

## Project layout

- `index.html` — page structure and form labels
- `src/main.ts` — screen behaviour, copying, exports, and localStorage
- `src/lib/generator.ts` — the 7-day plan
- `src/lib/templates-en.ts` and `src/lib/templates-fr.ts` — English and French templates
- `src/data/checklist.ts` — TikTok tips
- `src/data/sample.ts` — the sample ebook shown on first load
- `src/styles.css` — mobile-first layout

## Pull requests

1. Fork the repository and create a branch.
2. Keep the change focused.
3. Run `npm test` and `npm run build`.
4. Describe what a seller can do after the change, and include a screenshot if the layout changed.
