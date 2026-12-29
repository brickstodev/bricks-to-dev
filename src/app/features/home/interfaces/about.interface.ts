/**
 * A step of the career path as the author writes it: role or training and its years.
 */
export interface AboutStage {
  readonly title: string;
  readonly years: string;
}

/**
 * A row of the "/ahora" card: what it is about and what it is right now.
 */
export interface NowItem {
  readonly label: string;
  readonly value: string;
}

/**
 * The "/ahora" card as the author writes it; `updated` is shown as written.
 */
export interface NowCard {
  readonly updated?: string;
  readonly items: readonly NowItem[];
}

/**
 * The "about me" section as the author writes it; `cvUrl` is empty while there is no CV.
 */
export interface About {
  readonly story: string;
  readonly stages: readonly AboutStage[];
  readonly now: NowCard;
  readonly cvUrl: string;
}

/**
 * The "/ahora" card already resolved for rendering: `updated` comes trimmed or `null`.
 */
export interface NowCardView {
  readonly updated: string | null;
  readonly items: readonly NowItem[];
}

/**
 * What the "about me" section renders, already resolved: the card is `null` without rows and `cvUrl` comes trimmed
 * or `null`.
 */
export interface AboutSection {
  readonly story: string;
  readonly stages: readonly AboutStage[];
  readonly now: NowCardView | null;
  readonly cvUrl: string | null;
}
