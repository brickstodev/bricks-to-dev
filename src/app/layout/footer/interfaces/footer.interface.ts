/**
 * The footer texts as the author writes them: the two signature lines and the titles of its two columns,
 * already in upper case.
 */
export interface Footer {
  readonly tagline: string;
  readonly copyright: string;
  readonly webTitle: string;
  readonly socialTitle: string;
}
