import { COPY, type Copy } from './copy';
import { Emblem } from './emblem';
import { CONTACT_EMAIL } from './site';
import { APP_NAME } from './yoruba';

// Plain anchors for the same reason as the header: no router prefetch on a
// static file host. The policy pages are English only, and their URLs never
// change (the Play Console links to them).
export function SiteFooter({ c = COPY.en }: { c?: Copy }) {
  const english = c.lang === 'en';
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
          <p className="mt-3 text-base text-muted">{c.footer.tagline}</p>
        </div>

        <nav aria-label="Footer" className="col-span-12 lg:col-span-5 lg:col-start-8">
          <ul className="flex flex-col text-base sm:flex-row sm:flex-wrap sm:gap-x-8">
            <li>
              <a href="/privacy" className="nav-link" hrefLang={english ? undefined : 'en'}>
                {c.footer.privacy}
              </a>
            </li>
            <li>
              <a href="/delete-account" className="nav-link" hrefLang={english ? undefined : 'en'}>
                {c.footer.deleteAccount}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="nav-link">
                {c.footer.contact}
              </a>
            </li>
          </ul>
          {c.footer.legalNote ? <p className="mt-3 text-sm text-muted">{c.footer.legalNote}</p> : null}
        </nav>

        <p className="col-span-12 text-sm text-muted">{c.footer.product(new Date().getFullYear())}</p>
      </div>
    </footer>
  );
}
