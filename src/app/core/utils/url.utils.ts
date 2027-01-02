/**
 * Tells whether an address is empty, only spaces, internal (a single leading slash) or http(s).
 *
 * @param url The address to check.
 */
export function isValidUrl(url: string): boolean {
  const trimmed: string = url.trim();

  return trimmed === '' || /^\/(?!\/)/.test(trimmed) || /^https?:\/\/\S+$/.test(trimmed);
}

/**
 * Tells whether an address is empty, only spaces or http(s), so it can leave the site.
 *
 * @param url The address to check.
 */
export function isExternalUrl(url: string): boolean {
  const trimmed: string = url.trim();

  return trimmed === '' || /^https?:\/\/\S+$/.test(trimmed);
}
