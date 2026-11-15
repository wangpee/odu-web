import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { pt } from './pt';
import type { Copy, Lang } from './types';

export const COPY: Record<Lang, Copy> = { en, fr, es, pt };

export * from './types';
