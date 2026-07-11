import Link from 'next/link';
import { Emblem } from './emblem';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.odu001.app';

const FEATURES = [
  { ic: '🔊', h: 'Authentic voice', p: 'Every lesson word spoken in real Yorùbá, with correct tones.' },
  { ic: '📚', h: 'Thousands of lessons', p: '34 themed units, from greetings to the market — years of learning.' },
  { ic: '🔤', h: 'The alphabet', p: 'Master the Àbídí — all 25 letters and their true sounds.' },
  { ic: '🔥', h: 'A daily habit', p: 'Streaks, stories and a fresh challenge every single day.' },
];

export default function Home() {
  return (
    <>
      <div className="container">
        <nav className="nav">
          <div className="brandmark">
            <Emblem size={34} />
            <span className="name serif">Odù</span>
          </div>
          <div className="nav-links">
            <Link href="/privacy">Privacy</Link>
          </div>
        </nav>

        <header className="hero">
          <Emblem size={92} />
          <h1 className="serif">Odù</h1>
          <p className="tag serif">Learn to speak Yorùbá — beautifully.</p>
          <p className="sub">
            Authentic voice, real tones, and thousands of lessons. The elegant way into one of
            the world&apos;s great living languages.
          </p>
          <div className="cta-row">
            <a className="btn" href={PLAY_URL}>Get it on Google Play</a>
            <span className="btn ghost soon">iPhone — coming soon</span>
          </div>
          <p className="free-note">Free to start · Odù Pro unlocks the full course &amp; alphabet</p>
        </header>

        <section id="features" className="features">
          {FEATURES.map((f) => (
            <div className="card" key={f.h}>
              <div className="ic">{f.ic}</div>
              <h3>{f.h}</h3>
              <p>{f.p}</p>
            </div>
          ))}
        </section>

        <section className="strip">
          <h2 className="serif">Ẹ kú àfọ̀wọ́kọ̀ — happy learning</h2>
          <p>Join thousands discovering the language of the Yorùbá people.</p>
          <div className="cta-row">
            <a className="btn" href={PLAY_URL}>Download Odù</a>
          </div>
          <p className="free-note">On Android today · iPhone version coming soon</p>
        </section>
      </div>

      <footer>
        <div className="container foot-row">
          <div>
            © {new Date().getFullYear()} Odù · an{' '}
            <a href="https://www.ax3media.net" target="_blank" rel="noopener noreferrer">Ax3 Media</a> project
          </div>
          <div className="foot-links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/delete-account">Delete account</Link>
            <a href="mailto:peejay4mi@gmail.com">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
