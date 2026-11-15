import { COPY, LANGS, homePath, type Copy } from './copy';
import { Emblem } from './emblem';
import { PLAY_URL } from './site';
import { APP_NAME } from './yoruba';

// The page is one long story, so the nav points at its chapters. Privacy lives
// in the footer, where people look for it. A phone has room for the questions,
// the store and the language menu.
// It lies over the top of the hero so the adire ground runs behind it unbroken.
//
// Plain anchors, not next/link: on a static export the router's prefetch asks
// for payload files a plain file host does not serve, and nothing here gains
// from client-side navigation.
export function SiteHeader({ c = COPY.en, onHome = true }: { c?: Copy; onHome?: boolean }) {
  const home = homePath(c.lang);
  // On the home page the chapter links scroll; elsewhere they go home first.
  const base = onHome ? '' : home;
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="shell flex h-20 items-center justify-between gap-4">
        <a href={home} className="flex min-h-11 items-center gap-3 rounded-control" aria-label={c.nav.home}>
          <Emblem size={26} />
          <span lang="yo" className="font-display text-2xl font-semibold tracking-[-0.01em] text-alabaster">
            {APP_NAME}
          </span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-5 text-sm sm:gap-8">
          <a href={`${base}#inside`} className="nav-link hidden md:inline-flex">
            {c.nav.inside}
          </a>
          <a href={`${base}#pro`} className="nav-link hidden md:inline-flex">
            {c.nav.pro}
          </a>
          <a href={`${base}#questions`} className="nav-link hidden sm:inline-flex">
            {c.nav.questions}
          </a>
          <a href={PLAY_URL} className="nav-link">
            {c.nav.play}
          </a>
          <LanguageMenu c={c} />
        </nav>
      </div>
    </header>
  );
}

/**
 * The language menu: a native <details> disclosure, so it opens with no script.
 * Each language is written in itself, never as a flag. The choice is
 * remembered by the small script in layout.tsx (data-lang).
 */
function LanguageMenu({ c }: { c: Copy }) {
  const current = LANGS.find((l) => l.id === c.lang)!;
  return (
    <details className="lang-menu">
      <summary className="nav-link" aria-label={`${c.nav.language}: ${current.native}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
          <g fill="none" stroke="currentColor" strokeWidth="1.3">
            <circle cx="8" cy="8" r="6.5" />
            <path d="M1.5 8h13M8 1.5c2 2 2.8 4.2 2.8 6.5S10 12.5 8 14.5C6 12.5 5.2 10.3 5.2 8S6 3.5 8 1.5z" />
          </g>
        </svg>
        <span className="uppercase">{c.lang}</span>
      </summary>
      <ul className="lang-menu-list">
        {LANGS.map((l) => (
          <li key={l.id}>
            <a
              href={homePath(l.id)}
              lang={l.id}
              hrefLang={l.id}
              data-lang={l.id}
              aria-current={l.id === c.lang ? 'page' : undefined}
            >
              {l.native}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
