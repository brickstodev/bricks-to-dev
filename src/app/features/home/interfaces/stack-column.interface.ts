/**
 * A stack brick: its visible text (placeholders keep their brackets) and its visual type.
 */
export interface StackBrick {
  readonly text: string;
  readonly type: 'solid' | 'accent' | 'hollow';
}

/**
 * A stack column: its name without the trailing slash and its bricks in display order.
 */
export interface StackColumn {
  readonly name: string;
  readonly bricks: readonly StackBrick[];
}
