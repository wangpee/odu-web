import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COPY, OTHER_LANGS, isLang } from '../copy';
import { HomePage } from '../home';
import { homeMeta } from '../meta';

// /fr, /es and /pt: the landing page in the other languages Odù teaches from.
// Built once each at build time; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return OTHER_LANGS.map((lang) => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? homeMeta(lang) : {};
}

export default async function LocalisedHome({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang) || lang === 'en') notFound();
  return <HomePage c={COPY[lang]} />;
}
