import { StackBrick, StackColumn } from '../interfaces/stack-column.interface';
import { StackIcon } from '../types/stack-icon.types';
import { STACK_COLUMNS, STACK_ICON_PATHS } from './stack.constants';

describe('STACK_COLUMNS', () => {
  it('has at least one column', () => {
    expect(STACK_COLUMNS.length).toBeGreaterThan(0);
  });

  it('uses column names without a slash, unique once trimmed when not empty', () => {
    const names: string[] = STACK_COLUMNS.map((column: StackColumn) => column.name);
    const filled: string[] = names.map((name: string) => name.trim()).filter((name: string) => name !== '');

    expect(names.some((name: string) => name.includes('/'))).toBe(false);
    expect(new Set(filled).size).toBe(filled.length);
  });

  it('gives every brick one of the five tone types', () => {
    const types: string[] = STACK_COLUMNS.flatMap((column: StackColumn) => column.bricks.map((brick: StackBrick) => brick.type));

    expect(types.every((type: string) => ['first-tone', 'second-tone', 'third-tone', 'fourth-tone', 'fifth-tone'].includes(type))).toBe(true);
  });

  it('uses only icons that have a path in STACK_ICON_PATHS', () => {
    const icons: StackIcon[] = STACK_COLUMNS.flatMap((column: StackColumn) => column.bricks.flatMap((brick: StackBrick) => (brick.icon ? [brick.icon] : [])));

    expect(icons.every((icon: StackIcon) => Object.hasOwn(STACK_ICON_PATHS, icon))).toBe(true);
  });
});

describe('STACK_ICON_PATHS', () => {
  it('points every slug to its SVG under /icons/tech/', () => {
    const entries: [string, string][] = Object.entries(STACK_ICON_PATHS);

    expect(entries.length).toBeGreaterThan(0);
    expect(entries.every(([slug, path]: [string, string]) => path === `/icons/tech/${slug}.svg`)).toBe(true);
  });
});
