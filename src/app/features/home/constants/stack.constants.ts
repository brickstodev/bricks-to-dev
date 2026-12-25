import { StackColumn } from '../interfaces/stack-column.interface';
import { StackIcon } from '../types/stack-icon.types';

/**
 * Stack columns shown below the stats, in display order. Column names must be unique and go without the slash.
 */
export const STACK_COLUMNS: readonly StackColumn[] = [
  {
    name: 'front',
    bricks: [
      { text: 'HTML', type: 'solid', icon: 'html5' },
      { text: 'CSS - SCSS', type: 'solid', icon: 'sass' },
      { text: 'JavaScript', type: 'solid', icon: 'javascript' },
      { text: 'TypeScript', type: 'solid', icon: 'typescript' },
      { text: 'Angular', type: 'solid', icon: 'angular' },
      { text: 'Tailwind', type: 'solid', icon: 'tailwindcss' },
      { text: 'RxJs', type: 'solid', icon: 'reactivex' },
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

/**
 * Path of the SVG of each stack icon, served from public/icons/tech/.
 */
export const STACK_ICON_PATHS: Readonly<Record<StackIcon, string>> = {
  html5: '/icons/tech/html5.svg',
  sass: '/icons/tech/sass.svg',
  javascript: '/icons/tech/javascript.svg',
  typescript: '/icons/tech/typescript.svg',
  angular: '/icons/tech/angular.svg',
  tailwindcss: '/icons/tech/tailwindcss.svg',
  reactivex: '/icons/tech/reactivex.svg',
};
