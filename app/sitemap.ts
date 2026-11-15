import type { MetadataRoute } from 'next';
import { LANGS } from './copy';
import { SITE_URL } from './site';

// Written once at build time: the site is a static export.
export const dynamic = 'force-static';

const url = (path: string) => `${SITE_URL}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  // The home page in each language, each listing all four as alternates.
  const languages = Object.fromEntries(LANGS.map((l) => [l.id, url(l.path)]));
  return [
    ...LANGS.map((l) => ({
      url: url(l.path),
      changeFrequency: 'monthly' as const,
      priority: 1,
      alternates: { languages },
    })),
    { url: url('/privacy'), changeFrequency: 'yearly', priority: 0.3 },
    { url: url('/delete-account'), changeFrequency: 'yearly', priority: 0.3 },
  ];
}
