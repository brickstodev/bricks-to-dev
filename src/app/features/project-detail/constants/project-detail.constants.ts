import { ProjectDetailTexts } from '../interfaces/project-detail.interface';

/**
 * Fixed texts of the project detail page, from Figma. The contact block goes without a prompt.
 */
export const PROJECT_DETAIL: ProjectDetailTexts = {
  breadcrumbLabel: 'Miga de pan',
  breadcrumbParent: 'Proyectos',
  factLabels: { role: 'Rol', year: 'Año', stack: 'Stack', platforms: 'Plataformas' },
  linkLabels: { demo: 'Probar la demo', github: 'Ver código en GitHub', appStore: 'App Store', googlePlay: 'Google Play' },
  previousLabel: 'Anterior',
  nextLabel: 'Siguiente',
  contact: {
    title: '¿Quieres algo así para tu idea?',
    text: 'Cuéntame qué quieres construir.',
    linkLabel: 'Hablemos',
  },
};
