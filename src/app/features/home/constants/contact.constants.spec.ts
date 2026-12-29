import { isValidEmail } from '../utils/contact.utils';
import { CONTACT } from './contact.constants';

/**
 * Tells whether a value is a string with some text once trimmed.
 *
 * @param value Value to check.
 */
function isFilled(value: unknown): boolean {
  return typeof value === 'string' && value.trim() !== '';
}

describe('CONTACT', () => {
  it('has a title and a text that are not empty once trimmed', () => {
    expect(isFilled(CONTACT.title) && isFilled(CONTACT.text)).toBe(true);
  });

  it('writes the email as text', () => {
    expect(typeof CONTACT.email).toBe('string');
  });

  it('uses a valid email when it is not empty once trimmed', () => {
    const email: string = CONTACT.email.trim();

    expect(email === '' || isValidEmail(email)).toBe(true);
  });
});
