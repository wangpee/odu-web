import Link from 'next/link';
import { Emblem } from './emblem';
import { PLAY_URL } from './site';
import { APP_NAME } from './yoruba';

export function SiteHeader() {
  return (
    <header className="relative z-10">
      <div className="shell flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 rounded-control" aria-label={`${APP_NAME} home`}>
          <Emblem size={26} />
          <span lang="yo" className="font-display text-2xl font-semibold tracking-[-0.01em] text-alabaster">
            {APP_NAME}
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-6 text-sm sm:gap-8">
          <Link href="/privacy" className="nav-link">
            Privacy
          </Link>
          <a href={PLAY_URL} className="nav-link">
            Google Play
          </a>
        </nav>
      </div>
    </header>
  );
}
