// Numbers the page states about the app. Each one is counted from the odu repo,
// and tests/facts.test.mjs recounts them from that repo's source when it is on
// the machine, so a number here cannot drift from the app unnoticed.

/** Themed units in the course: UNIT_SPECS in odu/src/data/curriculum.ts. */
export const UNIT_COUNT = 34;
/** Letters in the Yorùbá alphabet: ALPHABET in odu/src/data/alphabet.ts. */
export const LETTER_COUNT = 25;
/** Stories and folktales: STORIES in odu/src/data/stories.ts. */
export const STORY_COUNT = 18;
/** Questions in the daily practice: DAILY_SIZE in odu/src/data/daily.ts. */
export const DAILY_QUESTIONS = 10;
/** Games on the Games tab: odu/src/screens/GamesScreen.tsx. */
export const GAME_COUNT = 4;
/** Local hours of the two streak warnings: odu/src/lib/notifications.ts. */
export const STREAK_REMINDER_HOURS = [17, 21];
