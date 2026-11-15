// Every Yorùbá string the site shows, in one place, so a native speaker can
// read the whole list and tests can check each one is NFC-normalised and is
// spelled exactly as the app spells it. Nothing here is written fresh: each
// string is copied from the file in the odu repo named in YORUBA_SOURCES.
//
// This file must stay plain enough for Node to import directly (types only, no
// enums or JSX): scripts/make-audio.mjs and the tests read the lists from it.
//
// The three tone words are written as escapes on purpose: an editor can
// silently swap U+1ECD + U+0300 for a lookalike sequence, and then the font
// stops stacking the tone mark over the under-dot.
//
//   ọ = o with dot below    ̀ = low tone (grave)    ́ = high tone (acute)

export const APP_NAME = 'Odù';
export const LANGUAGE = 'Yorùbá';

/** "Tone marks": the title of the app's tone course. */
export const TONE_MARKS = 'Àmì ohùn';

export type Pitch = 'low' | 'mid' | 'high';

/** A word with a recording slot: public/audio/<slug>.mp3. */
export type SpokenWord = {
  /** File-safe name the recording is keyed on. */
  slug: string;
  yo: string;
  en: string;
};

export type ToneWord = SpokenWord & {
  /** Pitch of each syllable, in order. */
  pitches: [Pitch, Pitch];
};

export const TONE_WORDS: ToneWord[] = [
  { slug: 'oko-low', yo: 'ọkọ̀', en: 'canoe, vehicle', pitches: ['mid', 'low'] },
  { slug: 'oko-mid', yo: 'ọkọ', en: 'husband', pitches: ['mid', 'mid'] },
  { slug: 'oko-high', yo: 'ọkọ́', en: 'hoe', pitches: ['mid', 'high'] },
];

export type EverydayWord = SpokenWord & {
  /** The course unit the word is taught in, in English. */
  unit: string;
};

/** Six words from the course vocabulary (odu/src/data/vocabulary.ts). */
export const EVERYDAY_WORDS: EverydayWord[] = [
  { slug: 'e-kaaaro', yo: 'Ẹ káàárọ̀', en: 'Good morning', unit: 'Greetings' },
  { slug: 'e-se', yo: 'Ẹ ṣé', en: 'Thank you', unit: 'Greetings' },
  { slug: 'e-kaabo', yo: 'Ẹ káàbọ̀', en: 'Welcome', unit: 'Greetings' },
  { slug: 'iya', yo: 'Ìyá', en: 'Mother', unit: 'Family' },
  { slug: 'ore', yo: 'Ọ̀rẹ́', en: 'Friend', unit: 'Family' },
  { slug: 'oja', yo: 'Ọjà', en: 'Market', unit: 'The market' },
];

/** Every word that can have a recording. The one list make-audio.mjs reads. */
export const AUDIO_WORDS: SpokenWord[] = [...TONE_WORDS, ...EVERYDAY_WORDS];

// Names of things in the app, as the app writes them.
export const LESSONS = 'Ẹ̀kọ́';
export const ALPHABET = 'Àbídí';
export const GAMES = 'Eré';
export const STORIES = 'Ìtàn àti Àló';
export const GREETINGS_UNIT = 'Ìkíni';
export const MARKET_UNIT = 'Ọjà';
export const ROAD_HOME = 'Ọ̀nà ilé';
export const WORD_SEARCH = 'Wá Ọ̀rọ̀';
export const CROSSWORD = 'Àdììtú Ọ̀rọ̀';
export const PAIRS = 'Kíákíá';
export const PROVERB = 'Òwe';
export const WELCOME = 'Ẹ káàbọ̀';
/** "Sorry / Take it easy": the word on the 404 page. */
export const SORRY = 'Pẹ̀lẹ́';

/** Where in the odu repo each string comes from (path relative to that repo). */
export const YORUBA_SOURCES: Record<string, string> = {
  [APP_NAME]: 'src/screens/IntroScreen.tsx',
  // Since the app went multilingual (1.1.7) its English text lives in one file.
  [LANGUAGE]: 'src/i18n/ui/en.ts',
  [TONE_MARKS]: 'src/screens/LessonsScreen.tsx',
  [TONE_WORDS[0].yo]: 'src/data/tones.ts',
  [TONE_WORDS[1].yo]: 'src/data/tones.ts',
  [TONE_WORDS[2].yo]: 'src/data/tones.ts',
  ...Object.fromEntries(EVERYDAY_WORDS.map((w) => [w.yo, 'src/data/vocabulary.ts'])),
  [LESSONS]: 'src/screens/LessonsScreen.tsx',
  [ALPHABET]: 'src/screens/LessonsScreen.tsx',
  [GAMES]: 'src/screens/GamesScreen.tsx',
  [STORIES]: 'src/screens/StoriesScreen.tsx',
  [GREETINGS_UNIT]: 'src/data/curriculum.ts',
  [MARKET_UNIT]: 'src/data/curriculum.ts',
  [ROAD_HOME]: 'src/screens/GamesScreen.tsx',
  [WORD_SEARCH]: 'src/screens/GamesScreen.tsx',
  [CROSSWORD]: 'src/screens/GamesScreen.tsx',
  [PAIRS]: 'src/screens/GamesScreen.tsx',
  [PROVERB]: 'src/i18n/ui/en.ts',
  [WELCOME]: 'src/data/vocabulary.ts',
  [SORRY]: 'src/data/vocabulary.ts',
};

export const YORUBA_STRINGS: string[] = Object.keys(YORUBA_SOURCES);
