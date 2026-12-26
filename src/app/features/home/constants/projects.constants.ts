import { Project } from '../interfaces/project.interface';

/**
 * Projects shown below the stack, in display order. The first one marked as featured becomes the big card.
 * Placeholders keep their brackets until the author fills them.
 */
export const PROJECTS: readonly Project[] = [
  {
    name: '[Proyecto 1]',
    featured: true,
    imageText: 'Capturas del proyecto 1',
    description: '[Una frase sobre el problema que resuelve y para quién.]',
    tags: ['Stack tecnológico'],
    points: ['Problema: [QUÉ RESUELVE]', 'Reto técnico: [TECNOLOGÍAS, MODO DE IMPLEMENTACIÓN]', 'Resultado: [MÉTRICA O ENLACE A LA TIENDA]'],
  },
  {
    name: '[Proyecto 2]',
    imageText: 'Captura del proyecto 2',
    meta: '[STACK] · [AÑO]',
    description: '[Una frase sobre el problema que resuelve y para quién.]',
  },
  {
    name: '[Proyecto 3]',
    imageText: 'Captura del proyecto 3',
    meta: '[STACK] · [AÑO]',
    description: '[Una frase sobre el problema que resuelve y para quién.]',
  },
];

/**
 * Address of the "see all projects" links; empty while that page does not exist.
 */
export const ALL_PROJECTS_URL = '';
