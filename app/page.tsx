import { COPY } from './copy';
import { HomePage } from './home';
import { homeMeta } from './meta';

// English, at /. The other languages are app/[lang]/page.tsx.
export const metadata = homeMeta('en');

export default function Home() {
  return <HomePage c={COPY.en} />;
}
