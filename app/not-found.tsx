import type { Metadata } from 'next';
import { PLAY_URL } from './site';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { APP_NAME, SORRY } from './yoruba';

export const metadata: Metadata = {
  title: `Page not found | ${APP_NAME}`,
  robots: { index: false },
};

// Pẹ̀lẹ́ is in the app's greetings unit: "sorry", said with sympathy.
export default function NotFound() {
  return (
    <>
      <SiteHeader onHome={false} />
      <main className="hero-ground pt-20">
        <section className="shell grid min-h-[70vh] grid-cols-12 content-center gap-x-6 py-20">
          <div className="col-span-12 lg:col-span-8">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">Page not found</p>
            <h1 lang="yo" className="lost-word mt-4">
              {SORRY}.
            </h1>
            <p className="mt-6 max-w-[32rem] text-xl leading-normal text-alabaster">
              It means sorry. There is no page at this address; it may have moved, or the link may be
              mistyped.
            </p>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-lg">
              <a href="/" className="text-link">
                Back to the home page
              </a>
              <a href={PLAY_URL} className="text-link">
                {APP_NAME} on Google Play
              </a>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
