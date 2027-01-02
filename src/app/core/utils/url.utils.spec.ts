import { isExternalUrl, isValidUrl } from './url.utils';

describe('isValidUrl', () => {
  it('accepts empty, internal and http(s) addresses and rejects the rest', () => {
    expect(['', '   ', '/projects', ' /blog/post ', 'https://example.com', 'http://example.com/a'].every(isValidUrl)).toBe(true);
    expect(['//example.com', 'projects', 'ftp://example.com', 'javascript:alert(1)', 'https://'].some(isValidUrl)).toBe(false);
  });
});

describe('isExternalUrl', () => {
  it('accepts empty and http(s) addresses and rejects internal and other ones', () => {
    expect(['', '   ', 'https://example.com', ' http://example.com/a '].every(isExternalUrl)).toBe(true);
    expect(['/projects', '//example.com', 'example.com', 'ftp://example.com', 'javascript:alert(1)', 'https://'].some(isExternalUrl)).toBe(false);
  });
});
