import { StackColumn } from '../interfaces/stack-column.interface';

/**
 * Stack columns shown below the stats, in display order. Column names must be unique and go without the slash.
 */
export const STACK_COLUMNS: readonly StackColumn[] = [
  {
    name: 'front',
    bricks: [
      { text: 'TypeScript', type: 'solid' },
      { text: 'JavaScript', type: 'solid' },
      { text: '[Framework]', type: 'hollow' },
    ],
  },
  {
    name: 'back',
    bricks: [
      { text: '[Runtime]', type: 'hollow' },
      { text: '[Base de datos]', type: 'hollow' },
      { text: '[Framework]', type: 'hollow' },
    ],
  },
  {
    name: 'móvil',
    bricks: [
      { text: 'Ionic', type: 'accent' },
      { text: 'Android · iOS', type: 'solid' },
    ],
  },
  {
    name: 'herramientas',
    bricks: [
      { text: 'Figma', type: 'solid' },
      { text: '[Despliegue]', type: 'hollow' },
    ],
  },
];
