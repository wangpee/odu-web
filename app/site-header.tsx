import Link from 'next/link';
import { Emblem } from './emblem';
import { PLAY_URL } from './site';
import { APP_NAME } from './yoruba';

// The page is one long story, so the nav points at its chapters. Privacy lives
// in the footer, where people look for it. A phone has room for two links: the
// questions (what most people want before installing) and the store.
// It lies over the top of the hero so the adire ground runs behind it unbroken.
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="shell flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 rounded-control" aria-label={`${APP_NAME} home`}>
          <Emblem size={26} />
          <span lang="yo" className="font-display text-2xl font-semibold tracking-[-0.01em] text-alabaster">
            {APP_NAME}
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-6 text-sm sm:gap-8">
          <a href="#inside" className="nav-link hidden sm:inline-flex">
            What is inside
          </a>
          <a href="#pro" className="nav-link hidden sm:inline-flex">
            Free and Pro
          </a>
          <a href="#questions" className="nav-link">
            Questions
          </a>
          <a href={PLAY_URL} className="nav-link">
            Google Play
          </a>
        </nav>
      </div>
    </header>
  );
}
