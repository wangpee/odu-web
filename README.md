# Odù website

The marketing site for Odù, the Learn Yorùbá app, at www.odulearnyoruba.app (the old address, odu.ax3media.net, redirects there with the path kept). Next.js 16, exported as plain static HTML: no server, no database, no forms.

Pages: `/` (the landing page in English), `/fr`, `/es` and `/pt` (the same page in French, Spanish and Portuguese, the languages the app teaches from), `/privacy`, `/delete-account`, a designed 404, plus `sitemap.xml` and `robots.txt`. The Play Console links to `/privacy` and `/delete-account`; those two URLs must never change, and they stay in English.

Every word of the landing page is in `app/copy/` (`en.tsx`, `fr.tsx`, `es.tsx`, `pt.tsx`, one shape in `types.ts`), using the app's own wording for its screens and units. A header menu switches language; the choice is remembered in the browser, so a visitor who picked French and comes back to `/` lands on `/fr`. There is one root layout, so the markup always says `<html lang="en"`. Each translated page wraps its body in an element with its own `lang`, and a small script in the head sets `<html lang>` from the path before the page paints. (Rewriting the built files after `next build` does not work on Vercel: Next 16 writes the deploy output during the build itself.) `tests/languages.test.mjs` checks the four pages have the same sections and no English left in the translations.

## Run it

Node is not on PATH on the studio machine, so call it by its full path (shown here as `node`).

```
npm install
node node_modules/next/dist/bin/next dev -p 3047     # http://localhost:3047
```

## Check it

Stop the dev server before building, and clear `.next` first.

```
node node_modules/typescript/bin/tsc --noEmit
node node_modules/next/dist/bin/next build           # writes out/
node --test tests/*.test.mjs
node scripts/serve-out.mjs                           # the built site on http://localhost:3048
```

The tests read the built `out/` folder, so build first. Several of them compare the site against the app's source in `../odu` (spellings, counts) and against the `main` branch (the legal text); on a machine without those they are skipped.

`serve-out.mjs` serves `out/` with the same headers Vercel sends (it reads `vercel.json`), so a page that works there works under the real Content-Security-Policy.

## Add the word recordings

Every Yorùbá word on the page can be tapped to hear it, but only once its recording exists. Until then the page ships with no play buttons, by design: nothing on it is a dead control.

1. Create a file called `.env.local` in this folder with one line:
   ```
   SPITCH_API_KEY=your-key
   ```
   It is git-ignored. Never commit it.
2. Record the words:
   ```
   node scripts/make-audio.mjs
   ```
   This writes one small MP3 per word to `public/audio/`, in the same voice the app uses (Remi). Words that already have a file are skipped; add `--force` to record them again. If the connection drops, run it again and it picks up where it stopped.
3. Listen to each file. If a word is mispronounced, delete that MP3 and leave it out: a word with no file shows no button.
4. Rebuild (`next build`). The play buttons appear for every word that has a file.

The list of words is `AUDIO_WORDS` in `app/yoruba.ts`. The page and the script both read it, and a test fails if `public/audio/` holds a file that is not on that list.

## Where things are

- `app/yoruba.ts`: every Yorùbá string on the site, each with the file in the app repo it was copied from.
- `app/facts.ts`: every number the page states about the app (units, letters, stories), checked against the app repo by `tests/facts.test.mjs`.
- `app/page.tsx`: the hero. `app/sections.tsx`: the sections below it. `app/tone-card.tsx`: the hero card.
- `app/privacy/`, `app/delete-account/`: the legal text, framed by `app/legal-shell.tsx`. `tests/legal.test.mjs` fails if a word differs from `main`.
- `app/not-found.tsx`: the 404 page. `app/meta.ts`: share-card metadata and the structured data. `app/sitemap.ts`, `app/robots.ts`.
- `app/audio-word.tsx`, `app/download.tsx`: the only client-side code (tap to hear; the iPhone message, share button and the phone-only download bar).
- `vercel.json`: the security headers, including the Content-Security-Policy.

## Scripts

- `scripts/make-audio.mjs`: records the words (above).
- `scripts/make-screens.mjs`: copies real app screens from `../odu` into `public/screens/` as WebP.
- `scripts/make-og.mjs`: draws `public/og.png` (the share image) and the icons, from the app's own icon and fonts.
- `scripts/shoot.mjs`: screenshots for milestone reviews; it also reports console errors and CSP refusals.
- `scripts/first-load.mjs`: adds up what a first visit downloads.
- `scripts/serve-out.mjs`: serves `out/` the way Vercel does.

## Security notes

- The Content-Security-Policy allows this site's own files and nothing else: no third-party scripts, fonts, images or connections. `script-src` includes `'unsafe-inline'` because Next's static export starts from inline scripts whose content changes with every build, so they cannot be pinned by hash in a committed `vercel.json`. `eval` is not allowed.
- There are no secrets in this repo or in the built site. The only key the project ever uses is `SPITCH_API_KEY`, read from `.env.local` by `make-audio.mjs` on your machine and never printed.

## Deploying

Peejay's call, always. `main` is what is live; work happens on a branch and goes to a Vercel preview first (`vercel deploy`, never `--prod` without his say). The steps and the checks to make afterwards are in `docs/PRODUCTION-CHECKLIST.md`.
