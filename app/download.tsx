'use client';

import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { ClientCopy } from './copy/types';
import { Emblem } from './emblem';
import { PlayBadge } from './play-badge';
import { SITE_URL } from './site';
import { APP_NAME } from './yoruba';

// iPadOS reports itself as a Mac, so a touch-screen "Mac" counts as well.
function detectIos(): boolean {
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

const subscribe = () => () => {};

/**
 * True on an iPhone or iPad. The server render and the first client render both
 * say false (the page is static HTML and cannot know), then React re-renders
 * with the real answer, so there is no hydration mismatch.
 */
export function useIsIos(): boolean {
  return useSyncExternalStore(subscribe, detectIos, () => false);
}

type Shared = 'idle' | 'copied' | 'manual';

/** The page the visitor is on, so a shared link opens in the same language. */
function pageUrl(): string {
  return `${SITE_URL}${window.location.pathname === '/' ? '' : window.location.pathname}`;
}

/** Opens the share sheet; where there is none, copies the link instead. */
export function ShareButton({ words, compact = false }: { words: ClientCopy; compact?: boolean }) {
  const [shared, setShared] = useState<Shared>('idle');

  async function share() {
    const url = pageUrl();
    const data = { title: words.shareTitle, text: words.shareText, url };
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(data);
      } catch {
        // Closing the share sheet rejects; nothing to tell the visitor.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setShared('copied');
    } catch {
      setShared('manual');
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-2">
      <button type="button" onClick={share} className={compact ? 'share-button share-button-compact' : 'share-button'}>
        {compact ? words.share : words.shareLink}
      </button>
      <span role="status" className="text-sm text-muted empty:hidden">
        {shared === 'copied'
          ? words.copied
          : shared === 'manual'
            ? `${words.copyThis} ${pageUrl().replace('https://', '')}`
            : ''}
      </span>
    </span>
  );
}

/**
 * The download action. Google's badge everywhere except on an iPhone or iPad,
 * where there is nothing to download: there the visitor gets a plain statement
 * and a way to send the page to an Android phone.
 */
export function DownloadAction({ words }: { words: ClientCopy }) {
  const ios = useIsIos();
  if (!ios) return <PlayBadge alt={words.playAlt} />;
  return (
    <div className="ios-notice">
      <p className="text-balance font-display text-xl font-semibold leading-tight text-alabaster sm:text-2xl">
        {words.iosTitle}
      </p>
      <p className="mt-2 text-base text-muted">{words.iosBody}</p>
      <div className="mt-5">
        <ShareButton words={words} />
      </div>
    </div>
  );
}

/** Content that only makes sense where the app can be installed. */
export function HideOnIos({ children }: { children: ReactNode }) {
  return useIsIos() ? null : <>{children}</>;
}

/**
 * Phone-only bar that slides up once the hero has scrolled away and steps aside
 * again when the closing section, which has its own badge, is on screen.
 */
export function StickyDownload({
  heroId,
  closingId,
  words,
}: {
  heroId: string;
  closingId: string;
  words: ClientCopy;
}) {
  const ios = useIsIos();
  const [pastHero, setPastHero] = useState(false);
  const [atClosing, setAtClosing] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const closing = document.getElementById(closingId);
    if (!hero || !closing) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setPastHero(!entry.isIntersecting);
        else setAtClosing(entry.isIntersecting);
      }
    });
    observer.observe(hero);
    observer.observe(closing);
    return () => observer.disconnect();
  }, [heroId, closingId]);

  const shown = pastHero && !atClosing;
  return (
    <div className="sticky-download" data-shown={shown} inert={!shown} aria-label={words.getApp} role="region">
      <div className="flex min-w-0 items-center gap-3">
        <Emblem size={20} />
        <p className="min-w-0 text-sm leading-tight text-alabaster">
          <span lang="yo" className="font-display text-base font-semibold">
            {APP_NAME}
          </span>
          <span className="block text-muted">{ios ? words.androidOnlyShort : words.freeToStart}</span>
        </p>
      </div>
      {ios ? <ShareButton words={words} compact /> : <PlayBadge alt={words.playAlt} height={64} flush />}
    </div>
  );
}
