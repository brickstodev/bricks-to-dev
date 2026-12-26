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
      { text: 'Figma', type: 'second-tone', icon: 'figma' },
      { text: 'Webstorm', type: 'first-tone', icon: 'webstorm' },
      { text: 'Google Chrome', type: 'fourth-tone', icon: 'googlechrome' },
      { text: 'Claude Code', type: 'third-tone', icon: 'claudecode' },
      { text: 'Gemini', type: 'first-tone', icon: 'googlegemini' },
    ],
  },
  {
    name: '',
    bricks: [
      { text: 'Webstorm', type: 'fourth-tone', icon: 'webstorm' },
      { text: 'Postman', type: 'second-tone', icon: 'postman' },
      { text: 'Docker', type: 'first-tone', icon: 'docker' },
      { text: 'MongoDB Compass', type: 'fourth-tone', icon: 'mongodb' },
      { text: 'PgAdmin', type: 'first-tone', icon: 'postgresql' },
      { text: 'DBeaver', type: 'third-tone', icon: 'dbeaver' },
    ],
  },
  {
    name: '',
    bricks: [
      { text: 'Webstorm', type: 'fifth-tone', icon: 'webstorm' },
      { text: 'Android Studio', type: 'third-tone', icon: 'androidstudio' },
      { text: 'XCode', type: 'fourth-tone', icon: 'xcode' },
      { text: 'Google Chrome', type: 'first-tone', icon: 'googlechrome' },
    ],
  },
  {
    name: '',
    bricks: [
      { text: 'VirtualBox', type: 'third-tone', icon: 'virtualbox' },
      { text: 'Proxmox', type: 'first-tone', icon: 'proxmox' },
      { text: 'Debian Server', type: 'fourth-tone', icon: 'debian' },
      { text: 'Ubuntu Server', type: 'first-tone', icon: 'ubuntu' },
      { text: 'Windows Server', type: 'second-tone', icon: 'windows' },
      { text: 'pfSense', type: 'third-tone', icon: 'pfsense' },
      { text: 'Kerio', type: 'first-tone', icon: 'kerio' },
      { text: 'Zimbra', type: 'fifth-tone', icon: 'zimbra' },
      { text: 'OCS Inventory', type: 'second-tone', icon: 'ocsinventory' },
      { text: 'Zabbix', type: 'fourth-tone', icon: 'zabbix' },
      { text: 'OpenFire', type: 'first-tone', icon: 'openfire' },
      { text: 'Samba', type: 'fifth-tone', icon: 'samba' },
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
  figma: '/icons/tech/figma.svg',
  webstorm: '/icons/tech/webstorm.svg',
  googlechrome: '/icons/tech/googlechrome.svg',
  claudecode: '/icons/tech/claudecode.svg',
  googlegemini: '/icons/tech/googlegemini.svg',
  postman: '/icons/tech/postman.svg',
  docker: '/icons/tech/docker.svg',
  dbeaver: '/icons/tech/dbeaver.svg',
  androidstudio: '/icons/tech/androidstudio.svg',
  xcode: '/icons/tech/xcode.svg',
  virtualbox: '/icons/tech/virtualbox.svg',
  debian: '/icons/tech/debian.svg',
  ubuntu: '/icons/tech/ubuntu.svg',
  pfsense: '/icons/tech/pfsense.svg',
  kerio: '/icons/tech/kerio.svg',
  zimbra: '/icons/tech/zimbra.svg',
  ocsinventory: '/icons/tech/ocsinventory.svg',
  zabbix: '/icons/tech/zabbix.svg',
  openfire: '/icons/tech/openfire.svg',
  samba: '/icons/tech/samba.svg',
};
