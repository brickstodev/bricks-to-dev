/**
 * A link to a page of the site: its visible text, its route and whether the footer shows it too.
 */
export interface NavLink {
  readonly label: string;
  readonly path: string;
  readonly inFooter: boolean;
}
