import { hasRecording } from './audio-files';
import { AudioWord } from './audio-word';
import { LANGS, homePath, type Copy } from './copy';
import { DownloadAction, HideOnIos } from './download';
import { Phone } from './phone';
import { PLAY_URL } from './site';
import {
  ALPHABET,
  APP_NAME,
  EVERYDAY_WORDS,
  GAMES,
  LESSONS,
  STORIES,
  TONE_MARKS,
  WELCOME,
} from './yoruba';

// The sections below the hero. Every word a visitor reads comes from the page's
// Copy (app/copy); the Yorùbá comes from yoruba.ts and is the same in all four.

function Eyebrow({ children, onPaper = false }: { children: React.ReactNode; onPaper?: boolean }) {
  return (
    <p className={`text-xs font-medium uppercase tracking-[0.14em] ${onPaper ? 'text-paper-muted' : 'text-muted'}`}>
      {children}
    </p>
  );
}

/* ---------------------------------------------------------------- Words */

export function EverydayWords({ c }: { c: Copy }) {
  const anyRecording = EVERYDAY_WORDS.some((word) => hasRecording(word.slug));
  return (
    <section id="words" className="paper-ground" aria-labelledby="words-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow onPaper>{c.words.eyebrow}</Eyebrow>
          <h2 id="words-title" className="section-title mt-4">
            {c.words.title}
          </h2>
          <p className="mt-5 text-lg leading-[1.6] text-paper-muted">{c.words.body}</p>
          {anyRecording ? <p className="mt-4 text-base font-medium text-gold-ink">{c.words.tap}</p> : null}
        </div>

        <ul className="col-span-12 grid gap-x-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {EVERYDAY_WORDS.map((word, i) => (
            <li key={word.slug} className="border-t border-paper-line">
              <AudioWord
                slug={word.slug}
                label={word.yo}
                hasAudio={hasRecording(word.slug)}
                words={c.client}
                className="py-5"
              >
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-ink">{c.words.units[i]}</p>
                <p lang="yo" className="entry-word mt-2">
                  {word.yo}
                </p>
                <p className="mt-1 text-base text-paper-muted">{c.words.meanings[i]}</p>
              </AudioWord>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Languages */

/**
 * The four languages the app teaches from. Each line is written in its own
 * language and links to this page in that language.
 */
export function Languages({ c }: { c: Copy }) {
  return (
    <section id="languages" className="raised-ground" aria-labelledby="languages-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-6">
          <Eyebrow>{c.languages.eyebrow}</Eyebrow>
          <h2 id="languages-title" className="section-title mt-4">
            {c.languages.title}
          </h2>
          <p className="mt-5 max-w-[34rem] text-lg leading-[1.6] text-muted">{c.languages.body}</p>
          <p className="mt-4 text-base text-alabaster">{c.languages.note}</p>
        </div>
        <ul className="lang-lines col-span-12 lg:col-span-5 lg:col-start-8">
          {LANGS.map((l) => (
            <li key={l.id}>
              <a
                href={homePath(l.id)}
                lang={l.id}
                hrefLang={l.id}
                data-lang={l.id}
                aria-current={l.id === c.lang ? 'page' : undefined}
              >
                <span className="lang-native">{l.native}</span>
                <span className="lang-line">{c.languages.lines[l.id]}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Inside */

// Screen, and the name the app gives it, for each of c.inside.parts in order.
const PART_SCREENS: [string, string][] = [
  ['lessons', LESSONS],
  ['alphabet', ALPHABET],
  ['tones', TONE_MARKS],
  ['games', GAMES],
  ['story', STORIES],
];

export function Inside({ c }: { c: Copy }) {
  return (
    <section id="inside" aria-labelledby="inside-title">
      <div className="shell section-pad">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow>{c.inside.eyebrow}</Eyebrow>
            <h2 id="inside-title" className="section-title mt-4">
              {c.inside.title}
            </h2>
          </div>
          <p className="col-span-12 mt-5 text-lg leading-[1.6] text-muted lg:col-span-4 lg:col-start-9 lg:mt-10">
            {c.inside.note}
          </p>
        </div>

        {/* A strip that scrolls sideways on a phone and settles into five staggered columns on a desktop. */}
        <ul className="parts">
          {PART_SCREENS.map(([screen, name], i) => {
            const part = c.inside.parts[i];
            return (
              <li key={screen} className="part">
                <Phone screen={screen} alt={part.alt} />
                <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-muted">{part.label}</p>
                <h3 lang="yo" className="mt-2 font-display text-2xl font-semibold leading-tight text-alabaster">
                  {name}
                </h3>
                <p className="mt-2 text-base leading-normal text-muted">{part.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Habit */

export function Habit({ c }: { c: Copy }) {
  return (
    <section id="habit" className="raised-ground" aria-labelledby="habit-title">
      <div className="shell section-pad grid grid-cols-12 items-center gap-x-6 gap-y-12">
        <div className="col-span-12 lg:order-2 lg:col-span-6 lg:col-start-7">
          <Eyebrow>{c.habit.eyebrow}</Eyebrow>
          <h2 id="habit-title" className="section-title mt-4">
            {c.habit.title}
          </h2>
          <p className="mt-5 max-w-[32rem] text-lg leading-[1.6] text-muted">{c.habit.body}</p>

          <dl className="facts mt-10">
            {c.habit.facts.map(([term, detail]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="col-span-12 lg:order-1 lg:col-span-4 lg:col-start-2">
          <div className="max-w-[15rem] lg:mx-auto lg:max-w-[18rem]">
            <Phone screen="home" alt={c.habit.homeAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Free/Pro */

export function FreeAndPro({ c }: { c: Copy }) {
  return (
    <section id="pro" className="paper-ground" aria-labelledby="pro-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow onPaper>{c.pro.eyebrow}</Eyebrow>
          <h2 id="pro-title" className="section-title mt-4">
            {c.pro.title}
          </h2>
          <p className="mt-5 text-lg leading-[1.6] text-paper-muted">{c.pro.body}</p>
          <p className="mt-5 text-base">
            <a href={PLAY_URL} className="paper-link">
              {c.pro.seeOnPlay}
            </a>
          </p>
        </div>

        <div className="col-span-12 grid gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          <div className="sm:pr-10">
            <h3 className="font-display text-2xl font-semibold text-paper-ink">{c.pro.free}</h3>
            <ul className="plan mt-5">
              {c.pro.freeItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="border-paper-line sm:border-l sm:pl-10">
            <h3 className="font-display text-2xl font-semibold text-gold-ink">{APP_NAME} Pro</h3>
            <ul className="plan mt-5">
              {c.pro.proItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */

export function Faq({ c }: { c: Copy }) {
  return (
    <section id="questions" aria-labelledby="questions-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow>{c.faq.eyebrow}</Eyebrow>
          <h2 id="questions-title" className="section-title mt-4">
            {c.faq.title}
          </h2>
        </div>
        <div className="faq col-span-12 lg:col-span-7 lg:col-start-6">
          {c.faq.items.map(({ q, a }) => (
            <details key={q}>
              <summary>
                <span>{q}</span>
                <span className="faq-mark" aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Closing */

export function Closing({ c }: { c: Copy }) {
  return (
    <section id="get" className="cloth-ground" aria-labelledby="get-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6">
        <div className="col-span-12 lg:col-span-8">
          <h2 id="get-title" lang="yo" className="closing-word">
            {WELCOME}.
          </h2>
          <p className="mt-6 max-w-[34rem] text-xl leading-normal text-alabaster">{c.closing.body}</p>
          <div className="mt-10">
            <DownloadAction words={c.client} />
          </div>
          <HideOnIos>
            <p className="mt-6 text-sm text-muted">{c.closing.androidOnly}</p>
          </HideOnIos>
        </div>
      </div>
    </section>
  );
}
