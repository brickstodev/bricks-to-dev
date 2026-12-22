import { Stat } from '../interfaces/stat.interface';
import { STATS } from './stats.constants';

describe('STATS', () => {
  it('lists "5+" years building software, "5+" years administering Linux and "7" apps in that order with their exact labels and screen reader texts', () => {
    const expected: readonly Stat[] = [
      { value: '5+', label: 'años construyendo software', screenReaderText: 'más de 5 años construyendo software' },
      { value: '5+', label: 'años administrando sistemas Linux', screenReaderText: 'más de 5 años administrando sistemas Linux' },
      { value: '7', label: 'apps en producción', screenReaderText: '7 apps en producción' },
    ];

    expect(STATS).toEqual(expected);
  });

  it('ends each screen reader text with its label and includes the digits of its value', () => {
    for (const stat of STATS) {
      const digits: string = stat.value.replace(/\D/g, '');

      expect(stat.screenReaderText.endsWith(stat.label)).toBe(true);
      expect(digits).not.toBe('');
      expect(stat.screenReaderText).toContain(digits);
    }
  });
});
