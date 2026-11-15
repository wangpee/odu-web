import type { ReactNode } from 'react';

/**
 * The languages the site is written in: the same four Odù teaches Yorùbá from
 * (odu/src/i18n/langs.ts). English lives at /, the others at /fr, /es and /pt.
 */
export type Lang = 'en' | 'fr' | 'es' | 'pt';

export const LANGS: { id: Lang; native: string; path: string; locale: string }[] = [
  { id: 'en', native: 'English', path: '/', locale: 'en_GB' },
  { id: 'fr', native: 'Français', path: '/fr', locale: 'fr_FR' },
  { id: 'es', native: 'Español', path: '/es', locale: 'es_419' },
  { id: 'pt', native: 'Português', path: '/pt', locale: 'pt_BR' },
];

export const OTHER_LANGS = ['fr', 'es', 'pt'] as const;

export const isLang = (v: unknown): v is Lang => v === 'en' || v === 'fr' || v === 'es' || v === 'pt';

export const homePath = (lang: Lang) => LANGS.find((l) => l.id === lang)!.path;

/** The words the browser-side pieces need: plain strings, so they can cross into client components. */
export type ClientCopy = {
  playAlt: string;
  iosTitle: string;
  iosBody: string;
  share: string;
  shareLink: string;
  copied: string;
  copyThis: string;
  shareTitle: string;
  shareText: string;
  getApp: string;
  androidOnlyShort: string;
  freeToStart: string;
  hear: string;
  stop: string;
  playFailed: string;
};

export type Copy = {
  lang: Lang;
  /** "Yorùbá" as this language writes it in running text (Portuguese says iorubá). */
  language: string;
  meta: { title: string; description: string };
  nav: { home: string; inside: string; pro: string; questions: string; play: string; language: string };
  hero: {
    eyebrow: string;
    title: string;
    body: ReactNode;
    free: ReactNode;
    listing: string;
    androidOnly: string;
  };
  toneCard: { label: string; footer: string; meanings: [string, string, string]; pitch: Record<'high' | 'mid' | 'low', string> };
  words: {
    eyebrow: string;
    title: string;
    body: string;
    tap: string;
    /** Meanings of EVERYDAY_WORDS, in order, and the unit each is taught in. */
    meanings: string[];
    units: string[];
  };
  languages: { eyebrow: string; title: string; body: string; lines: Record<Lang, string>; note: string };
  inside: {
    eyebrow: string;
    title: string;
    note: string;
    /** lessons, alphabet, tones, games, story: label, alt text, body. */
    parts: { label: string; alt: string; body: ReactNode }[];
  };
  habit: { eyebrow: string; title: string; body: string; facts: [string, ReactNode][]; homeAlt: string };
  pro: {
    eyebrow: string;
    title: string;
    body: string;
    seeOnPlay: string;
    free: string;
    freeItems: ReactNode[];
    proItems: ReactNode[];
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: ReactNode }[] };
  closing: { body: string; androidOnly: string };
  footer: {
    tagline: string;
    privacy: string;
    deleteAccount: string;
    contact: string;
    /** Under the links on a translated page: the policy pages are in English. */
    legalNote?: string;
    product: (year: number) => ReactNode;
  };
  client: ClientCopy;
};
