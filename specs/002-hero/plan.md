# Plan 002 — Hero

Status: approved

## Archivos y responsabilidades

Se crean (cada uno con su test `.spec.ts` al lado):

- `src/app/core/interfaces/social-link.interface.ts`: interfaz `SocialLink` con el texto visible y la URL de una red.
- `src/app/core/constants/social-links.constants.ts`: `SOCIAL_LINKS`, la lista de redes (GitHub y LinkedIn, en ese orden). Es la única fuente para el Hero y el menú móvil.
- `src/app/core/components/social-links/social-links.component.*`: `SocialLinksComponent` (`app-social-links`), la fila de redes: lista de enlaces externos con pestaña nueva, sin `Referer` y con el aviso para el lector. La usan el Hero y el encabezado, por eso va en `core/components/`.
- `src/app/layout/header/utils/link-click.utils.ts`: `isPlainClick`, la regla de si un clic es normal (botón principal sin Ctrl, Cmd, Mayús ni Alt). Solo la usa el encabezado, así que va dentro de él.
- `src/app/features/home/home.component.*`: `HomeComponent` (`app-home`), la portada; por ahora solo coloca el Hero.
- `src/app/features/home/hero/hero.component.*`: `HeroComponent` (`app-hero`): etiqueta de disponibilidad, titular, intro, los dos botones, la fila de redes y la terminal, con su maquetación en una o dos columnas.

Cambian:

- `src/app/app.routes.ts`: la ruta `''` deja `children: []` y carga la portada con `loadComponent` desde `./features/home/home.component`. `app.routes.server.ts` no cambia: la portada se sigue prerenderizando.
- `src/app/layout/header/header.component.html`: en el pie del menú móvil, `<app-social-links>` junto a "Hablemos", en el orden y la posición de Figma.
- `src/app/layout/header/header.component.ts`: importa `SocialLinksComponent` y añade `onSocialLinkClick`, que cierra el menú solo con un clic normal.
- `src/app/layout/header/header.component.scss`: el pie del menú conserva el `margin-top: auto` y sigue pegado al fondo, como en Figma; solo se añaden `--social-links-font-size: 0.8125rem` y `--social-links-gap: 8px 16px` en el `app-social-links` del menú, alineado a la izquierda.
- Tests de `app.component.spec.ts` y `header.component.spec.ts`: cubren la portada con componente y las redes del menú.

## API pública

- `SocialLink`: `{ label: string; url: string }`, de solo lectura.
- `SOCIAL_LINKS: readonly SocialLink[]`.
- `isPlainClick(event: MouseEvent): boolean`.
- `SocialLinksComponent`: sin inputs (lee `SOCIAL_LINKS`); output `linkClick: OutputEmitterRef<MouseEvent>`, que reenvía el clic de cualquier red.
- `HeroComponent` y `HomeComponent`: sin inputs ni outputs.
- `HeaderComponent`: sin cambios en su API (`menuOpen = model(false)`); `onSocialLinkClick(event: MouseEvent): void` es `protected`.

## Estado y derivados

- El Hero y la terminal no tienen estado: todo es texto fijo. Las obras de la terminal van en una constante de clase `TERMINAL_WORKS: readonly string[]` del Hero, como `NAV_LINKS` en el encabezado.
- El encabezado no gana estado nuevo. Un clic normal en una red llama a `_closeMenu()`, el mismo camino que Escape: quita la entrada de historial con `Location.back()`, el `popstate` cierra el menú, devuelve el foco al botón del menú y la posición guardada al abrir se restaura tras el `Scroll`, porque la página no cambia.
- A diferencia de `onNavigate`, no se anula `_scrollBeforeMenu`: el visitante se queda en la misma página y debe volver a donde estaba.
- Clic con la rueda (`auxclick`) y menú contextual no disparan `click`; Ctrl, Cmd, Mayús y Alt los descarta `isPlainClick`. En esos casos el menú sigue abierto y su entrada de historial también.

## Efectos secundarios del navegador

- Ninguno nuevo en el Hero ni en la portada: no leen `window`, `document`, `matchMedia` ni la hora, así que el prerender genera el HTML completo y se ve antes de que cargue el JavaScript.
- La maquetación de una o dos columnas es solo CSS (`@media (min-width: 1024px)`), sin JavaScript: no hay salto de diseño al hidratar.
- El cierre del menú al pulsar una red solo ocurre en un manejador de clic, que nunca corre en el servidor. La pestaña nueva la abre el propio enlace (`target="_blank"`), no el código.
- Nada de terceros: las redes son enlaces de texto sin iconos ni scripts.

## Plantilla y accesibilidad

- Portada: `HomeComponent` coloca `<app-hero />` dentro del `<main>` de la raíz. El titular es el único `<h1>` del sitio en la portada.
- Hero: `<section aria-labelledby>` apuntando al `<h1>`. Titular con dos `<span>` en bloque: "Construyo software," y "ladrillo a ladrillo." en `--color-text-accent`, así la segunda parte empieza siempre en línea nueva y cada una puede partirse por palabras si no cabe.
- Etiqueta: texto "Disponible para proyectos" y el punto verde (`--color-success-dot`) como `<span aria-hidden="true">`; la disponibilidad la dice el texto, no el color.
- Intro en un `<p>` con el nombre en `<strong>`.
- Botones: dos `<a routerLink>` (`/projects` primario y `/blog` secundario) con los tokens `--color-action-primary-*` y `--color-action-secondary-*`, 51 px de alto y foco visible global. La flecha de "Ver proyectos →" va en un `<span aria-hidden="true">`. Por debajo de 1024 px se apilan a todo el ancho.
- Fila de redes: lista `<ul role="list">` de `<a [href] target="_blank" rel="noopener noreferrer">` subrayados, con el texto visible y un `<span>` visualmente oculto " (abre en una pestaña nueva)" (clase local en el SCSS del componente, sin clase global nueva). El nombre accesible empieza por el texto visible. Objetivos de al menos 24 px de alto con `padding-block`. Alineada a la izquierda en el Hero y en el menú, con el hueco de X e Instagram vacío.
- Terminal: recuadro con fondo `--color-code-bg`, borde `--color-code-border` y `--font-mono`. La barra de tres puntos y "~/bricksto", las líneas de comandos, sus salidas y la última línea `$ ` con el cursor llevan `aria-hidden="true"` cada una. La línea de obras es una `<ul role="list">` en `flex-wrap` con cada obra en `white-space: nowrap`: es lo único que lee el lector y salta de línea sin cortar ninguna obra. Prompts en `--color-code-prompt`. Sin `animation` ni `transition`; el cursor es un bloque fijo.
- Maquetación: una columna por defecto (texto, botones, redes, terminal) y, desde 1024 px, rejilla de dos columnas con el texto a la izquierda; márgenes laterales iguales a los del encabezado. Nada con ancho fijo mayor de 320 px, para evitar desplazamiento horizontal con zoom.
- Menú móvil: `<app-social-links (linkClick)="onSocialLinkClick($event)">` en el pie, dentro del recorrido del foco y del desplazamiento del menú; el `<main>` sigue `inert`.
- Medidas exactas (espaciados, tamaños de texto, radios, ancho de la terminal, orden entre redes y "Hablemos") se toman en la implementación de Figma, fileKey `mk9u6AgoUF6niSC9CpCTgm`: Hero escritorio claro 4:27 y oscuro 5:191; Hero móvil claro 20:142 y oscuro 20:414; pie del menú móvil 20:392 (oscuro 20:606). Si la fila de redes tiene tamaños distintos en el Hero y en el menú, el padre los pasa con una variable CSS en el selector `app-social-links`.

## Decisiones

- Fila de redes como componente compartido en `core/components/`, frente a repetir el `@for` en el Hero y en el encabezado: el `rel`, el `target` y el aviso para el lector viven en un solo sitio.
- Aviso de pestaña nueva como texto visualmente oculto, frente a `aria-label` montado en la plantilla: no hay cálculos en la plantilla y el texto se traduce o copia junto al visible.
- Cerrar el menú con `_closeMenu()`, frente a reutilizar `onNavigate`: `onNavigate` anula la restauración del desplazamiento y da por hecho que el Router navega, y aquí no navega; `_closeMenu()` ya está probado con Escape y Atrás.
- `isPlainClick` en `layout/header/utils/`, frente a `core/`: solo lo usa el encabezado. Se queda fuera del componente porque es una regla sin DOM.
- Sin `HeroService` ni utils para el Hero, frente a sacar los textos a constantes de `core/`: son textos fijos de un solo sitio.
- Terminal dentro del Hero, frente a un componente propio: no tiene estado ni se reutiliza. Si los estilos del Hero pasan de 4 kB, se saca a `features/home/hero/terminal/`.
- Ruta `''` con `loadComponent`, frente a importar el Hero en `app.component`: es la regla de rutas de `CLAUDE.md` y deja sitio a las demás secciones de la portada.

## Riesgos

- Presupuesto de 4 kB de estilos del Hero: texto, botones, etiqueta, terminal y dos maquetaciones. Si se acerca, sacar la terminal a su propio componente.
- El menú se cierra durante el mismo clic que abre la pestaña nueva. El enlace se retira del DOM después y la navegación externa no depende de él, pero hay que comprobarlo en Safari, Chrome y Firefox.
- `font-display: swap` puede mover el titular al llegar la fuente; es una decisión anterior y no se cambia aquí, pero conviene medirlo.

## Tests con Vitest y TestBed

- `SOCIAL_LINKS`: dos redes, GitHub y LinkedIn en ese orden, con sus URL exactas.
- `isPlainClick`: verdadero con el botón principal sin modificadores; falso con botón central, Ctrl, Cmd, Mayús y Alt.
- `SocialLinksComponent`: dos enlaces en orden con su `href`, `target="_blank"` y `rel="noopener noreferrer"`; nombre "GitHub (abre en una pestaña nueva)" y "LinkedIn (abre en una pestaña nueva)"; sin `<img>`, `<script>` ni `<iframe>`; emite `linkClick` con el evento.
- `HeroComponent` con `provideRouter`: etiqueta y punto oculto; un solo `<h1>` con las dos partes, la segunda en bloque; intro con el nombre en `<strong>`; botones como enlaces a `/projects` y `/blog` que navegan con el Router, sin la flecha en el nombre; fila de redes presente; las seis líneas de la terminal, la última con cursor; todo oculto al lector salvo la lista de obras; ninguna `animation` en sus estilos; rejilla de dos columnas solo dentro de `@media (min-width: 1024px)` (con `document.styleSheets`).
- `HomeComponent` y rutas: `''` carga `HomeComponent` y muestra el Hero; `app.component.spec.ts` comprueba un solo `<h1>` en la portada.
- Encabezado: el menú abierto muestra las redes en el pie, en orden; un clic normal en una red cierra el menú con `Location.back()` una vez, devuelve el foco al botón y restaura la posición; con Ctrl, Cmd o botón central no se cierra ni cambia el historial; el pie conserva `margin-top: auto` y las redes del menú usan 13 px con 16 px de separación (con `document.styleSheets`).
- En el navegador: medidas frente a Figma a 390 y 1440 px en ambos temas, de 320 a 1439 px y zoom al 200 % sin corte ni desplazamiento horizontal, HTML prerenderizado con el Hero completo y sin saltos al hidratar, apertura real en pestaña nueva sin `Referer`, cierre del menú con clic normal y no con rueda o Cmd, AXE sin violaciones, VoiceOver (solo la lista de obras de la terminal) y peso de estilos en `pnpm build`.
