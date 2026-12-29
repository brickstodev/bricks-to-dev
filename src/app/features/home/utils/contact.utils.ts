const EMAIL_MAX_LENGTH = 254;

const VISIBLE_ASCII = /^[!-~]+$/;

const EMAIL_PART = /^[^?&#%,.@]+(?:\.[^?&#%,.@]+)*$/;

/**
 * Checks the email rule once trimmed: at most 254 visible ASCII characters and exactly one "@", with a local part and a
 * domain free of `? & # % ,` and of leading, trailing or consecutive dots, and a domain with at least one dot.
 *
 * @param email The email as the author writes it.
 * @returns Whether the email is valid; empty or only spaces is not.
 */
export function isValidEmail(email: string): boolean {
  const trimmed: string = email.trim();
  const parts: string[] = trimmed.split('@');

  return trimmed.length <= EMAIL_MAX_LENGTH && VISIBLE_ASCII.test(trimmed) && parts.length === 2 && parts.every((part: string) => EMAIL_PART.test(part)) && parts[1].includes('.');
}

/**
 * Resolves the contact email to show.
 *
 * @param email The email as the author writes it.
 * @returns The trimmed email when it is valid, otherwise `null`.
 */
export function getContactEmail(email: string): string | null {
  return isValidEmail(email) ? email.trim() : null;
}
