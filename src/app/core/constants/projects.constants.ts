import { Project, ProjectCategory } from '../interfaces/project.interface';

/**
 * Project categories, in the order their filters are shown.
 */
export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Móvil' },
  { id: 'open-source', label: 'Open source' },
];

/**
 * Projects in display order. The first one marked as featured becomes the big card.
 * Placeholders keep their brackets until the author fills them.
 */
export const PROJECTS: readonly Project[] = [
  {
    name: '[Proyecto 1]',
    slug: 'proyecto-1',
    featured: true,
    categories: ['web', 'mobile'],
    imageText: 'Capturas del proyecto 1',
    description: '[Una frase sobre el problema que resuelve y para quién.]',
    tags: ['Stack tecnológico'],
    points: ['Problema: [QUÉ RESUELVE]', 'Reto técnico: [TECNOLOGÍAS, MODO DE IMPLEMENTACIÓN]', 'Resultado: [MÉTRICA O ENLACE A LA TIENDA]'],
    role: '[ROL]',
    stack: '[STACK]',
    year: '[AÑO]',
  },
  {
    name: '[Proyecto 2]',
    slug: 'proyecto-2',
    categories: ['web'],
    imageText: 'Captura del proyecto 2',
    meta: '[STACK] · [AÑO]',
    description: '[Una frase sobre el problema que resuelve y para quién.]',
  },
  {
    name: '[Proyecto 3]',
    slug: 'proyecto-3',
    categories: ['open-source'],
    imageText: 'Captura del proyecto 3',
    meta: '[STACK] · [AÑO]',
    description: '[Una frase sobre el problema que resuelve y para quién.]',
  },
];
