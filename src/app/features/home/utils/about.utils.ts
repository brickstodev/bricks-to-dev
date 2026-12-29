import { About, AboutSection } from '../interfaces/about.interface';

/**
 * Resolves the "about me" section without changing the input: story and stages as written, the card as `null`
 * without rows and otherwise with its rows and the date trimmed or `null`, and the CV address trimmed or `null`.
 *
 * @param about The section as the author writes it.
 * @returns The resolved section.
 */
export function getAboutSection(about: About): AboutSection {
  return {
    story: about.story,
    stages: about.stages,
    now: about.now.items.length ? { updated: about.now.updated?.trim() || null, items: about.now.items } : null,
    cvUrl: about.cvUrl.trim() || null,
  };
}
