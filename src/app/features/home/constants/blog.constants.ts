import { Post, PostCategory } from '../interfaces/post.interface';

/**
 * Fixed blog categories, in filter order, with the plural for the filter and the singular for the cards.
 */
export const POST_CATEGORIES: readonly PostCategory[] = [
  { id: 'news', plural: 'Noticias', singular: 'Noticia' },
  { id: 'tutorials', plural: 'Tutoriales', singular: 'Tutorial' },
  { id: 'building-in-public', plural: 'Construyendo en público', singular: 'Construyendo en público' },
  { id: 'notes', plural: 'Notas', singular: 'Nota' },
];

/**
 * Blog posts in display order. The first one marked as featured becomes the dark card.
 * Placeholders keep their brackets until the author fills them.
 */
export const POSTS: readonly Post[] = [
  {
    title: 'Parte de obra #01: las 5 noticias de la semana en JS, TS, móvil e IA',
    category: 'news',
    date: '[FECHA]',
    minutes: 4,
    featured: true,
    eyebrow: 'Noticias · cada viernes',
    summary: 'Lo que ha pasado, en dos minutos, y qué opino de cada cosa.',
  },
  { title: 'Pellizco #1: diseñar una app que nunca se conecta a internet', category: 'building-in-public', date: '[FECHA]', minutes: 7 },
  { title: 'Tema claro y oscuro en Ionic sin parpadeos al arrancar', category: 'tutorials', date: '[FECHA]', minutes: 10 },
  { title: '[Lo que aprendí esta semana, en 300 palabras]', category: 'notes', date: '[FECHA]', minutes: 2 },
];

/**
 * Address of the "see all posts" links; empty while that page does not exist.
 */
export const ALL_POSTS_URL = '';

/**
 * Text of the filter that shows every post.
 */
export const ALL_FILTER_LABEL = 'Todo';

/**
 * Most regular cards shown after the featured post.
 */
export const MAX_POST_CARDS = 3;
