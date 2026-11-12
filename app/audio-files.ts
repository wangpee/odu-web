import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Whether a word's recording is in public/audio. Runs at build time, in Server
 * Components only: the answer is baked into the HTML, so a word with no file
 * ships with no play button rather than a dead one. Add the MP3 and rebuild,
 * and the button appears.
 */
export function hasRecording(slug: string): boolean {
  return existsSync(join(process.cwd(), 'public', 'audio', `${slug}.mp3`));
}
