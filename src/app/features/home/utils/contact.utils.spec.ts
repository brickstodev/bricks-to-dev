import { getContactEmail, isValidEmail } from './contact.utils';

const EMAIL_254: string = 'a'.repeat(242) + '@example.com';
const EMAIL_255: string = 'a'.repeat(243) + '@example.com';

describe('isValidEmail', () => {
  it('builds the long test emails with 254 and 255 characters', () => {
    expect(EMAIL_254.length).toBe(254);
    expect(EMAIL_255.length).toBe(255);
  });

  it.each(['ana@example.com', 'ana.lopez@mail.example.com', '  ana@example.com  ', EMAIL_254])('accepts %s', (email: string) => {
    expect(isValidEmail(email)).toBe(true);
  });

  it.each([
    ['empty', ''],
    ['only spaces', '   '],
    ['without @', 'ana.example.com'],
    ['with two @', 'ana@mail@example.com'],
    ['without local part', '@example.com'],
    ['without domain', 'ana@'],
    ['a domain without a dot', 'ana@example'],
    ['a leading dot in the local part', '.ana@example.com'],
    ['a trailing dot in the local part', 'ana.@example.com'],
    ['consecutive dots in the local part', 'ana..lopez@example.com'],
    ['a leading dot in the domain', 'ana@.example.com'],
    ['a trailing dot in the domain', 'ana@example.com.'],
    ['consecutive dots in the domain', 'ana@example..com'],
    ['an inner space', 'ana lopez@example.com'],
    ['a non-ASCII character', 'añá@example.com'],
    ['255 characters', EMAIL_255],
  ])('rejects %s', (_: string, email: string) => {
    expect(isValidEmail(email)).toBe(false);
  });

  it.each(['?', '&', '#', '%', ','])('rejects %s in the local part and in the domain', (char: string) => {
    expect(isValidEmail(`ana${char}lopez@example.com`)).toBe(false);
    expect(isValidEmail(`ana@exa${char}mple.com`)).toBe(false);
  });
});

describe('getContactEmail', () => {
  it('returns the trimmed email when it is valid', () => {
    expect(getContactEmail('  ana@example.com  ')).toBe('ana@example.com');
  });

  it.each(['', '   ', 'ana@example'])('returns null for %j', (email: string) => {
    expect(getContactEmail(email)).toBeNull();
  });
});
