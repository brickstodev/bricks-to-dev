import { CV_URL } from '../../../core/constants/cv.constants';
import { About } from '../interfaces/about.interface';

/**
 * Content of the "about me" section, the only place to edit it. Placeholders keep their brackets until the author
 * fills them; `cvUrl` comes from CV_URL, shared with the footer.
 */
export const ABOUT: About = {
  story: '[Tu historia en 3–4 líneas: cómo empezaste, qué te gusta construir y para quién trabajas.]',
  stages: [
    { title: '[Puesto] · [Empresa]', years: '[AÑO] — hoy' },
    { title: '[Puesto] · [Empresa]', years: '[AÑO] — [AÑO]' },
    { title: '[Formación]', years: '[AÑO]' },
  ],
  now: {
    updated: '[FECHA]',
    items: [
      { label: 'Construyendo', value: 'Pellizco para Android, iOS y web' },
      { label: 'Aprendiendo', value: '[Tema]' },
      { label: 'Leyendo', value: '[Libro]' },
    ],
  },
  cvUrl: CV_URL,
};
