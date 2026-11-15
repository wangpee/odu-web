# Odù website: going live

The rebuilt site is on the `redesign` branch and on a Vercel preview. Nothing here has touched production. Going live is your call, and it takes about ten minutes.

## Before you go live

1. Open the preview link from the milestone summary on your phone and on a laptop. Read the home page top to bottom.
2. Open `/privacy` and `/delete-account` on the preview. The words are the same as the live pages; only the look and the dashes changed.
3. Decide about the word recordings (see "The word recordings" below). The site is complete without them. The play buttons simply do not appear until the recordings exist.

## Going live: pick one

**A. Merge (recommended).** This keeps `main` as the record of what is live.

```
git checkout main
git merge redesign
vercel deploy --prod
```

**B. Promote the preview.** In the Vercel dashboard, open the `odu-web` project, find the preview deployment, and choose Promote to Production. If you do this, still merge `redesign` into `main` afterwards so the next deploy does not put the old site back.

The domain is `www.odulearnyoruba.app` (bought in Vercel on 15 Nov 2026; Vercel runs its DNS). `odulearnyoruba.app` and `odu.ax3media.net` both redirect to it with a 308, keeping the path, so the old links in the Play Console and in the app still work.

## Check these straight after

- [ ] `https://www.odulearnyoruba.app/privacy` opens, and `https://odu.ax3media.net/privacy` redirects to it. The old one is the privacy URL in the Play Console; it must never break.
- [ ] `https://www.odulearnyoruba.app/delete-account` opens, and the old address redirects to it. The Play Console data-deletion link points here.
- [ ] The Google Play badge on the home page opens the Odù listing.
- [ ] Send the home page link to yourself on WhatsApp. The preview card should show the dark image with "In Yorùbá, the tone is the word." and the three tone words. WhatsApp caches cards, so a link it has seen before may show the old one for a while.
- [ ] A made-up address such as `/abc` shows the "Pẹ̀lẹ́." page, not a blank Vercel error.
- [ ] `https://www.odulearnyoruba.app/sitemap.xml` and `/robots.txt` open.
- [ ] `/fr`, `/es` and `/pt` open in their language, and the header menu moves between all four.
- [ ] On an iPhone, the home page says Odù is on Android only and offers a Share button instead of the Play badge.
- [ ] In Google Search Console, add `odulearnyoruba.app` as a Domain property and submit `https://www.odulearnyoruba.app/sitemap.xml` (use the full URL).

## The word recordings

Nine words on the home page can be tapped to hear them once their recordings exist. To add them:

1. In the `odu-web` folder, create a file called `.env.local` with one line: `SPITCH_API_KEY=your-key`. This file is never committed.
2. Run `node scripts/make-audio.mjs`. It records each word in the Remi voice and saves it to `public/audio/`. If the connection drops, run it again; it skips what it already has.
3. Listen to every file. If a word sounds wrong, delete that file. A word with no file shows no button.
4. Run the build and tests (see the README), commit the MP3 files, and deploy again.
5. On the live site, tap each word. Then turn on aeroplane mode and tap one you have not played: it should say "Couldn't play. Check your connection."

## Things to decide later

- **Contact address.** The site and both policy pages show `peejay4mi@gmail.com`. If you set up a support address, change `CONTACT_EMAIL` in `app/site.ts` and the address in the two policy pages.
- **The app and the voice.** The site says the voice comes with Odù Pro, as you decided. In the app today, lesson audio in the free Ìkíni unit and the daily practice is not blocked for free learners (see the milestone 3 summary for the lines of code). Either the app or the site wording should change so they agree.
- **"Native voice" in the app.** The app's paywall and intro call the voice "native". The site calls it an AI text-to-speech voice, as you asked. The app wording is worth bringing into line.
- **iPhone.** When there is an iPhone version, the Android-only lines live in `app/page.tsx`, `app/sections.tsx` and `app/download.tsx`.

## If something looks wrong after going live

In the Vercel dashboard, open the `odu-web` project, go to Deployments, pick the previous production deployment, and choose Promote to Production (or Instant Rollback). That puts the old site back in under a minute.
