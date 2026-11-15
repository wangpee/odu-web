import type { Metadata, Viewport } from 'next';
import { Inter, Literata } from 'next/font/google';
import './globals.css';
import { SITE_URL } from './site';

// Yorùbá needs three subsets of each font. The dotted vowels (ọ, ẹ) and the
// combining tone marks (U+0300, U+0301) sit in Google's "vietnamese" subset;
// ṣ is in latin-ext. next/font writes an @font-face rule for every subset the
// family has, so all three are available and the browser fetches each one the
// moment a character needs it.
//
// `subsets` below only chooses which files are PRELOADED. The first screen
// needs Literata latin (the headline) and Literata vietnamese (ọkọ̀ on the
// card), and Inter latin for the text. Preloading the rest cost a first visit
// about 140 KB it did not use.
// (next/font reads these calls at compile time, so the lists are written out.)
const literata = Literata({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-literata',
});
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const title = 'Odù: learn Yorùbá, tone by tone';
const description =
  'Odù is a Yorùbá course for Android that teaches the tones along with the words. Free to start on Google Play.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: 'Odù',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Odù. In Yorùbá, the tone is the word: ọkọ̀ is a canoe, ọkọ a husband, ọkọ́ a hoe.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1020',
};

// Runs in <head>, before anything paints:
// 1. On /fr, /es and /pt, sets <html lang> to match. (The static HTML already
//    marks the page body with its language; see home.tsx.)
// 2. Remembers the language a visitor picks (any link with data-lang), and
//    sends a visitor who picked French, Spanish or Portuguese from / to their
//    page. Search engines keep no storage, so they always see / in English.
// Inline is allowed by the CSP (script-src 'unsafe-inline'). If storage is
// blocked, only step 2 is skipped.
const LANGUAGE_SCRIPT = `(function(){var p=location.pathname.match(/^\\/(fr|es|pt)(\\/|\\.html)?$/);if(p)document.documentElement.lang=p[1];try{var k='odu-lang',s=localStorage.getItem(k);if(location.pathname==='/'&&/^(fr|es|pt)$/.test(s||'')){location.replace('/'+s+location.hash);return}document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[data-lang]');if(a)localStorage.setItem(k,a.getAttribute('data-lang'))})}catch(e){}})()`;

// One root layout for every page, so the markup says lang="en".
// suppressHydrationWarning: the script above may have changed that attribute
// before React hydrates, and React would otherwise flag it.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${literata.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANGUAGE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
