// Records every word on the site in the app's voice and saves the MP3s to
// public/audio/<slug>.mp3. Run it once, rebuild, and the play buttons appear.
//
//   node scripts/make-audio.mjs            only words that have no file yet
//   node scripts/make-audio.mjs --force    record everything again
//
// Needs SPITCH_API_KEY in .env.local (that file is git-ignored; the key is
// never printed). The word list is AUDIO_WORDS in app/yoruba.ts, the same list
// the page renders, so the two cannot disagree. No dependencies.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { AUDIO_WORDS } from '../app/yoruba.ts';

const ROOT = join(import.meta.dirname, '..');
const OUT = join(ROOT, 'public', 'audio');
const ENDPOINT = 'https://api.spitch.app/v1/speech';
// The voice the app uses (odu/src/game/ttsConfig.ts).
const VOICE = 'remi';
const ATTEMPTS = 4;
const force = process.argv.includes('--force');

function readKey() {
  const file = join(ROOT, '.env.local');
  if (!existsSync(file)) {
    throw new Error('No .env.local in the project folder. Create it with one line: SPITCH_API_KEY=your-key');
  }
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?SPITCH_API_KEY\s*=\s*(.*)$/);
    if (match) {
      const value = match[1].trim().replace(/^(['"])(.*)\1$/, '$2');
      if (value) return value;
    }
  }
  throw new Error('.env.local has no SPITCH_API_KEY line (or it is empty).');
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// One word, with retries: the studio connection drops often.
async function record(key, text) {
  let lastError;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          Accept: 'audio/mpeg',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, language: 'yo', voice: VOICE, format: 'mp3' }),
        signal: AbortSignal.timeout(60000),
      });
      if (response.status === 401 || response.status === 403) {
        // A bad key will not get better with retries.
        throw Object.assign(new Error(`Spitch refused the key (HTTP ${response.status}). Check SPITCH_API_KEY.`), { fatal: true });
      }
      if (!response.ok) {
        const body = (await response.text()).slice(0, 200);
        throw new Error(`HTTP ${response.status} ${body}`);
      }
      const audio = Buffer.from(await response.arrayBuffer());
      // An MP3 starts with an ID3 tag or a frame sync; anything else is an error page.
      const looksLikeMp3 = audio.subarray(0, 3).toString('latin1') === 'ID3' || (audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0);
      if (audio.length < 500 || !looksLikeMp3) throw new Error(`the reply was not an MP3 (${audio.length} bytes)`);
      return audio;
    } catch (error) {
      if (error.fatal) throw error;
      lastError = error;
      if (attempt < ATTEMPTS) {
        const wait = 1500 * 2 ** (attempt - 1);
        console.log(`    attempt ${attempt} failed (${error.message}); trying again in ${wait / 1000}s`);
        await sleep(wait);
      }
    }
  }
  throw new Error(`gave up after ${ATTEMPTS} attempts: ${lastError.message}`);
}

const slugs = AUDIO_WORDS.map((word) => word.slug);
if (new Set(slugs).size !== slugs.length) throw new Error('Two words in AUDIO_WORDS share a slug.');

let key;
try {
  key = readKey();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
let made = 0;
let skipped = 0;
const failed = [];
for (const word of AUDIO_WORDS) {
  const file = join(OUT, `${word.slug}.mp3`);
  if (existsSync(file) && !force) {
    skipped++;
    console.log(`  skip  ${word.slug}.mp3 (already there)`);
    continue;
  }
  try {
    const audio = await record(key, word.yo.normalize('NFC'));
    writeFileSync(file, audio);
    made++;
    console.log(`  made  ${word.slug}.mp3  ${word.yo}  ${(audio.length / 1024).toFixed(1)} KB`);
  } catch (error) {
    if (error.fatal) {
      console.error(error.message);
      process.exit(1);
    }
    failed.push(word.slug);
    console.error(`  FAIL  ${word.slug} (${word.yo}): ${error.message}`);
  }
}

console.log(`\n${made} recorded, ${skipped} skipped, ${failed.length} failed, of ${AUDIO_WORDS.length} words.`);
if (failed.length) {
  console.error(`Run the script again to retry: ${failed.join(', ')}`);
  process.exit(1);
}
if (made) console.log('Now rebuild the site (npm run build) so the play buttons appear.');
