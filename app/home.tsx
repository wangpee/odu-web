import type { Copy } from './copy';
import { DownloadAction, HideOnIos, StickyDownload } from './download';
import { APP_JSON_LD } from './meta';
import { Closing, EverydayWords, Faq, FreeAndPro, Habit, Inside, Languages } from './sections';
import { PLAY_URL } from './site';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { ToneCard } from './tone-card';

// JSON escape for "<", so the data can never close its own script tag.
const LT = '\\u003c';

/**
 * The landing page, in whichever language `c` is written in. The wrapper
 * carries the page's language in the static HTML (the one root layout says
 * lang="en" on <html>; layout.tsx's head script corrects that too), and
 * display: contents keeps it out of the layout.
 */
export function HomePage({ c }: { c: Copy }) {
  return (
    <div lang={c.lang} className="contents">
      {/* Data for search engines, not a script that runs. "<" is escaped so the text cannot close the tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_JSON_LD).replaceAll('<', LT) }}
      />
      <SiteHeader c={c} />
      <main>
        <div id="top" className="hero-ground pt-20">
          {/*
            Four blocks: the claim, the explanation, the proof (the tone card)
            and the download. On a phone the explanation drops to the end so the
            claim, the card and the badge all sit on the first screen. From lg up
            the card takes the right-hand columns and the rest reads down the left.
          */}
          <section className="shell grid grid-cols-12 gap-x-6 gap-y-8 pb-16 pt-4 sm:pt-12 lg:grid-rows-[auto_auto_1fr] lg:gap-y-0 lg:pb-32 lg:pt-24">
            <div className="col-span-12 lg:col-span-6 lg:row-start-1">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{c.hero.eyebrow}</p>
              <h1 className="hero-title mt-4 lg:mt-5">{c.hero.title}</h1>
            </div>

            <p className="order-last col-span-12 max-w-[34rem] text-lg leading-[1.6] text-muted lg:order-none lg:col-span-6 lg:row-start-2 lg:mt-6">
              {c.hero.body}
            </p>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1 lg:mt-6">
              <ToneCard c={c} />
            </div>

            <div className="col-span-12 lg:col-span-6 lg:row-start-3 lg:mt-10">
              <DownloadAction words={c.client} />
              <p className="mt-5 text-base text-alabaster lg:mt-6">
                {c.hero.free}{' '}
                <a href={PLAY_URL} className="text-link">
                  {c.hero.listing}
                </a>
              </p>
              <HideOnIos>
                <p className="mt-2 text-sm text-muted">{c.hero.androidOnly}</p>
              </HideOnIos>
            </div>
          </section>
        </div>

        <EverydayWords c={c} />
        <Languages c={c} />
        <Inside c={c} />
        <Habit c={c} />
        <FreeAndPro c={c} />
        <Faq c={c} />
        <Closing c={c} />
      </main>
      <SiteFooter c={c} />
      {/* Room for the phone-only download bar, so it never sits on the footer links. */}
      <div className="h-20 bg-ink lg:hidden" aria-hidden="true" />
      <StickyDownload heroId="top" closingId="get" words={c.client} />
    </div>
  );
}
