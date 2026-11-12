import { Emblem } from './emblem';
import { CONTACT_EMAIL, STUDIO_URL } from './site';
import { APP_NAME, LANGUAGE } from './yoruba';

// Plain anchors for the same reason as the header: no router prefetch on a
// static file host.
export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-10 py-12 lg:py-16">
        <div className="col-span-12 lg:col-span-6">
          <div className="flex items-center gap-3">
            <Emblem size={22} />
            <span lang="yo" className="font-display text-xl font-semibold text-alabaster">
              {APP_NAME}
            </span>
          </div>
          <p className="mt-3 text-base text-muted">Learn {LANGUAGE}, tone by tone.</p>
        </div>

        <nav aria-label="Footer" className="col-span-12 lg:col-span-5 lg:col-start-8">
          <ul className="flex flex-col text-base sm:flex-row sm:gap-8">
            <li>
              <a href="/privacy" className="nav-link">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/delete-account" className="nav-link">
                Delete account
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="nav-link">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <p className="col-span-12 text-sm text-muted">
          © {new Date().getFullYear()} {APP_NAME}, an{' '}
          <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="text-link">
            AX3 Media
          </a>{' '}
          product.
        </p>
      </div>
    </footer>
  );
}
