import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-fraunces' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://odu.ax3media.net'),
  title: 'Odù — Learn Yorùbá',
  description:
    'Odù is the elegant way to learn Yorùbá — authentic voice, real tones, and thousands of lessons.',
  openGraph: {
    title: 'Odù — Learn Yorùbá',
    description: 'Authentic voice, real tones, thousands of lessons.',
    url: 'https://odu.ax3media.net',
    siteName: 'Odù',
    type: 'website',
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#0B0E18',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
