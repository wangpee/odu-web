import type { ReactNode } from 'react';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/**
 * The frame the privacy and delete-account pages share: the site header on an
 * ink band, the document on paper at a reading measure, and the site footer.
 * The legal text itself lives in each page and is not touched here.
 */
export function LegalShell({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="relative h-20 bg-ink">
        <SiteHeader onHome={false} />
      </div>
      <main className="paper-ground">
        <article className="doc">{children}</article>
      </main>
      <SiteFooter />
    </>
  );
}
