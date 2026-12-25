import { Stat } from '../interfaces/stat.interface';
import { STATS } from './stats.constants';

describe('STATS', () => {
  it('has at least one figure', () => {
    expect(STATS.length).toBeGreaterThan(0);
  });

  it('gives every figure a non-empty value, label and screen reader text', () => {
    expect(STATS.every((stat: Stat) => [stat.value, stat.label, stat.screenReaderText].every((text: string) => text.trim() !== ''))).toBe(true);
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
