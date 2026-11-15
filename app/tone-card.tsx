import { hasRecording } from './audio-files';
import { AudioWord } from './audio-word';
import type { Copy } from './copy';
import { TONE_MARKS, TONE_WORDS, type Pitch } from './yoruba';

// Where each pitch sits in the 88x44 contour drawing: high at the top.
const LEVEL: Record<Pitch, number> = { high: 8, mid: 22, low: 36 };

/**
 * Two dashes, one per syllable, drawn at the height the voice sits. While the
 * word plays, CSS lights each dash in turn (see .contour-dash in globals.css).
 */
function Contour({ pitches }: { pitches: [Pitch, Pitch] }) {
  return (
    <svg width="88" height="44" viewBox="0 0 88 44" aria-hidden="true" className="shrink-0">
      <g stroke="var(--color-paper-line)" strokeWidth="1">
        <path d="M0 8H88M0 22H88M0 36H88" />
      </g>
      <g stroke="var(--color-gold-ink)" strokeWidth="5" strokeLinecap="round">
        <path className="contour-dash" d={`M10 ${LEVEL[pitches[0]]}H36`} />
        <path className="contour-dash contour-dash-second" d={`M52 ${LEVEL[pitches[1]]}H78`} />
      </g>
    </svg>
  );
}

/**
 * The tone demo: one spelling, three words. Each row is a full-width block with
 * the word on the left and its pitch on the right. A row with a recording
 * becomes one tap target; a row without one reads complete as it is.
 */
export function ToneCard({ c }: { c: Copy }) {
  return (
    <div className="tone-stage">
      <div className="tone-cloth" aria-hidden="true" />
      <section className="tone-card" aria-labelledby="tone-card-title">
        <header className="flex items-baseline justify-between gap-4 px-5 pb-3 pt-4 sm:px-8 sm:pb-4 sm:pt-7">
          <h2 id="tone-card-title" lang="yo" className="font-display text-xl font-semibold text-paper-ink">
            {TONE_MARKS}
          </h2>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-paper-muted">{c.toneCard.label}</p>
        </header>

        <ul>
          {TONE_WORDS.map((word, i) => (
            <li key={word.slug} className="border-t border-paper-line">
              <AudioWord
                slug={word.slug}
                label={word.yo}
                hasAudio={hasRecording(word.slug)}
                words={c.client}
                className="px-5 py-3 sm:px-8 sm:py-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p lang="yo" className="tone-word">
                      {word.yo}
                    </p>
                    <p className="mt-1 text-base text-paper-muted sm:mt-2">{c.toneCard.meanings[i]}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Contour pitches={word.pitches} />
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-ink">
                      {word.pitches.map((p) => c.toneCard.pitch[p]).join(', ')}
                    </p>
                  </div>
                </div>
              </AudioWord>
            </li>
          ))}
        </ul>

        <p className="border-t border-paper-line px-5 py-4 text-balance font-display text-lg leading-snug text-paper-ink sm:px-8 sm:py-6">
          {c.toneCard.footer}
        </p>
      </section>
    </div>
  );
}
