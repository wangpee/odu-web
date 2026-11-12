# Odù website

The marketing site for Odù, the Learn Yorùbá app (odu.ax3media.net). Next.js 16, exported as plain static HTML: no server, no database, no forms.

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
```

The tests read the built `out/` folder, so build first. Several of them compare the site against the app's source in `../odu` (spellings, counts); on a machine without that folder they are skipped.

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
- `app/sections.tsx`: the sections below the hero. `app/tone-card.tsx`: the hero card.
- `app/audio-word.tsx`, `app/download.tsx`: the only client-side code (tap to hear; the iPhone message, share button and the phone-only download bar).
- `scripts/make-screens.mjs`: copies real app screens from `../odu` into `public/screens/` as WebP.
- `scripts/shoot.mjs`: screenshots for milestone reviews. `scripts/serve-out.mjs`: serves `out/` the way Vercel does.
- `vercel.json`: the security headers.

## Deploying

Peejay's call, always. `main` is what is live; work happens on a branch and goes to a Vercel preview first.
