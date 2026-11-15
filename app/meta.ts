import type { Metadata } from 'next';
import { COPY, LANGS, type Lang } from './copy';
import { PLAY_URL, SITE_URL, STUDIO_URL } from './site';

/**
 * Title, description, canonical URL and share cards for a sub-page. Without
 * this a sub-page would inherit the home page's card title and URL.
 */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Odù',
      type: 'website',
      locale: 'en_GB',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Odù, a Yorùbá course for Android.' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  };
}

/** Every language of the home page, for hreflang links (head and sitemap). */
export const HOME_ALTERNATES: Record<string, string> = {
  ...Object.fromEntries(LANGS.map((l) => [l.id, l.path])),
  'x-default': '/',
};

/**
 * Title, description, canonical, hreflang alternates and share card for the
 * home page in one language. Each language is its own canonical page.
 */
export function homeMeta(lang: Lang): Metadata {
  const { title, description } = COPY[lang].meta;
  const { path, locale } = LANGS.find((l) => l.id === lang)!;
  return {
    title,
    description,
    alternates: { canonical: path, languages: HOME_ALTERNATES },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Odù',
      type: 'website',
      locale,
      alternateLocale: LANGS.filter((l) => l.id !== lang).map((l) => l.locale),
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: 'Odù. In Yorùbá, the tone is the word: ọkọ̀ is a canoe, ọkọ a husband, ọkọ́ a hoe.',
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  };
}

/**
 * Structured data for the home page. No rating or review fields: we do not
 * publish numbers we cannot show. The offer says what is true, that the app
 * costs nothing to download; the Pro subscription is priced in Google Play and
 * is not quoted here. (Schema.org wants a currency with a price; USD is used
 * for the zero because a zero is the same in any currency.)
 */
export const APP_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Odù',
  alternateName: 'Odù: Learn Yorùbá',
  description:
    'A Yorùbá course for Android that teaches the tones along with the words: 34 themed units, the alphabet, a tone course, games and stories.',
  url: SITE_URL,
  image: `${SITE_URL}/og.png`,
  operatingSystem: 'Android',
  applicationCategory: 'EducationalApplication',
  // The languages the app teaches from, and Yorùbá, the one it teaches.
  inLanguage: ['en', 'fr', 'es', 'pt', 'yo'],
  installUrl: PLAY_URL,
  downloadUrl: PLAY_URL,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: PLAY_URL },
  publisher: { '@type': 'Organization', name: 'AX3 Media', url: STUDIO_URL },
};
