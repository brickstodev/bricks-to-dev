import { Stat } from '../interfaces/stat.interface';

/**
 * Figures shown below the hero, in display order. Edit the value and its screen reader text together.
 */
export const STATS: readonly Stat[] = [
  { value: '5+', label: 'años construyendo software', screenReaderText: 'más de 5 años construyendo software' },
  { value: '5+', label: 'años administrando sistemas Linux', screenReaderText: 'más de 5 años administrando sistemas Linux' },
  { value: '7', label: 'apps en producción', screenReaderText: '7 apps en producción' },
];
