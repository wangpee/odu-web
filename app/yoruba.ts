// Every Yorùbá string the site shows, in one place, so a native speaker can
// read the whole list and tests can check each one is NFC-normalised.
//
// The words are written as escapes on purpose: an editor can silently swap
// U+1ECD + U+0300 for a lookalike sequence, and then the font stops stacking
// the tone mark over the under-dot. All of them come from the app's own tone
// course (odu/src/data/tones.ts).
//
//   ọ = o with dot below    ̀ = low tone (grave)    ́ = high tone (acute)
//   ù = u with grave        á = a with acute        À = A with grave
//   ì = i with grave

export const APP_NAME = 'Odù';
export const LANGUAGE = 'Yorùbá';

/** "Tone marks": the title of the app's tone course. */
export const TONE_MARKS = 'Àmì ohùn';

export type Pitch = 'low' | 'mid' | 'high';

export type ToneWord = {
  /** File-safe name; milestone 2 keys the recording on it. */
  slug: string;
  yo: string;
  en: string;
  /** Pitch of each syllable, in order. */
  pitches: [Pitch, Pitch];
};

export const TONE_WORDS: ToneWord[] = [
  { slug: 'oko-low', yo: 'ọkọ̀', en: 'canoe, vehicle', pitches: ['mid', 'low'] },
  { slug: 'oko-mid', yo: 'ọkọ', en: 'husband', pitches: ['mid', 'mid'] },
  { slug: 'oko-high', yo: 'ọkọ́', en: 'hoe', pitches: ['mid', 'high'] },
];

export const YORUBA_STRINGS: string[] = [
  APP_NAME,
  LANGUAGE,
  TONE_MARKS,
  ...TONE_WORDS.map((w) => w.yo),
];
