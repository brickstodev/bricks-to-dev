/**
 * The footer texts as the author writes them: the two signature lines, the titles of its three columns, already in
 * upper case, and the labels and addresses of the "more" links; the contact one is a fragment of the home page and
 * an empty RSS address hides its link.
 */
export interface Footer {
  readonly tagline: string;
  readonly copyright: string;
  readonly webTitle: string;
  readonly moreTitle: string;
  readonly socialTitle: string;
  readonly contactLabel: string;
  readonly contactFragment: string;
  readonly rssLabel: string;
  readonly rssUrl: string;
  readonly cvLabel: string;
}

/**
 * A link of the "more" column, already resolved: its kind, which picks how it navigates, its label and its trimmed
 * address (the fragment for the contact one).
 */
export interface FooterMoreLink {
  readonly kind: 'contact' | 'rss' | 'cv';
  readonly label: string;
  readonly url: string;
}
