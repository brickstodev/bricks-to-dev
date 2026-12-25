import { StackBrick, StackColumn } from '../interfaces/stack-column.interface';

/**
 * Returns the stack columns that have something to show, without changing the input:
 * trims each column name, drops bricks whose text is empty or only whitespace, then columns left without bricks, keeping the order.
 * @param columns The stack columns as written in the data.
 * @returns New column objects with their trimmed name and their visible bricks only.
 */
export function getVisibleStackColumns(columns: readonly StackColumn[]): StackColumn[] {
  return columns
    .map((column: StackColumn) => ({ ...column, name: column.name.trim(), bricks: column.bricks.filter((brick: StackBrick) => brick.text.trim() !== '') }))
    .filter((column: StackColumn) => column.bricks.length > 0);
}
