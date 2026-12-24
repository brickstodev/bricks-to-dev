import { StackBrick, StackColumn } from '../interfaces/stack-column.interface';
import { STACK_COLUMNS } from './stack.constants';

describe('STACK_COLUMNS', () => {
  it('has at least one column', () => {
    expect(STACK_COLUMNS.length).toBeGreaterThan(0);
  });

  it('uses non-empty, unique column names without a slash', () => {
    const names: string[] = STACK_COLUMNS.map((column: StackColumn) => column.name);

    expect(names.every((name: string) => name.trim() !== '')).toBe(true);
    expect(names.some((name: string) => name.includes('/'))).toBe(false);
    expect(new Set(names).size).toBe(names.length);
  });

  it('gives every brick a solid, accent or hollow type', () => {
    const types: string[] = STACK_COLUMNS.flatMap((column: StackColumn) => column.bricks.map((brick: StackBrick) => brick.type));

    expect(types.every((type: string) => ['solid', 'accent', 'hollow'].includes(type))).toBe(true);
  });
});
