/**
 * The contact section as the author writes it; an empty or invalid `email` hides the actions.
 */
export interface Contact {
  readonly title: string;
  readonly text: string;
  readonly email: string;
}
