import { StackColumn } from '../interfaces/stack-column.interface';
import { StackIcon } from '../types/stack-icon.types';

/**
 * Stack columns shown below the stats, in display order. Column names must be unique and go without the slash.
 */
export const STACK_COLUMNS: readonly StackColumn[] = [
  {
    name: 'front',
    bricks: [
      { text: 'HTML', type: 'first-tone', icon: 'html5' },
      { text: 'CSS - SCSS', type: 'fourth-tone', icon: 'sass' },
      { text: 'JavaScript', type: 'first-tone', icon: 'javascript' },
      { text: 'TypeScript', type: 'fifth-tone', icon: 'typescript' },
      { text: 'Angular', type: 'third-tone', icon: 'angular' },
      { text: 'Tailwind', type: 'second-tone', icon: 'tailwindcss' },
      { text: 'RxJs', type: 'fifth-tone', icon: 'reactivex' },
    ],
  },
  {
    name: 'back',
    bricks: [
      { text: 'NodeJS', type: 'second-tone', icon: 'nodedotjs' },
      { text: 'TypeScript', type: 'first-tone', icon: 'typescript' },
      { text: 'NestJS', type: 'third-tone', icon: 'nestjs' },
      { text: 'MongoDB', type: 'second-tone', icon: 'mongodb' },
      { text: 'SQL', type: 'first-tone', icon: 'postgresql' },
    ],
  },
  {
    name: 'móvil',
    bricks: [
      { text: 'Ionic', type: 'fifth-tone', icon: 'ionic' },
      { text: 'Capacitor', type: 'third-tone', icon: 'capacitor' },
      { text: 'Android', type: 'first-tone', icon: 'android' },
      { text: 'iOS', type: 'fourth-tone', icon: 'apple' },
    ],
  },
  {
    name: 'administración de sistemas',
    bricks: [
      { text: 'Linux', type: 'second-tone', icon: 'linux' },
      { text: 'Windows', type: 'first-tone', icon: 'windows' },
      { text: 'VMs', type: 'third-tone', icon: 'proxmox' },
    ],
  },
  {
    name: 'herramientas',
    bricks: [
      { text: 'Figma', type: 'second-tone' },
      { text: '[Despliegue]', type: 'first-tone' },
    ],
  },
  {
    name: '',
    bricks: [
      { text: 'Figma', type: 'fourth-tone' },
      { text: '[Despliegue]', type: 'second-tone' },
    ],
  },
  {
    name: '',
    bricks: [
      { text: 'Figma', type: 'third-tone' },
      { text: '[Despliegue]', type: 'fourth-tone' },
    ],
  },
  {
    name: '',
    bricks: [
      { text: 'Figma', type: 'third-tone' },
      { text: '[Despliegue]', type: 'first-tone' },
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
  nodedotjs: '/icons/tech/nodedotjs.svg',
  nestjs: '/icons/tech/nestjs.svg',
  mongodb: '/icons/tech/mongodb.svg',
  postgresql: '/icons/tech/postgresql.svg',
  ionic: '/icons/tech/ionic.svg',
  capacitor: '/icons/tech/capacitor.svg',
  android: '/icons/tech/android.svg',
  apple: '/icons/tech/apple.svg',
  linux: '/icons/tech/linux.svg',
  windows: '/icons/tech/windows.svg',
  proxmox: '/icons/tech/proxmox.svg',
};
