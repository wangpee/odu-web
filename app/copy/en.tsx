import { DAILY_QUESTIONS, LETTER_COUNT, STORY_COUNT, UNIT_COUNT } from '../facts';
import { STUDIO_URL } from '../site';
import {
  ALPHABET,
  APP_NAME,
  CROSSWORD,
  GREETINGS_UNIT,
  LANGUAGE,
  MARKET_UNIT,
  PAIRS,
  PROVERB,
  ROAD_HOME,
  STORIES,
  TONE_MARKS,
  WORD_SEARCH,
} from '../yoruba';
import type { Copy } from './types';
import { Yo } from './yo';

// The English page. Its wording is the original site's, unchanged.
export const en: Copy = {
  lang: 'en',
  language: LANGUAGE,
  meta: {
    title: 'Odù: learn Yorùbá, tone by tone',
    description:
      'Odù is a Yorùbá course for Android that teaches the tones along with the words. Free to start on Google Play.',
  },
  nav: {
    home: `${APP_NAME} home`,
    inside: 'What is inside',
    pro: 'Free and Pro',
    questions: 'Questions',
    play: 'Google Play',
    language: 'Language',
  },
  hero: {
    eyebrow: `A ${LANGUAGE} course for Android`,
    title: `In ${LANGUAGE}, the tone is the word.`,
    body: (
      <>
        Say a word on the wrong pitch and you have said a different word. {APP_NAME} teaches the tones along with
        the vocabulary, so what you say means what you intend. With {APP_NAME} Pro, an AI voice made for{' '}
        {LANGUAGE} says each word aloud.
      </>
    ),
    free: (
      <>
        Free to start. <span className="text-gold">{APP_NAME} Pro</span> opens the full course.
      </>
    ),
    listing: 'See the Play Store listing',
    androidOnly: `Android only for now. ${APP_NAME} is not on iPhone yet.`,
  },
  toneCard: {
    label: 'Tone marks',
    footer: 'Same letters, three words. The tone marks decide.',
    meanings: ['canoe, vehicle', 'husband', 'hoe'],
    pitch: { high: 'high', mid: 'mid', low: 'low' },
  },
  words: {
    eyebrow: 'Everyday words',
    title: 'Start with what people say every day.',
    body: `A greeting for the morning, a thank-you, the word for your mother. Each of these is in the course, written the way ${LANGUAGE} is written: with its tone marks.`,
    tap: 'Tap a word to hear it.',
    meanings: ['Good morning', 'Thank you', 'Welcome', 'Mother', 'Friend', 'Market'],
    units: ['Greetings', 'Greetings', 'Greetings', 'Family', 'Family', 'The market'],
  },
  languages: {
    eyebrow: 'Your language',
    title: `Learn ${LANGUAGE} from English, French, Spanish or Portuguese.`,
    body: `Choose your language the first time you open ${APP_NAME}. The lessons, hints, meanings and stories are written in it, and the ${LANGUAGE} stays exactly as it is.`,
    lines: {
      en: 'Learn Yorùbá from English',
      fr: 'Apprendre le yorùbá en français',
      es: 'Aprender yorùbá en español',
      pt: 'Aprender iorubá em português',
    },
    note: 'Change it any time in Profile, under Language.',
  },
  inside: {
    eyebrow: 'What is inside',
    title: `${UNIT_COUNT} units. ${LETTER_COUNT} letters. Three tones.`,
    note: 'These are screens from the app as it is on Google Play today.',
    parts: [
      {
        label: 'Lessons',
        alt: `The Lessons screen: the course list, opening with the ${GREETINGS_UNIT} greetings unit.`,
        body: (
          <>
            {UNIT_COUNT} themed units, from <Yo>{GREETINGS_UNIT}</Yo> (greetings) to <Yo>{MARKET_UNIT}</Yo> (the
            market).
          </>
        ),
      },
      {
        label: 'Alphabet',
        alt: 'The alphabet guide: the letter A with its sound, and a grid of the letters.',
        body: <>All {LETTER_COUNT} letters and their sounds. No C, Q, V, X or Z, and GB is one letter.</>,
      },
      {
        label: 'Tone course',
        alt: 'The tone course: high, mid and low tone, each with its mark.',
        body: <>High, mid and low, each mark explained, then pairs of words that differ by one mark.</>,
      },
      {
        label: 'Games',
        alt: `The Games screen, with ${ROAD_HOME}, the road home, at the top.`,
        body: (
          <>
            <Yo>{ROAD_HOME}</Yo> (the road home), <Yo>{WORD_SEARCH}</Yo> (word search), <Yo>{CROSSWORD}</Yo>{' '}
            (crossword) and <Yo>{PAIRS}</Yo>, sixty seconds of pairs.
          </>
        ),
      },
      {
        label: 'Stories',
        alt: `A story page: the founding of the ${LANGUAGE}, set like a printed book.`,
        body: <>{STORY_COUNT} short reads: history, legend, and the folktales told by moonlight.</>,
      },
    ],
  },
  habit: {
    eyebrow: 'A daily habit',
    title: 'Ten questions a day.',
    body: 'A little each day, and it sticks. The app is built around one short practice and a reason to come back tomorrow.',
    facts: [
      [
        'Daily practice',
        <>
          {DAILY_QUESTIONS} questions a day, with words drawn from across the course. It gets harder as you learn,
          never longer.
        </>,
      ],
      ['Your streak', <>Practise on consecutive days and the count goes up. Miss a day and it starts again at one.</>],
      [
        'Evening reminders',
        <>
          If you have a streak and have not practised yet, {APP_NAME} tells you at 5pm and again at 9pm. You can
          also set a daily reminder for an hour you choose.
        </>,
      ],
    ],
    homeAlt:
      'The Home screen: a twelve-day streak, the week’s practice days ticked, and the button to begin today\'s practice.',
  },
  pro: {
    eyebrow: 'Free and Pro',
    title: 'Free to begin. No card needed.',
    body: `${APP_NAME} Pro is a subscription. The price is set in Google Play and shown in the app before you pay anything.`,
    seeOnPlay: `See ${APP_NAME} on Google Play`,
    free: 'Free',
    freeItems: [
      <>Daily practice, {DAILY_QUESTIONS} questions a day</>,
      <>
        <Yo>{GREETINGS_UNIT}</Yo>, the whole greetings unit
      </>,
      <>
        <Yo>{STORIES}</Yo>, all {STORY_COUNT} stories
      </>,
      <>The four games</>,
      <>
        The word of the day and the daily <Yo>{PROVERB}</Yo> (proverb), with their meanings
      </>,
    ],
    proItems: [
      <>The other {UNIT_COUNT - 1} units of the course</>,
      <>An AI text-to-speech voice for {LANGUAGE} on lesson words, the alphabet, the tone course, the word of the day and the proverb</>,
      <>
        <Yo>{ALPHABET}</Yo>, the alphabet guide
      </>,
      <>
        <Yo>{TONE_MARKS}</Yo>, the tone course
      </>,
      <>A free streak shield every week</>,
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Before you download.',
    items: [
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
            It is an AI text-to-speech voice made for {LANGUAGE}, so it pronounces the tones. It is not a
            recording of a person, and it is not your phone’s built-in voice, which reads {LANGUAGE} words as if
            they were English. The voice comes with {APP_NAME} Pro.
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
    ],
  },
  closing: {
    body: 'It means welcome, and it is in the first unit. The greetings are free, and so is the daily practice. Start there.',
    androidOnly: `Android only for now. ${APP_NAME} is not on iPhone yet.`,
  },
  footer: {
    tagline: `Learn ${LANGUAGE}, tone by tone.`,
    privacy: 'Privacy Policy',
    deleteAccount: 'Delete account',
    contact: 'Contact',
    product: (year) => (
      <>
        © {year} {APP_NAME}, an{' '}
        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="text-link">
          AX3 Media
        </a>{' '}
        product.
      </>
    ),
  },
  client: {
    playAlt: 'Get it on Google Play',
    iosTitle: `${APP_NAME} is on Android only for now.`,
    iosBody: 'Send this page to an Android phone in the family.',
    share: 'Share',
    shareLink: 'Share the link',
    copied: 'Link copied.',
    copyThis: 'Copy this:',
    shareTitle: `${APP_NAME}: learn ${LANGUAGE}`,
    shareText: `${APP_NAME}, a ${LANGUAGE} course for Android.`,
    getApp: `Get ${APP_NAME}`,
    androidOnlyShort: 'Android only for now',
    freeToStart: 'Free to start',
    hear: 'Hear',
    stop: 'Stop',
    playFailed: 'Couldn’t play. Check your connection.',
  },
};

