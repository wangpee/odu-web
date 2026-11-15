'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { ClientCopy } from './copy/types';

type State = 'idle' | 'loading' | 'playing' | 'failed';

// Only one word speaks at a time: starting one stops whichever was playing.
let stopActive: (() => void) | null = null;

function Icon({ state }: { state: State }) {
  if (state === 'loading') {
    return (
      <svg className="audio-spinner" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
        <path d="M10 3a7 7 0 0 1 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (state === 'playing') {
    return (
      <svg className="audio-bars" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M4 7v6" />
          <path d="M10 4v12" />
          <path d="M16 7v6" />
        </g>
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor" />
      <path
        d="M13 7.2a4 4 0 0 1 0 5.6M15.3 5a7 7 0 0 1 0 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * A word that can be heard. `hasAudio` is decided at build time (see
 * audio-files.ts); without a recording this renders its children and nothing
 * else, so the row is complete with no button.
 *
 * With one, the whole row becomes the tap target of a single real button. The
 * MP3 is fetched on the first tap, never before. `data-state` on the wrapper
 * lets the row's own drawing react (the tone card pulses its pitch dashes).
 */
export function AudioWord({
  slug,
  label,
  hasAudio,
  words,
  className = '',
  children,
}: {
  slug: string;
  /** The word as written, for the button's accessible name. */
  label: string;
  hasAudio: boolean;
  /** "Hear", "Stop" and the failure line, in the page's language. */
  words: Pick<ClientCopy, 'hear' | 'stop' | 'playFailed'>;
  className?: string;
  children: ReactNode;
}) {
  const [state, setState] = useState<State>('idle');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setState('idle');
  }, []);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      if (stopActive === stop) stopActive = null;
    },
    [stop],
  );

  if (!hasAudio) return <div className={className}>{children}</div>;

  async function toggle() {
    if (state === 'playing' || state === 'loading') {
      stop();
      return;
    }
    if (stopActive && stopActive !== stop) stopActive();
    stopActive = stop;

    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio();
      audio.preload = 'none';
      audio.addEventListener('playing', () => setState('playing'));
      audio.addEventListener('ended', () => setState('idle'));
      audio.addEventListener('error', () => setState('failed'));
      audioRef.current = audio;
    }
    // Set the source on every attempt so a retry after a failure refetches.
    audio.src = `/audio/${slug}.mp3`;
    setState('loading');
    try {
      await audio.play();
    } catch (error) {
      // Stopping while the file is still loading rejects play(); that is not a failure.
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setState('failed');
    }
  }

  const playing = state === 'playing' || state === 'loading';
  return (
    <div className={`audio-word ${className}`} data-state={state}>
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">{children}</div>
        <button
          type="button"
          className="audio-button"
          onClick={toggle}
          aria-label={`${playing ? words.stop : words.hear} ${label}`}
          aria-busy={state === 'loading'}
        >
          <Icon state={state} />
        </button>
      </div>
      <p className="audio-error" role="status">
        {state === 'failed' ? words.playFailed : ''}
      </p>
    </div>
  );
}
