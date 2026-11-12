import type { Metadata, Viewport } from 'next';
import { Inter, Literata } from 'next/font/google';
import './globals.css';

// Yorùbá needs three subsets, not two. The dotted vowels (ọ, ẹ) and the
// combining tone marks (U+0300, U+0301) sit in Google's "vietnamese" subset;
// ṣ is in latin-ext. Without all three the browser falls back to a system font
// for half a word and the tone mark no longer stacks over the under-dot.
// (next/font reads these calls at compile time, so the lists are written out.)
const literata = Literata({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  display: 'swap',
  variable: '--font-literata',
});
const inter = Inter({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  display: 'swap',
  variable: '--font-inter',
});

const description =
  'Odù is a Yorùbá course for Android that teaches the tones along with the words. Free to start on Google Play.';

export const metadata: Metadata = {
  metadataBase: new URL('https://odu.ax3media.net'),
  title: 'Odù: learn Yorùbá, tone by tone',
  description,
  openGraph: {
    title: 'Odù: learn Yorùbá, tone by tone',
    description,
    url: 'https://odu.ax3media.net',
    siteName: 'Odù',
    type: 'website',
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#0B1020',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${literata.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
