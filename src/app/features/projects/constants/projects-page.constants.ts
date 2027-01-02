import { ProjectsPageTexts } from '../interfaces/projects-page.interface';

/**
 * Texts of the projects page, from Figma. The in-progress address stays empty until the blog log exists.
 */
export const PROJECTS_PAGE: ProjectsPageTexts = {
  eyebrow: 'Proyectos',
  title: 'Obras terminadas',
  intro: 'Apps web y móviles que he diseñado y construido de principio a fin. Cada una tiene su caso de estudio: el problema, las decisiones técnicas y el resultado.',
  allFilterLabel: 'Todos',
  countSingular: 'proyecto',
  countPlural: 'proyectos',
  factLabels: { role: 'Rol', stack: 'Stack', year: 'Año' },
  inProgress: {
    eyebrow: 'En obra',
    text: '[Próximo proyecto]: se cuenta en el blog mientras se construye',
    linkLabel: 'Seguir la bitácora',
    url: '',
  },
  contact: {
    prompt: '$ bricks build --idea tuya',
    title: '¿Tienes un proyecto en mente?',
    text: 'Cuéntame qué quieres construir y te digo cómo lo haría.',
    linkLabel: 'Hablemos',
  },
};

/**
 * Title of the site, restored when a page that sets its own title is left.
 */
export const SITE_TITLE = 'BricksToDev';
