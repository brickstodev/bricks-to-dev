import { StackColumn } from '../interfaces/stack-column.interface';
import { getVisibleStackColumns } from './stack.utils';

describe('getVisibleStackColumns', () => {
  it('drops bricks whose text is empty or only whitespace', () => {
    const columns: StackColumn[] = [
      {
        name: 'front',
        bricks: [
          { text: '', type: 'first-tone' },
          { text: 'TypeScript', type: 'first-tone' },
          { text: '   ', type: 'second-tone' },
          { text: '\t\n', type: 'third-tone' },
        ],
      },
    ];

    expect(getVisibleStackColumns(columns)).toEqual([{ name: 'front', bricks: [{ text: 'TypeScript', type: 'first-tone' }] }]);
  });

  it('drops a column left without bricks, name included', () => {
    const columns: StackColumn[] = [
      { name: 'front', bricks: [{ text: 'TypeScript', type: 'first-tone' }] },
      { name: 'back', bricks: [{ text: ' ', type: 'third-tone' }] },
      { name: 'móvil', bricks: [] },
    ];

    const visible: StackColumn[] = getVisibleStackColumns(columns);

    expect(visible.map((column: StackColumn) => column.name)).toEqual(['front']);
  });

  it('keeps the order of columns and bricks', () => {
    const columns: StackColumn[] = [
      {
        name: 'b',
        bricks: [
          { text: 'Second', type: 'first-tone' },
          { text: '', type: 'first-tone' },
          { text: 'First', type: 'third-tone' },
        ],
      },
      { name: 'a', bricks: [{ text: 'Only', type: 'second-tone' }] },
    ];

    expect(getVisibleStackColumns(columns)).toEqual([
      {
        name: 'b',
        bricks: [
          { text: 'Second', type: 'first-tone' },
          { text: 'First', type: 'third-tone' },
        ],
      },
      { name: 'a', bricks: [{ text: 'Only', type: 'second-tone' }] },
    ]);
  });

  it('does not modify its input', () => {
    const columns: StackColumn[] = [
      {
        name: 'front',
        bricks: [
          { text: 'TypeScript', type: 'first-tone' },
          { text: ' ', type: 'third-tone' },
        ],
      },
      { name: 'back', bricks: [{ text: '', type: 'third-tone' }] },
    ];
    const snapshot: StackColumn[] = structuredClone(columns);

    getVisibleStackColumns(columns);

    expect(columns).toEqual(snapshot);
  });

  it('drops empty bricks even with an icon and keeps the icon of the rest', () => {
    const columns: StackColumn[] = [
      {
        name: 'front',
        bricks: [
          { text: ' ', type: 'first-tone', icon: 'html5' },
          { text: 'TypeScript', type: 'first-tone', icon: 'typescript' },
          { text: '[Runtime]', type: 'third-tone' },
        ],
      },
      { name: 'back', bricks: [{ text: '', type: 'first-tone', icon: 'angular' }] },
    ];

    expect(getVisibleStackColumns(columns)).toEqual([
      {
        name: 'front',
        bricks: [
          { text: 'TypeScript', type: 'first-tone', icon: 'typescript' },
          { text: '[Runtime]', type: 'third-tone' },
        ],
      },
    ]);
  });

  it('returns an empty name when the name is only spaces or tabs', () => {
    const columns: StackColumn[] = [
      { name: '   ', bricks: [{ text: 'TypeScript', type: 'first-tone' }] },
      { name: '\t \t', bricks: [{ text: 'Node', type: 'second-tone' }] },
    ];

    expect(getVisibleStackColumns(columns).map((column: StackColumn) => column.name)).toEqual(['', '']);
  });

  it('trims the spaces around a name', () => {
    const columns: StackColumn[] = [{ name: '  front\t', bricks: [{ text: 'TypeScript', type: 'first-tone' }] }];

    expect(getVisibleStackColumns(columns)[0].name).toBe('front');
  });

  it('does not modify the names of its input', () => {
    const columns: StackColumn[] = [
      { name: '  front ', bricks: [{ text: 'TypeScript', type: 'first-tone' }] },
      { name: '\t', bricks: [{ text: 'Node', type: 'second-tone' }] },
    ];
    const snapshot: StackColumn[] = structuredClone(columns);

    getVisibleStackColumns(columns);

    expect(columns).toEqual(snapshot);
  });
});
