import { StackColumn } from '../interfaces/stack-column.interface';
import { getVisibleStackColumns } from './stack.utils';

describe('getVisibleStackColumns', () => {
  it('drops bricks whose text is empty or only whitespace', () => {
    const columns: StackColumn[] = [
      {
        name: 'front',
        bricks: [
          { text: '', type: 'solid' },
          { text: 'TypeScript', type: 'solid' },
          { text: '   ', type: 'accent' },
          { text: '\t\n', type: 'hollow' },
        ],
      },
    ];

    expect(getVisibleStackColumns(columns)).toEqual([{ name: 'front', bricks: [{ text: 'TypeScript', type: 'solid' }] }]);
  });

  it('drops a column left without bricks, name included', () => {
    const columns: StackColumn[] = [
      { name: 'front', bricks: [{ text: 'TypeScript', type: 'solid' }] },
      { name: 'back', bricks: [{ text: ' ', type: 'hollow' }] },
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
          { text: 'Second', type: 'solid' },
          { text: '', type: 'solid' },
          { text: 'First', type: 'hollow' },
        ],
      },
      { name: 'a', bricks: [{ text: 'Only', type: 'accent' }] },
    ];

    expect(getVisibleStackColumns(columns)).toEqual([
      {
        name: 'b',
        bricks: [
          { text: 'Second', type: 'solid' },
          { text: 'First', type: 'hollow' },
        ],
      },
      { name: 'a', bricks: [{ text: 'Only', type: 'accent' }] },
    ]);
  });

  it('does not modify its input', () => {
    const columns: StackColumn[] = [
      {
        name: 'front',
        bricks: [
          { text: 'TypeScript', type: 'solid' },
          { text: ' ', type: 'hollow' },
        ],
      },
      { name: 'back', bricks: [{ text: '', type: 'hollow' }] },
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
          { text: ' ', type: 'solid', icon: 'html5' },
          { text: 'TypeScript', type: 'solid', icon: 'typescript' },
          { text: '[Runtime]', type: 'hollow' },
        ],
      },
      { name: 'back', bricks: [{ text: '', type: 'solid', icon: 'angular' }] },
    ];

    expect(getVisibleStackColumns(columns)).toEqual([
      {
        name: 'front',
        bricks: [
          { text: 'TypeScript', type: 'solid', icon: 'typescript' },
          { text: '[Runtime]', type: 'hollow' },
        ],
      },
    ]);
  });
});
