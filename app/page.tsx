import { DownloadAction, HideOnIos, StickyDownload } from './download';
import { APP_JSON_LD } from './meta';
import { Closing, EverydayWords, Faq, FreeAndPro, Habit, Inside } from './sections';
import { PLAY_URL } from './site';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { ToneCard } from './tone-card';
import { APP_NAME, LANGUAGE } from './yoruba';

// JSON escape for "<", so the data can never close its own script tag.
const LT = '\\u003c';

export default function Home() {
  return (
    <>
      {/* Data for search engines, not a script that runs. "<" is escaped so the text cannot close the tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_JSON_LD).replaceAll('<', LT) }}
      />
      <SiteHeader />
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
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                A {LANGUAGE} course for Android
              </p>
              <h1 className="hero-title mt-4 lg:mt-5">In {LANGUAGE}, the tone is the word.</h1>
            </div>

            <p className="order-last col-span-12 max-w-[34rem] text-lg leading-[1.6] text-muted lg:order-none lg:col-span-6 lg:row-start-2 lg:mt-6">
              Say a word on the wrong pitch and you have said a different word. {APP_NAME} teaches
              the tones along with the vocabulary, so what you say means what you intend. With{' '}
              {APP_NAME} Pro, an AI voice made for {LANGUAGE} says each word aloud.
            </p>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1 lg:mt-6">
              <ToneCard />
            </div>

            <div className="col-span-12 lg:col-span-6 lg:row-start-3 lg:mt-10">
              <DownloadAction />
              <p className="mt-5 text-base text-alabaster lg:mt-6">
                Free to start. <span className="text-gold">{APP_NAME} Pro</span> opens the full course.{' '}
                <a href={PLAY_URL} className="text-link">
                  See the Play Store listing
                </a>
              </p>
              <HideOnIos>
                <p className="mt-2 text-sm text-muted">Android only for now. {APP_NAME} is not on iPhone yet.</p>
              </HideOnIos>
            </div>
          </section>
        </div>

        <EverydayWords />
        <Inside />
        <Habit />
        <FreeAndPro />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
      {/* Room for the phone-only download bar, so it never sits on the footer links. */}
      <div className="h-20 bg-ink lg:hidden" aria-hidden="true" />
      <StickyDownload heroId="top" closingId="get" />
    </>
  );
}
