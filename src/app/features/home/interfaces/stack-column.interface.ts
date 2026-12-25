import { StackIcon } from '../types/stack-icon.types';

/**
 * A stack brick: its visible text (placeholders keep their brackets), its visual type and an optional decorative icon.
 */
export interface StackBrick {
  readonly text: string;
  readonly type: 'first-tone' | 'second-tone' | 'third-tone' | 'fourth-tone' | 'fifth-tone';
  readonly icon?: StackIcon;
}

/**
 * A stack column: its name without the trailing slash and its bricks in display order.
 */
export interface StackColumn {
  readonly name: string;
  readonly bricks: readonly StackBrick[];
}
