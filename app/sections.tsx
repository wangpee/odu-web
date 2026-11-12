import { hasRecording } from './audio-files';
import { AudioWord } from './audio-word';
import { DownloadAction, HideOnIos } from './download';
import {
  DAILY_QUESTIONS,
  LETTER_COUNT,
  STORY_COUNT,
  UNIT_COUNT,
} from './facts';
import { Phone } from './phone';
import { PLAY_URL } from './site';
import {
  ALPHABET,
  APP_NAME,
  CROSSWORD,
  EVERYDAY_WORDS,
  GAMES,
  GREETINGS_UNIT,
  LANGUAGE,
  LESSONS,
  MARKET_UNIT,
  PAIRS,
  PROVERB,
  ROAD_HOME,
  STORIES,
  TONE_MARKS,
  WELCOME,
  WORD_SEARCH,
} from './yoruba';

function Eyebrow({ children, onPaper = false }: { children: React.ReactNode; onPaper?: boolean }) {
  return (
    <p className={`text-xs font-medium uppercase tracking-[0.14em] ${onPaper ? 'text-paper-muted' : 'text-muted'}`}>
      {children}
    </p>
  );
}

function Yo({ children }: { children: React.ReactNode }) {
  return <span lang="yo">{children}</span>;
}

/* ---------------------------------------------------------------- Words */

export function EverydayWords() {
  const anyRecording = EVERYDAY_WORDS.some((word) => hasRecording(word.slug));
  return (
    <section id="words" className="paper-ground" aria-labelledby="words-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow onPaper>Everyday words</Eyebrow>
          <h2 id="words-title" className="section-title mt-4">
            Start with what people say every day.
          </h2>
          <p className="mt-5 text-lg leading-[1.6] text-paper-muted">
            A greeting for the morning, a thank-you, the word for your mother. Each of these is in
            the course, written the way {LANGUAGE} is written: with its tone marks.
          </p>
          {anyRecording ? (
            <p className="mt-4 text-base font-medium text-gold-ink">Tap a word to hear it.</p>
          ) : null}
        </div>

        <ul className="col-span-12 grid gap-x-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {EVERYDAY_WORDS.map((word) => (
            <li key={word.slug} className="border-t border-paper-line">
              <AudioWord slug={word.slug} label={word.yo} hasAudio={hasRecording(word.slug)} className="py-5">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-ink">{word.unit}</p>
                <p lang="yo" className="entry-word mt-2">
                  {word.yo}
                </p>
                <p className="mt-1 text-base text-paper-muted">{word.en}</p>
              </AudioWord>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Inside */

const PARTS: { screen: string; alt: string; name: string; label: string; body: React.ReactNode }[] = [
  {
    screen: 'lessons',
    alt: `The Lessons screen: the course list, opening with the ${GREETINGS_UNIT} greetings unit.`,
    name: LESSONS,
    label: 'Lessons',
    body: (
      <>
        {UNIT_COUNT} themed units, from <Yo>{GREETINGS_UNIT}</Yo> (greetings) to <Yo>{MARKET_UNIT}</Yo> (the
        market).
      </>
    ),
  },
  {
    screen: 'alphabet',
    alt: 'The alphabet guide: the letter A with its sound, and a grid of the letters.',
    name: ALPHABET,
    label: 'Alphabet',
    body: <>All {LETTER_COUNT} letters and their sounds. No C, Q, V, X or Z, and GB is one letter.</>,
  },
  {
    screen: 'tones',
    alt: 'The tone course: high, mid and low tone, each with its mark.',
    name: TONE_MARKS,
    label: 'Tone course',
    body: <>High, mid and low, each mark explained, then pairs of words that differ by one mark.</>,
  },
  {
    screen: 'games',
    alt: `The Games screen, with ${ROAD_HOME}, the road home, at the top.`,
    name: GAMES,
    label: 'Games',
    body: (
      <>
        <Yo>{ROAD_HOME}</Yo> (the road home), <Yo>{WORD_SEARCH}</Yo> (word search), <Yo>{CROSSWORD}</Yo>{' '}
        (crossword) and <Yo>{PAIRS}</Yo>, sixty seconds of pairs.
      </>
    ),
  },
  {
    screen: 'story',
    alt: `A story page: the founding of the ${LANGUAGE}, set like a printed book.`,
    name: STORIES,
    label: 'Stories',
    body: <>{STORY_COUNT} short reads: history, legend, and the folktales told by moonlight.</>,
  },
];

export function Inside() {
  return (
    <section id="inside" aria-labelledby="inside-title">
      <div className="shell section-pad">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow>What is inside</Eyebrow>
            <h2 id="inside-title" className="section-title mt-4">
              {UNIT_COUNT} units. {LETTER_COUNT} letters. Three tones.
            </h2>
          </div>
          <p className="col-span-12 mt-5 text-lg leading-[1.6] text-muted lg:col-span-4 lg:col-start-9 lg:mt-10">
            These are screens from the app as it is on Google Play today.
          </p>
        </div>

        {/* A strip that scrolls sideways on a phone and settles into five staggered columns on a desktop. */}
        <ul className="parts">
          {PARTS.map((part) => (
            <li key={part.screen} className="part">
              <Phone screen={part.screen} alt={part.alt} />
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-muted">{part.label}</p>
              <h3 lang="yo" className="mt-2 font-display text-2xl font-semibold leading-tight text-alabaster">
                {part.name}
              </h3>
              <p className="mt-2 text-base leading-normal text-muted">{part.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Habit */

export function Habit() {
  return (
    <section id="habit" className="raised-ground" aria-labelledby="habit-title">
      <div className="shell section-pad grid grid-cols-12 items-center gap-x-6 gap-y-12">
        <div className="col-span-12 lg:order-2 lg:col-span-6 lg:col-start-7">
          <Eyebrow>A daily habit</Eyebrow>
          <h2 id="habit-title" className="section-title mt-4">
            Ten questions a day.
          </h2>
          <p className="mt-5 max-w-[32rem] text-lg leading-[1.6] text-muted">
            A little each day, and it sticks. The app is built around one short practice and a
            reason to come back tomorrow.
          </p>

          <dl className="facts mt-10">
            <div>
              <dt>Daily practice</dt>
              <dd>
                {DAILY_QUESTIONS} questions a day, with words drawn from across the course. It gets harder as
                you learn, never longer.
              </dd>
            </div>
            <div>
              <dt>Your streak</dt>
              <dd>Practise on consecutive days and the count goes up. Miss a day and it starts again at one.</dd>
            </div>
            <div>
              <dt>Evening reminders</dt>
              <dd>
                If you have a streak and have not practised yet, {APP_NAME} tells you at 5pm and again at
                9pm. You can also set a daily reminder for an hour you choose.
              </dd>
            </div>
          </dl>
        </div>

        <div className="col-span-12 lg:order-1 lg:col-span-4 lg:col-start-2">
          <div className="max-w-[15rem] lg:mx-auto lg:max-w-[18rem]">
            <Phone
              screen="home"
              alt="The Home screen: a twelve-day streak, the week’s practice days ticked, and the button to begin today's practice."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Free/Pro */

export function FreeAndPro() {
  return (
    <section id="pro" className="paper-ground" aria-labelledby="pro-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow onPaper>Free and Pro</Eyebrow>
          <h2 id="pro-title" className="section-title mt-4">
            Free to begin. No card needed.
          </h2>
          <p className="mt-5 text-lg leading-[1.6] text-paper-muted">
            {APP_NAME} Pro is a subscription. The price is set in Google Play and shown in the app before
            you pay anything.
          </p>
          <p className="mt-5 text-base">
            <a href={PLAY_URL} className="paper-link">
              See {APP_NAME} on Google Play
            </a>
          </p>
        </div>

        <div className="col-span-12 grid gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          <div className="sm:pr-10">
            <h3 className="font-display text-2xl font-semibold text-paper-ink">Free</h3>
            <ul className="plan mt-5">
              <li>Daily practice, {DAILY_QUESTIONS} questions a day</li>
              <li>
                <Yo>{GREETINGS_UNIT}</Yo>, the whole greetings unit
              </li>
              <li>
                <Yo>{STORIES}</Yo>, all {STORY_COUNT} stories
              </li>
              <li>The four games</li>
            </ul>
          </div>
          <div className="border-paper-line sm:border-l sm:pl-10">
            <h3 className="font-display text-2xl font-semibold text-gold-ink">{APP_NAME} Pro</h3>
            <ul className="plan mt-5">
              <li>The other {UNIT_COUNT - 1} units of the course</li>
              <li>An AI text-to-speech voice for {LANGUAGE} on lesson words, the alphabet and the tone course</li>
              <li>
                <Yo>{ALPHABET}</Yo>, the alphabet guide
              </li>
              <li>
                <Yo>{TONE_MARKS}</Yo>, the tone course
              </li>
              <li>
                Meanings for the word of the day and the daily <Yo>{PROVERB}</Yo> (proverb)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */

const QUESTIONS: { q: string; a: React.ReactNode }[] = [
  {
    q: `Is ${APP_NAME} free?`,
    a: (
      <>
        Free to start, and you can stay on the free part as long as you like: the daily practice, the{' '}
        <Yo>{GREETINGS_UNIT}</Yo> greetings unit, the stories and the games. {APP_NAME} Pro is a subscription
        that opens the rest of the course. Its price is on Google Play.
      </>
    ),
  },
  {
    q: `Do I need to know any ${LANGUAGE} first?`,
    a: (
      <>
        No. The course begins with greetings. Early lessons use plain spelling, and the tone-marked spelling
        comes in as you go.
      </>
    ),
  },
  {
    q: `Is the voice real ${LANGUAGE}?`,
    a: (
      <>
        It is an AI text-to-speech voice made for {LANGUAGE}, so it pronounces the tones. It is not a recording
        of a person, and it is not your phone’s built-in voice, which reads {LANGUAGE} words as if they were
        English. The voice comes with {APP_NAME} Pro.
      </>
    ),
  },
  {
    q: 'Does it work offline?',
    a: (
      <>
        Partly. The words and exercises are stored in the app. You need a connection to sign in, to keep your
        progress in step across devices, and, on {APP_NAME} Pro, to hear a word for the first time. After that
        the audio for that word is kept on your phone.
      </>
    ),
  },
  {
    q: 'Is there an iPhone version?',
    a: <>Not yet. {APP_NAME} is on Android only for now, and we do not have a date to give you.</>,
  },
  {
    q: 'Is it suitable for children?',
    a: (
      <>
        {APP_NAME} is intended for people aged 13 and older, and it is suitable for family use under a
        parent’s guidance. It is not directed at children under 13. There are no ads in the app.
      </>
    ),
  },
  {
    q: 'How do I delete my account?',
    a: (
      <>
        In the app, open Profile, go to Account &amp; data and tap Delete account. If you cannot get into the
        app, the{' '}
        <a href="/delete-account" className="text-link">
          delete account page
        </a>{' '}
        explains the other way.
      </>
    ),
  },
];

export function Faq() {
  return (
    <section id="questions" aria-labelledby="questions-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow>Questions</Eyebrow>
          <h2 id="questions-title" className="section-title mt-4">
            Before you download.
          </h2>
        </div>
        <div className="faq col-span-12 lg:col-span-7 lg:col-start-6">
          {QUESTIONS.map(({ q, a }) => (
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

export function Closing() {
  return (
    <section id="get" className="cloth-ground" aria-labelledby="get-title">
      <div className="shell section-pad grid grid-cols-12 gap-x-6">
        <div className="col-span-12 lg:col-span-8">
          <h2 id="get-title" lang="yo" className="closing-word">
            {WELCOME}.
          </h2>
          <p className="mt-6 max-w-[34rem] text-xl leading-normal text-alabaster">
            It means welcome, and it is in the first unit. The greetings are free, and so is the daily
            practice. Start there.
          </p>
          <div className="mt-10">
            <DownloadAction />
          </div>
          <HideOnIos>
            <p className="mt-6 text-sm text-muted">Android only for now. {APP_NAME} is not on iPhone yet.</p>
          </HideOnIos>
        </div>
      </div>
    </section>
  );
}
