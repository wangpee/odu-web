import type { ReactNode } from 'react';

/** A Yorùbá word inside text in another language. */
export function Yo({ children }: { children: ReactNode }) {
  return <span lang="yo">{children}</span>;
}
