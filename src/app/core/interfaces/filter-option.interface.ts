/**
 * A filter button as rendered: the id it emits, its visible label and whether it is the active one.
 */
export interface FilterOption<T extends string> {
  readonly id: T;
  readonly label: string;
  readonly pressed: boolean;
}
