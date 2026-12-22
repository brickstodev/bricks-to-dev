/**
 * A home page figure: the visible value, its label and the full sentence read by screen readers.
 */
export interface Stat {
  readonly value: string;
  readonly label: string;
  readonly screenReaderText: string;
}
