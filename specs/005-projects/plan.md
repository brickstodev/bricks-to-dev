# Plan 005 — Proyectos

Status: implemented

## Archivos y responsabilidades

- `src/app/features/home/interfaces/project.interface.ts`: `Project`, tal como lo escribe el autor en los datos, y `ProjectsSection`, lo que la sección pinta ya resuelto.
- `src/app/features/home/constants/projects.constants.ts`: `PROJECTS` con el contenido inicial («[Proyecto 1]» destacado con «Stack tecnológico», sus tres puntos y «Capturas del proyecto 1»; «[Proyecto 2]» y «[Proyecto 3]» con su texto de captura, «[STACK] · [AÑO]» y la frase marcador), y `ALL_PROJECTS_URL`, vacío. Es el único sitio que se edita para cambiar proyectos, su orden, el destacado, las capturas o el enlace a todos los proyectos.
- `src/app/features/home/utils/projects.utils.ts`: `getProjectsSection`, que elige el destacado, deja el resto como tarjetas normales, recorta la dirección de todos los proyectos y la trata como ausente si está vacía, y devuelve `null` si no hay proyectos.
- `src/app/core/components/screenshot/`: `ScreenshotComponent` (`app-screenshot`), el recuadro de la captura: la imagen si la hay y el recuadro gris con su texto debajo, y la vuelta al recuadro si la imagen falla. Va en `core/` porque lo usan las dos tarjetas.
- `src/app/features/home/components/featured-project/`: `FeaturedProjectComponent` (`app-featured-project`), la tarjeta grande: captura, etiquetas, nombre, descripción y puntos del proyecto que recibe.
- `src/app/features/home/components/project-card/`: `ProjectCardComponent` (`app-project-card`), la tarjeta normal: captura, línea de datos, título y descripción del proyecto que recibe.
- `src/app/features/home/components/projects/`: `ProjectsComponent` (`app-projects`), la sección: etiqueta, titular, enlace a todos los proyectos, el destacado y la rejilla de tarjetas normales.
- `src/app/features/home/home.component.*`: `<app-projects />` justo después de `<app-stack />`, con su test.

Cada componente lleva sus `.ts`, `.html`, `.scss` y `.spec.ts`; la utilidad y las constantes, su `.spec.ts`. No se tocan `_themes.scss` ni el Hero.

## API pública

- `Project`: `{ readonly name: string; readonly featured?: boolean; readonly image?: string; readonly imageText?: string; readonly meta?: string; readonly description?: string; readonly tags?: readonly string[]; readonly points?: readonly string[] }`, sin direcciones propias. `image` es una ruta del propio dominio (`/images/projects/…`); `points` va sin la viñeta, que pone el CSS.
- `ProjectsSection`: `{ readonly featured: Project | null; readonly others: readonly Project[]; readonly allProjectsUrl: string | null }`. En el destacado, `tags` y `points` llegan siempre como arrays (vacíos si faltan).
- `PROJECTS: readonly Project[]` y `ALL_PROJECTS_URL: string`.
- `getProjectsSection(projects: readonly Project[], allProjectsUrl: string): ProjectsSection | null`: `null` si `projects` está vacío; si no, el primer proyecto con `featured: true` como destacado (o `null` si no hay) y el resto en su orden en `others`, incluidos los demás marcados. `allProjectsUrl` llega recortada, o `null` si está vacía o es de solo espacios. No modifica la entrada.
- `ScreenshotComponent`: inputs `src: InputSignal<string | undefined>` (`input()`), `text: InputSignal<string>` (`input('')`), `width` y `height: InputSignal<number>` (`input.required()`); sin outputs. El alto visible lo pone el padre con `--screenshot-height`, como `--social-links-gap` en las redes.
- `FeaturedProjectComponent` y `ProjectCardComponent`: input `project: InputSignal<Project>` (`input.required()`); sin outputs.
- `ProjectsComponent` y `HomeComponent`: sin inputs ni outputs.

## Estado y derivados

- `ProjectsComponent` expone `protected readonly section: ProjectsSection | null = getProjectsSection(PROJECTS, ALL_PROJECTS_URL)`; la plantilla hace `@if (section; as section)` alrededor de toda la `<section>`, así que sin proyectos no se pinta nada, ni el encabezado.
- Las tarjetas solo leen `project()`; no calculan nada. Las partes opcionales se omiten con `@if` sobre lo que ya trae el dato (`description`, `points.length`).
- `ScreenshotComponent` guarda `protected readonly failed: WritableSignal<boolean> = signal(false)` y `protected readonly showImage: Signal<boolean> = computed(() => !!this.src() && !this.failed())`.
- El reparto en dos columnas, la alineación del último impar y la igualdad de altos salen del CSS de la rejilla.

## Efectos secundarios del navegador

- Al renderizar no se lee `window`, `document` ni la hora: el prerender genera todo el HTML, con las capturas, el texto y los enlaces, y se ve sin JavaScript.
- La imagen lleva `width` y `height` fijos por tarjeta (527 × 436 en el destacado y 556 × 324 en la normal, las medidas de Figma) y además vive en un recuadro de alto fijo: no hay saltos de diseño. Lleva `loading="lazy"` y `decoding="async"`, porque la sección queda por debajo del primer pantallazo.
- Captura rota sin JavaScript: el recuadro gris con su texto está siempre en el HTML y la imagen se coloca encima, en `position: absolute` con `inset: 0`, `width` y `height` al 100 % y `object-fit: cover`. Si la imagen no carga y es decorativa (`alt=""`), el navegador no pinta nada y se ve el recuadro de debajo; si tiene texto alternativo, se ve el icono de imagen rota con ese texto sobre el recuadro, que la spec acepta antes del JavaScript.
- Con JavaScript: `(error)` en el `<img>` pone `failed` a `true` y la imagen desaparece. Como un `error` anterior a la hidratación se pierde, `afterNextRender` comprueba una vez `complete && naturalWidth === 0` en el `<img>` (por `viewChild`) y, si es así, marca el fallo. Una imagen perezosa que aún no ha cargado tiene `complete` en `false`, así que no se marca por error.
- Los enlaces a todos los proyectos se pintan con `href` y sin `target`: se abren en la misma pestaña y valen igual en el prerender y en el Worker.
- Nada de terceros ni dependencias nuevas.

## Plantilla y accesibilidad

- Sección: `<section aria-labelledby="projects-title" id="proyectos">` con un `<div class="heading">` que lleva un `<div>` con `<p class="eyebrow">02 · Proyectos</p>` y `<h2 id="projects-title">Obras terminadas</h2>` y, tras él, si hay dirección, `<a class="all top">`; después `<app-featured-project>` si hay destacado; después `<ul class="cards" role="list">` con un `<li>` y un `<app-project-card>` por proyecto normal (`track $index`), solo si hay alguno; y al final, si hay dirección, `<a class="all bottom">`. Los dos enlaces dicen `Ver todos los proyectos <span aria-hidden="true">→</span>` y usan el mismo `allProjectsUrl`.
- Colocación: la sección va en columna, con 24 px entre bloques por debajo de 1024 px y 40 px desde 1024 px. Desde 1024 px, `.heading` es un `flex` con `justify-content: space-between` y `align-items: flex-end`, así que el enlace de arriba queda a la derecha del titular y alineado abajo. `.all.top` lleva `display: none` por debajo de 1024 px y `.all.bottom` desde 1024 px: en cada ancho solo existe uno para el lector y el teclado. Relleno 56/96 px y `padding-inline: var(--page-gutter)`, sin fondo ni borde. Etiqueta y titular copian los estilos del Stack (mono 12/13 px, 30/44 px con interlineado 1,12/1,1 y 8/10 px de separación). Enlaces SemiBold 15/16 px en `--color-text-accent`, sin subrayado y con `min-height: 24px` en `inline-flex` para el área de pulsación.
- Rejilla de tarjetas: una columna por debajo de 1024 px y `repeat(2, minmax(0, 1fr))` desde 1024 px, con `gap: 24px` en todos los anchos. La última impar queda sola en la columna izquierda y las de una fila se igualan por el `stretch` del grid; cada tarjeta ocupa el alto de su celda.
- Destacado: `<article>` con `--color-bg-surface`, borde de 1 px `--color-border-default`, radio 16 px y `overflow: hidden`. Columna por debajo de 1024 px con la captura de 220 px arriba; desde 1024 px, `grid-template-columns: 527fr 607fr` (unos 46/54) con la captura a la izquierda a 436 px de alto. Contenido con relleno 22/40 px y separación 14/18 px. Etiquetas en `<ul role="list">` con `flex-wrap` y separación 6/8 px: primero `<li class="soft">Destacado</li>`, fija en la plantilla, con `--color-bg-accent-soft` y `--color-text-accent-strong`, y luego una `<li class="outline">` por etiqueta con borde `--color-border-default` y `--color-text-primary`; las dos con relleno 5 × 10 px, radio 999 px y mono 12 px con interlineado 1,4. Nombre en `<h3>` de 28/36 px, interlineado 1,1 y espaciado −0,035 em. Descripción en `<p>` de 15/17 px con interlineado 1,6 en `--color-text-body`. Puntos en `<ul role="list">` de 14/15 px con interlineado 1,75/1,8, y la viñeta con `li::before { content: '• ' / '' }`, que no se anuncia. Sin botones ni enlaces.
- Tarjeta normal: `<article>` con el mismo marco que el destacado, en columna y `height: 100%`. Captura de 190/324 px. Contenido con relleno 18 × 20 / 24 × 28 px y 10 px de separación: línea de datos en `<p>` mono 12 px con interlineado 1,8 en `--color-text-muted`, título en `<h3>` de 22 px con interlineado 1,25 y espaciado −0,01 em, y descripción en `<p>` de 16 px con interlineado 1,6. Sin enlaces, etiquetas ni puntos.
- Captura: `<div class="screenshot">` en `position: relative`, `height: var(--screenshot-height)` y `--color-bg-subtle`, con `<span aria-hidden="true">` centrado de 13/14 px en `--color-text-muted` y, si `showImage()`, el `<img>` encima con `alt` igual al texto de captura o `alt=""` sin él. Sin texto, el recuadro queda vacío con el mismo alto.
- Textos largos: `overflow-wrap: break-word` en nombres, títulos, etiquetas y enlaces; la tarjeta crece y nada fija anchos en píxeles más allá de la rejilla.
- Foco: el anillo global de `:focus-visible` en el enlace a todos los proyectos que se ve; no hay más elementos enfocables. El orden del DOM coincide con el visual en todos los anchos.

## Tokens

- bg/placeholder de Figma: `--color-bg-subtle` (`--mist-100`, `#e9edf3` en claro; `--navy-750` en oscuro). El texto `--color-text-muted` sobre él da unos 5,1:1 en claro y 6,6:1 en oscuro.
- bg/accent-soft: `--color-bg-accent-soft` (`--blue-100` / `--blue-900`).
- text/accent-strong: `--color-text-accent-strong` (`--blue-700` / `--blue-200`): unos 5,9:1 sobre el fondo suave en claro y 6,9:1 en oscuro.
- El resto (bg/surface, border/default, text/primary, text/body, text/muted, text/accent) ya existen con el mismo nombre. No falta ninguno y no se crea ninguno.

## Decisiones

- Dos componentes de tarjeta con un input `project`, frente a una sola tarjeta con un modo destacado: lo pide el usuario, y las dos comparten tan poco (marco y captura) que un modo llenaría la plantilla de `@if`.
- La captura como componente propio en `core/components/`, frente a repetir imagen, recuadro y vuelta al recuadro en las dos tarjetas: es la única lógica de navegador de la sección y así vive en un sitio; va a `core/` porque la usan dos componentes, según la regla de estructura.
- `getProjectsSection` devuelve `null` sin proyectos y ya resuelve destacado, resto y la dirección de todos los proyectos, frente a decidirlo en la plantilla o con `computed` en la sección: la lógica queda sin DOM y con sus tests, y la plantilla solo lee.
- Recuadro siempre en el HTML con la imagen encima, frente a pintar uno u otro solo con JavaScript: sin JavaScript una captura rota y decorativa ya deja ver el recuadro, y la comprobación en `afterNextRender` cubre el `error` perdido antes de hidratar.
- `width` y `height` fijos en cada tarjeta, frente a llevarlos en los datos: el recuadro tiene alto fijo y `object-fit: cover`, así que la proporción real de la imagen no cambia nada y el autor no tiene que medirla.
- `Project` sin `caseStudyUrl` ni `demoUrl`, frente a conservarlos para cuando haya caso de estudio o demo: ya nada los pinta, y un campo que se acepta pero no se ve engañaría al autor; si vuelven los botones, vuelven con su cambio de spec.
- `href` en el enlace a todos los proyectos, frente a `routerLink` para las internas: admite a la vez direcciones internas y externas sin distinguirlas, y las páginas internas aún no existen. Consecuencia: una dirección interna recarga la página.
- Dos enlaces a todos los proyectos, uno en el encabezado desde 1024 px y otro al final por debajo, con el que no toca en `display: none`, frente a uno solo al final del DOM que la rejilla sube arriba a la derecha en escritorio: con uno solo, lo que se ve y lo que se lee o se recorre con el teclado irían en orden distinto (en escritorio el foco llegaría al enlace después de las tarjetas), y eso incumple WCAG 1.3.2 y 2.4.3. Con `display: none`, el oculto no se anuncia ni recibe el foco, así que no hay duplicados en el árbol de accesibilidad. Consecuencia: el texto del enlace se repite en el HTML.
- Estilos del encabezado del Stack copiados, frente a sacarlos a un mixin: es el segundo uso y se mantiene la regla de la spec del Stack de esperar al tercero.
- «Destacado» fijo en la plantilla, frente a ponerlo en las etiquetas de los datos: siempre va y siempre primero, y así el autor no puede olvidarlo ni moverlo.
- Viñeta de los puntos en CSS con texto alternativo vacío, frente a escribir «• » en los datos: el lector no lee «viñeta» y el dato queda limpio.
- La validación de nombres y de la dirección solo en el test de `PROJECTS`, frente a filtrar en tiempo de ejecución: los datos son del autor y la spec pide que falle un test.

## Riesgos

- Una captura con transparencia dejaría ver debajo el texto del recuadro: se asume que las capturas son opacas.
- jsdom no carga imágenes (`naturalWidth` siempre 0): los tests de la comprobación tras hidratar fijan `complete` y `naturalWidth` con `Object.defineProperty`.
- Con texto alternativo, la captura rota sin JavaScript enseña el icono roto del navegador hasta hidratar: aceptado en la spec.
- La copia de los estilos del encabezado puede desalinearse si cambia el Stack; con un tercer uso, mixin.
- Presupuesto de 4 kB por componente: el destacado es el más pesado (etiquetas y dos disposiciones); se mide en `pnpm build`.

## Tests con Vitest y TestBed

Los tests no fijan valores de los datos reales: miran su forma o sacan lo esperado de `PROJECTS` y `getProjectsSection`. Los datos inventados dentro de un test pueden ser fijos.

- `PROJECTS` y `ALL_PROJECTS_URL`: cada nombre no vacío tras recortar; `ALL_PROJECTS_URL` vacía, de solo espacios, interna (empieza por una sola `/`) o `http(s)://`; cada `image` ruta del propio dominio; etiquetas y puntos como textos.
- `getProjectsSection`: `null` con lista vacía; sin marcados, todos en `others` en su orden; con varios marcados, el primero destacado y los demás en `others` en su orden; `allProjectsUrl` recortada, y `null` si viene vacía o de espacios; `tags` y `points` vacíos si faltan; no modifica la entrada.
- `ScreenshotComponent`: con `src`, `<img>` con `width`, `height`, `loading="lazy"` y `alt` igual al texto, o `alt=""` sin texto; recuadro con el texto en un elemento `aria-hidden`; sin `src`, sin `<img>`; sin texto, recuadro vacío; un evento `error` quita la imagen; tras el render, una imagen con `complete` y `naturalWidth` 0 se quita y una sin cargar se queda; reglas de `--screenshot-height`, `object-fit: cover` y `position: absolute` con `document.styleSheets`.
- `FeaturedProjectComponent`: `<h3>` con el nombre; «Destacado» primera y con clase `soft`, luego una etiqueta `outline` por etiqueta; descripción; un `<li>` por punto; ningún enlace ni botón; sin etiquetas propias, solo «Destacado»; sin puntos, sin lista; los tokens de las etiquetas y las medidas de cada ancho con `document.styleSheets`.
- `ProjectCardComponent`: línea de datos, `<h3>` y descripción; ignora etiquetas y puntos (sin enlaces ni listas); medidas con `document.styleSheets`.
- `ProjectsComponent`: `<section id="proyectos">` nombrada por el `<h2>`; etiqueta; un destacado y tantas tarjetas como diga `getProjectsSection(PROJECTS, ALL_PROJECTS_URL)`; sin «Ver todos» mientras no haya dirección. Con `Object.assign` sobre `section`: `null` no pinta la sección; sin destacado; sin tarjetas normales, sin `<ul>`; con dirección, dos enlaces con el mismo `href`, `.all.top` dentro de `.heading` tras el titular y `.all.bottom` como último hijo de la sección, y sin dirección ninguno. Con `document.styleSheets`: `.all.top` en `display: none` fuera de la consulta y `.all.bottom` dentro de `@media (min-width: 1024px)`, el `flex` del encabezado, los huecos y los rellenos.
- `HomeComponent`: `app-projects` justo después de `app-stack` y un solo `<h1>`.

En el navegador, en `pnpm start` y `pnpm preview`, en los dos temas:

- Figma ±2 px en claro a 1440 y 390 px, en estructura y medidas y no en textos: proporción del destacado, altos de captura, rellenos, tamaños de texto y los 24 px de la rejilla.
- De 320 a 1439 px y con zoom al 200 % sobre 640 px, sin desplazamiento horizontal ni textos cortados; altos iguales por fila y el último impar a la izquierda.
- Con el JavaScript desactivado, la sección completa en el HTML prerenderizado; una captura de prueba que no existe deja ver el recuadro (decorativa) o el icono roto (con texto), y con JavaScript vuelve al recuadro. La consola, sin 404 de la sección.
- Con una dirección de prueba en `ALL_PROJECTS_URL`: a 1440 px el enlace se ve junto al titular y el tabulador llega a él el primero de la sección; a 390 px se ve al final y llega a él tras la última tarjeta; en cada ancho el árbol de accesibilidad tiene un solo enlace «Ver todos los proyectos».
- Árbol de accesibilidad de Chrome: la sección con «Obras terminadas» como nombre, un `<h3>` por proyecto y el texto del recuadro sin anunciar; Lighthouse sin violaciones en ningún tema, fijando `sui-theme` y emulando `colorScheme`; CSS de cada componente por debajo de 4 kB en `pnpm build`. VoiceOver, Safari y Firefox los prueba el usuario.
