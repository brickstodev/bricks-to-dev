# Plan 006 — Blog

Status: implemented

## Archivos y responsabilidades

- `src/app/features/home/types/post-category.types.ts`: `PostCategoryId` y `BlogFilter`.
- `src/app/features/home/interfaces/post.interface.ts`: `PostCategory` y `Post`, tal como los escribe el autor; `PostView`, `BlogFilterOption` y `BlogSection`, lo que pintan los componentes ya resuelto.
- `src/app/features/home/constants/blog.constants.ts`: `POST_CATEGORIES` (Noticias, Tutoriales, Construyendo en público y Notas, con plural y singular), `POSTS` (el contenido inicial de Figma con «[FECHA]» y sin direcciones), `ALL_POSTS_URL` vacía, `ALL_FILTER_LABEL` («Todo») y `MAX_POST_CARDS` (3). Es el único sitio que se edita para cambiar entradas, categorías, la destacada o las direcciones.
- `src/app/features/home/utils/blog.utils.ts`: `getBlogSection`, toda la lógica de la sección, sin DOM.
- `src/app/core/utils/url.utils.ts`: `isValidUrl`, que hoy vive suelto dentro del test de las constantes de Proyectos; pasa a `core/` porque ya lo usan dos tests. El test de Proyectos lo importa y su test propio va en `url.utils.spec.ts`.
- `src/styles/_section-heading.scss`: mixins `eyebrow` y `title` con los estilos de la etiqueta y el titular de sección; lo usan Stack, Proyectos y Blog.
- `src/app/features/home/components/post-filters/`: `PostFiltersComponent` (`app-post-filters`), el grupo de botones de filtro y su carril.
- `src/app/features/home/components/featured-post/`: `FeaturedPostComponent` (`app-featured-post`), la tarjeta oscura.
- `src/app/features/home/components/post-card/`: `PostCardComponent` (`app-post-card`), la tarjeta normal.
- `src/app/features/home/components/blog/`: `BlogComponent` (`app-blog`), la sección: banda, encabezado, filtros, destacada, rejilla, zona del mensaje de vacío y los dos «Ver todas las entradas».
- `src/app/features/home/home.component.*`: `<app-blog />` justo después de `<app-projects />`, con su test.
- `stack.component.scss` y `projects.component.scss`: cambian sus reglas de etiqueta y titular por los mixins, sin cambiar el CSS que generan.

Cada componente lleva `.ts`, `.html`, `.scss` y `.spec.ts`; utilidades y constantes, su `.spec.ts`. No se tocan `_themes.scss`, `app.config.ts` ni el enlace «Blog» del encabezado.

## API pública

- `PostCategoryId = 'news' | 'tutorials' | 'building-in-public' | 'notes'` y `BlogFilter = PostCategoryId | 'all'`.
- `PostCategory`: `{ readonly id: PostCategoryId; readonly plural: string; readonly singular: string }`.
- `Post`: `{ readonly title: string; readonly category: PostCategoryId; readonly date: string; readonly minutes: number; readonly featured?: boolean; readonly eyebrow?: string; readonly summary?: string; readonly url?: string }`. `eyebrow` y `summary` solo se pintan en la destacada.
- `PostView`: `{ readonly title: string; readonly label: string; readonly summary: string | null; readonly meta: string; readonly url: string | null }`. `label` es el texto superior recortado o, si falta, la categoría en singular (en las tarjetas normales, siempre la categoría); `meta` es «fecha · N min»; `summary` y `url` llegan recortados o `null`.
- `BlogFilterOption`: `{ readonly id: BlogFilter; readonly label: string; readonly pressed: boolean }`.
- `BlogSection`: `{ readonly filters: readonly BlogFilterOption[]; readonly featured: PostView | null; readonly cards: readonly PostView[]; readonly empty: boolean; readonly allPostsUrl: string | null }`.
- `getBlogSection(posts: readonly Post[], categories: readonly PostCategory[], allPostsUrl: string, filter: BlogFilter): BlogSection | null`: `null` sin entradas. Si no, `filters` es «Todo» y luego cada categoría en su orden con su plural, y solo la activa con `pressed`; la destacada es la primera marcada de toda la lista y solo llega si pasa el filtro; `cards` son las no destacadas que pasan el filtro, en su orden y como máximo `MAX_POST_CARDS`; `empty` es `true` solo si no hay destacada ni tarjetas; `allPostsUrl` recortada o `null`. No modifica la entrada.
- `isValidUrl(url: string): boolean`: vacía, de espacios, interna (una sola `/` al inicio) o `http(s)://`.
- `PostFiltersComponent`: input `options: InputSignal<readonly BlogFilterOption[]>` (`input.required()`); output `filterChange: OutputEmitterRef<BlogFilter>`.
- `FeaturedPostComponent` y `PostCardComponent`: input `post: InputSignal<PostView>` (`input.required()`); sin outputs.
- `BlogComponent` y `HomeComponent`: sin inputs ni outputs.

## Estado y derivados

- `BlogComponent` guarda `protected readonly filter: WritableSignal<BlogFilter> = signal('all')`, que no se guarda en ningún sitio, y `protected readonly section: Signal<BlogSection | null> = computed(() => getBlogSection(this.POSTS, this.POST_CATEGORIES, this.ALL_POSTS_URL, this.filter()))`. Los datos entran como propiedades de clase para que los tests los cambien con `Object.assign` antes del primer render.
- `(filterChange)="filter.set($event)"` es el único cambio de estado. La plantilla hace `@if (section(); as section)` alrededor de toda la `<section>`: sin entradas no se pinta nada.
- Filtros y tarjetas solo leen sus inputs. Botón pulsado, destacada, recorte, mensaje de vacío y direcciones salen de `getBlogSection`; la plantilla no compara ni calcula.

## Efectos secundarios del navegador

- No hay ninguno: nada de `window`, `document`, almacenamiento ni hora. El prerender genera la sección en «Todo», con «Todo» en `aria-pressed="true"`, la destacada y las tres tarjetas, y se ve igual sin JavaScript.
- Hasta hidratar, los botones no responden y un clic previo se pierde, porque `provideClientHydration()` va sin `withEventReplay()`; la spec lo acepta y no se toca `app.config.ts`.
- Los enlaces usan `href` sin `target`: misma pestaña, igual en prerender y en el Worker. Nada de terceros ni dependencias nuevas.

## Plantilla y accesibilidad

- Sección: `<section aria-labelledby="blog-title" id="blog">` en columna, con `border-block` de 1 px `--color-border-default`, fondo `--color-bg-surface`, relleno 56/88 px en vertical y `padding-inline: var(--page-gutter)` (24 px a 390 y 152 px a 1440), y 20/32 px entre bloques. Orden: encabezado, filtros, destacada, rejilla, zona de vacío y «Ver todas» de abajo.
- Encabezado: igual que Proyectos, con `<p class="eyebrow">03 · Blog</p>` y `<h2 id="blog-title">Diario de obra</h2>`; desde 1024 px, `flex` con `space-between` y `align-items: flex-end`, y el enlace de arriba a la derecha. Los dos enlaces dicen `Ver todas las entradas <span aria-hidden="true">→</span>`, SemiBold 15/16 px en `--color-text-accent`, `inline-flex` con `min-height: 24px`; `.all.top` en `display: none` por debajo de 1024 px y `.all.bottom` desde 1024 px, como en Proyectos.
- Filtros: `<div role="group" aria-label="Filtrar entradas por categoría">` con un `<button type="button" [attr.aria-pressed]>` por opción (`track option.id`). Pastilla con relleno 10 × 14 px (10 × 16 desde 1024 px), radio 999 px, SemiBold 14 px con interlineado 1,2 y `white-space: nowrap`, unos 37 px de alto. Pulsada (`[aria-pressed='true']`): `--color-action-primary-bg` y `--color-action-primary-fg`; sin pulsar: `--color-bg-page`, borde 1 px `--color-border-default` y `--color-text-primary`. Tab y Enter o Espacio son los nativos del botón; el foco no se mueve al pulsar.
- Carril por debajo de 1024 px: `flex` sin salto, 8 px de separación, `overflow-x: auto`, `padding: 4px`, `margin: -4px` y `scroll-padding-inline: 4px`. El anillo global ocupa 4 px (2 de grosor y 2 de separación), así que cabe en el relleno y no lo recorta el `overflow`. Chrome no desliza el carril con Tab si el botón ya se ve en parte, así que cada pastilla, al recibir el foco, llama a `scrollIntoView({ block: 'nearest', inline: 'nearest' })` para verse entera con su anillo. La barra de desplazamiento no se oculta. Desde 1024 px, `flex-wrap: wrap` y sin `overflow`.
- Destacada: `<article>` con `--color-bg-inverse`, borde 1 px `--color-border-inverse`, radio 16 px y relleno 24/40 px. Por debajo de 1024 px, columna con 12 px de separación; desde 1024 px, fila con `space-between`, `align-items: flex-end` y 24 px de separación, con el texto en `flex: 0 1 720px` y `min-width: 0` (14 px de separación interna) y la línea de datos en `flex: none` con `white-space: nowrap`. Texto superior en `<p>` mono 12/13 px, interlineado 1,4, espaciado 0,06 em, `uppercase` y `--color-code-prompt`; título en `<h3>` de 24/34 px con interlineado 1,18/1,15, espaciado −0,035 em y `--color-text-on-inverse`; resumen, solo si llega, en `<p>` de 15/17 px con interlineado 1,6 y `--color-text-on-inverse-muted`; línea de datos en `<p>` mono 13/14 px con interlineado 1,8 y `--color-code-comment`.
- Tarjeta normal: `<article>` en columna con `height: 100%`, `--color-bg-page`, borde 1 px `--color-border-default`, radio 14 px, relleno 20/26 px y separación 8/12 px. Categoría en `<p>` mono 12 px con interlineado 1,8, `uppercase` y `--color-text-accent-strong`; título en `<h3>` de 18/21 px con interlineado 1,25 y espaciado −0,01 em; línea de datos en `<p>` mono 13 px con interlineado 1,8 y `--color-text-muted`.
- Rejilla: `<ul class="cards" role="list">` con un `<li>` por tarjeta (`track $index`), solo si hay alguna; una columna y 20 px por debajo de 1024 px, `repeat(3, minmax(0, 1fr))` y 24 px desde 1024 px. Con menos de tres quedan a la izquierda y el `stretch` del grid iguala los altos de la fila.
- Tarjeta con dirección (las dos): el título va en `<h3><a href>`, con `color: inherit` y sin subrayado, y `a::after` con `position: absolute` e `inset: 0` sobre el `<article>` en `position: relative`, así toda la tarjeta es un solo enlace cuyo nombre es solo el título. `article:has(a:hover)` pasa el borde a `--color-border-strong`; `a:focus-visible` quita su anillo y `article:has(a:focus-visible)` dibuja el anillo global (2 px `--color-focus-ring`, 2 px de separación) en toda la tarjeta. Sin dirección no hay enlace y la tarjeta es igual en reposo.
- Contraste del anillo junto a la tarjeta oscura: en claro, `--blue-600` da unos 5,3:1 sobre la banda y 3,2:1 sobre la tarjeta; en oscuro, `--blue-300` da unos 6,9:1 sobre la banda y 6,2:1 sobre la tarjeta. Todo pasa el 3:1.
- Zona de vacío: `<p class="status" role="status">` siempre en el HTML, antes del enlace de abajo, con el mensaje solo si `section.empty` y sin espacios entre las etiquetas. Vacía (`:empty`) lleva la técnica de oculto visual (`position: absolute`, 1 × 1 px y `clip`), así sigue en el árbol de accesibilidad, no ocupa sitio ni suma separación; con el mensaje se ve en 16 px y `--color-text-muted`. No se usa `display: none`, porque una zona viva que aparece a la vez que su texto no siempre se anuncia.
- Textos largos: `overflow-wrap: break-word` en títulos, etiquetas, resúmenes y enlaces; solo las pastillas y, desde 1024 px, la línea de datos de la destacada van sin salto. El orden del DOM coincide con el visual en todos los anchos.

## Tokens

- Existen todos: bg/surface `--color-bg-surface`, border/default `--color-border-default`, bg/page `--color-bg-page`, text/primary, text/muted, text/accent y text/accent-strong con su nombre, button/primary-bg y button/primary-text `--color-action-primary-bg` y `--color-action-primary-fg`, bg/inverse `--color-bg-inverse`, text/on-inverse y text/on-inverse-muted con su nombre, term-prompt `--color-code-prompt`, term-dim `--color-code-comment`, y el borde oscuro `--color-border-inverse`. Para el borde al pasar el ratón, `--color-border-strong`, y para el foco, `--color-focus-ring`. No se crea ninguno.
- El borde de la destacada va con `--color-border-inverse` en los dos temas: en claro es `--navy-600` sobre `--navy-900`, apenas visible y dentro de ±2 px.

## Decisiones

- Tres tarjetas y el filtro como componentes propios, frente a pintarlo todo en la sección: cada uno recibe sus datos por inputs, como en Proyectos, se prueba aparte y reparte el CSS para no pasar de 4 kB por componente.
- Filtro con un `output` y el `signal` en la sección, frente a un `model()` o un estado dentro del filtro: la sección es dueña del estado y `getBlogSection` sigue siendo la única fuente de lo pulsado.
- Una sola `getBlogSection` que recibe el filtro y la usa un `computed`, frente a resolver la sección una vez y filtrar en otra función: un único punto con su test, y el prerender sale del mismo cálculo con «Todo».
- Destacada elegida sobre toda la lista y después filtrada, frente a elegir la primera marcada dentro del filtro: lo pide la spec, y nada ocupa su sitio cuando el filtro la quita.
- Sección en `features/home/components/blog/` y datos en `features/home/`, frente a `features/blog/`: hoy solo la usa la portada; cuando exista la página del blog, los datos pasan a `core/` por ser su segundo uso.
- Botones con `aria-pressed`, frente a radios o pestañas: lo decidió el usuario en la clarificación.
- Nombre del grupo con `aria-label`, frente a un texto con `.visually-hidden`: no hace falta otra copia de esa clase.
- Enlace estirado desde el título, frente a envolver toda la tarjeta en `<a>` con `aria-labelledby`: el nombre es el título sin ids generados y el `<h3>` no queda dentro de un enlace.
- `role="status"` siempre presente y oculto visual cuando está vacío, frente a crearlo con el mensaje o esconderlo con `display: none`: así se anuncia en los lectores que necesitan la zona antes del cambio.
- Mixins para etiqueta y titular, frente a copiarlos por tercera vez: la regla del proyecto es extraer al tercer uso (Stack, Proyectos y Blog). Un mixin genera el mismo CSS, así que Stack y Proyectos no cambian en pantalla ni en sus tests; un componente de encabezado cambiaría su DOM y sus tests.
- «Ver todas» copiado de Proyectos, frente a llevarlo a `core/`: es su segundo uso y se espera al tercero, como los estilos del encabezado.
- `isValidUrl` a `core/utils/`, frente a copiarlo en el test del blog: es lógica, y la regla de `core/` es dos usos. La limpieza de direcciones (`trim() || null`) se escribe en línea: es una línea.
- Borde de la destacada con `--color-border-inverse` en los dos temas, frente a un token nuevo que solo valga en oscuro: no toca `_themes.scss` y en claro apenas se nota.
- Validación de datos solo en el test de las constantes, frente a filtrar en tiempo de ejecución: los datos son del autor y la spec pide que falle un test.

## Riesgos

- `:has()` necesita navegadores recientes (Firefox 121, Safari 15.4); en uno antiguo la tarjeta enlazada sigue funcionando, pero sin anillo en toda la tarjeta ni cambio de borde.
- `:empty` deja de valer si queda un espacio dentro de la zona de vacío: la plantilla la escribe en una línea.
- jsdom puede no evaluar `:has()` en `matches`: esas reglas se comprueban buscando su `selectorText` en `document.styleSheets`.
- Presupuesto de 4 kB: la sección (banda, encabezado, enlaces, rejilla y zona de vacío) es la más pesada; se mide en `pnpm build`.

## Tests con Vitest y TestBed

Los tests no fijan los datos reales: miran su forma o sacan lo esperado de `POSTS`, `POST_CATEGORIES`, `MAX_POST_CARDS` y `getBlogSection`. Los datos inventados de cada test sí pueden ser fijos. Los estilos se leen con el `declared()` de Proyectos sobre `document.styleSheets`.

- `isValidUrl`: el caso que hoy está en el test de Proyectos, movido a su archivo.
- Constantes: al menos una categoría, con ids distintos y plural y singular no vacíos; cada entrada con título y fecha no vacíos tras recortar, categoría de la lista y minutos enteros y positivos; toda `url` y `ALL_POSTS_URL` válidas; `MAX_POST_CARDS` entero positivo.
- `getBlogSection`: `null` sin entradas; «Todo» y las categorías en orden, también sin entradas, y solo la activa pulsada; primera marcada como destacada y las demás marcadas como normales; sin marcadas, todas normales; un filtro que excluye la destacada la quita; recorte a `MAX_POST_CARDS` en orden; `empty` con una categoría sin entradas y no cuando solo queda la destacada; texto superior vacío o de espacios cae a la categoría en singular y las normales siempre llevan la categoría; resumen, `url` y `allPostsUrl` vacíos como `null` y recortados; `meta` como «fecha · N min»; no modifica la entrada.
- `PostFiltersComponent`: grupo con su nombre, un botón `type="button"` por opción con su `aria-pressed`, un clic emite su id, el foco llama a `scrollIntoView` del botón (simulado, porque jsdom no lo tiene); estilos de la pastilla en cada ancho, tokens de pulsado y sin pulsar, y el carril (`overflow-x`, relleno, margen y `scroll-padding-inline` de 4 px, `flex-wrap: wrap` desde 1024 px).
- `FeaturedPostComponent`: texto superior, `<h3>`, resumen y línea de datos; sin resumen, sin su `<p>`; con `url`, un solo enlace dentro del `<h3>` cuyo texto es el título, con su `href` y sin `target`; sin `url`, ningún enlace; tokens, rellenos, `nowrap` de la línea de datos solo desde 1024 px y reglas `:has()`.
- `PostCardComponent`: categoría, `<h3>` y línea de datos, sin resumen ni texto superior; el mismo caso de enlace; medidas y tokens.
- `BlogComponent`: `<section id="blog">` nombrada por el `<h2>`; etiqueta; filtros, destacada y tarjetas según `getBlogSection` con los datos reales; zona `role="status"` presente y vacía al cargar; con datos inventados por `Object.assign`: sin entradas no hay sección; pulsar un filtro cambia `aria-pressed`, las entradas y no mueve el foco; una categoría vacía muestra el mensaje en la zona; solo la destacada, sin mensaje ni rejilla; con dirección, los dos «Ver todas» con el mismo `href`, y sin ella ninguno; banda, huecos y enlaces con `document.styleSheets`.
- `HomeComponent`: `app-blog` justo después de `app-projects` y un solo `<h1>`. Stack y Proyectos siguen en verde sin tocar sus tests.

En el navegador, en `pnpm start` y `pnpm preview`, en los dos temas:

- Figma ±2 px en claro a 1440 y 390 px, en estructura y medidas: banda, pastillas, destacada, tarjetas y la rejilla de 24 px; comprobar si el carril móvil se corta en el borde del contenido, como plantea el plan, o en el de la pantalla.
- De 320 a 1439 px y con zoom al 200 % sobre 640 px, sin desplazamiento horizontal salvo el carril; al tabular por el carril, cada filtro se ve entero con su anillo.
- Sin JavaScript, el HTML prerenderizado con «Todo» pulsado y todas las entradas.
- Con datos de prueba: una categoría vacía anuncia el mensaje en VoiceOver (lo prueba el usuario); una tarjeta con dirección se anuncia como un enlace con el título, se enfoca con el anillo en toda la tarjeta y cambia el borde al pasar el ratón; «Ver todas» se ve y se alcanza en el orden correcto en cada ancho.
- Árbol de accesibilidad de Chrome y Lighthouse sin violaciones en los dos temas, fijando `sui-theme` y emulando `colorScheme`; en oscuro, la destacada se distingue de la banda; CSS de cada componente por debajo de 4 kB en `pnpm build`.
