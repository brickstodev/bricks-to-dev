# Plan 003 — Cifras

Status: approved

## Archivos y responsabilidades

Se crean (cada uno con su test `.spec.ts` al lado, salvo la interfaz):

- `src/app/features/home/interfaces/stat.interface.ts`: interfaz `Stat` con el valor visible, la etiqueta y el texto para el lector de una cifra.
- `src/app/features/home/constants/stats.constants.ts`: `STATS`, la lista de cifras ("5+" años construyendo software, "5+" años administrando sistemas Linux y "7" apps, en ese orden). Es el único sitio que se edita a mano para cambiar, añadir o quitar una cifra.
- `src/app/features/home/components/stat-card/`: `StatCardComponent` (`app-stat-card`), la tarjeta de cifra reutilizable: pinta el valor y la etiqueta que recibe y el texto para el lector.
- `src/app/features/home/components/stats/`: `StatsComponent` (`app-stats`), la sección Cifras: la lista "Cifras" con una `app-stat-card` por cada dato de `STATS` y su maquetación en fila automática o apilada.

Cambian:

- `src/app/features/home/home.component.html` y `.ts`: `<app-stats />` justo después de `<app-hero />`; importa `StatsComponent`.
- `src/styles/_layout.scss`: variable `--page-gutter` en `:root` con el margen lateral del Hero: `1.5rem`, `1rem` por debajo de 360 px y `clamp(1.5rem, (100vw - 1136px) / 2, 152px)` desde 1024 px, igual que `--header-height`.
- `src/app/features/home/components/hero/`: el `section` usa `padding-inline: var(--page-gutter)`, sin `@media (max-width: 359px)` ni `clamp` propio. Los márgenes verticales no cambian.
- `src/app/features/home/home.component.spec.ts`: comprueba que las Cifras van justo después del Hero.

## API pública

- `Stat`: `{ value: string; label: string; screenReaderText: string }`, de solo lectura.
- `STATS: readonly Stat[]`.
- `StatCardComponent`: inputs `value: InputSignal<string>`, `label: InputSignal<string>` y `screenReaderText: InputSignal<string>`, los tres con `input.required<string>()`; sin outputs.
- `StatsComponent` y `HomeComponent`: sin inputs ni outputs. Cambiar el número de cifras no cambia ninguna API.

## Estado y derivados

- Sin estado: todo es texto fijo. `StatsComponent` expone `protected readonly STATS: readonly Stat[] = STATS`, como `SOCIAL_LINKS` en `SocialLinksComponent`, y la plantilla lo recorre con `@for (stat of STATS; track stat.label)`; por eso dos cifras no pueden compartir etiqueta.
- El reparto de la fila no se calcula en TypeScript: sale del número de `<li>` que pinta la plantilla, solo con CSS.
- `StatCardComponent` solo lee sus tres inputs; no hay `computed()` porque el texto para el lector llega entero en el dato.
- `screenReaderText` es la frase completa ("más de 5 años construyendo software", "7 apps en producción"). Va en el mismo objeto que el valor y la etiqueta, así que cambiar un valor a mano obliga a tocar su frase en la misma línea.

## Efectos secundarios del navegador

- Ninguno: las Cifras no leen `window`, `document`, `matchMedia` ni la hora. El prerender genera el HTML completo y el texto se ve antes de que cargue el JavaScript.
- La fila o la pila es solo CSS (`@media (min-width: 1024px)`), sin JavaScript: no hay salto de diseño al hidratar.
- Nada de terceros: ni imágenes, ni iconos, ni scripts.

## Plantilla y accesibilidad

- Portada: `HomeComponent` coloca `<app-hero />` y `<app-stats />`, en ese orden. Las Cifras no tienen título ni `<section>` con nombre.
- Cifras: la plantilla es solo `<ul role="list" aria-label="Cifras">` con un `<li>` por dato y, dentro, `<app-stat-card [value] [label] [screenReaderText] />`. `role="list"` evita que Safari quite la semántica de lista al quitar las viñetas.
- Tarjeta: el valor (`<span class="value">`) y la etiqueta (`<span class="label">`) van juntos en un contenedor con `aria-hidden="true"`; al lado, un `<span class="visually-hidden">` con `screenReaderText`. Así cada elemento se lee de una vez como una frase, sin "5+" ni la etiqueta repetida. La clase `visually-hidden` es local al SCSS de la tarjeta, como en la fila de redes.
- Estilos de la tarjeta: fondo `--color-bg-surface`, borde de 1 px `--color-border-default` (decorativo), radio, padding, tamaños y pesos de Figma; `min-height: 100px`; el valor y la etiqueta en columna, arriba a la izquierda; valor en `--color-text-primary` y etiqueta en `--color-text-muted`, los dos pares cumplen AA en ambos temas. `:host { display: block; height: 100% }` para que las tarjetas de una fila tengan el mismo alto.
- Estilos de la sección: `:host` aparte con `display: block`, `padding-inline: var(--page-gutter)` y el espacio vertical de Figma; un solo selector raíz `ul` con `display: grid` y `gap: 12px` (pila a todo el ancho), y desde 1024 px `grid-template-columns: repeat(auto-fit, minmax(calc((100% - 3 * 16px) / 4 - 1px), 1fr))` con `gap: 16px`.
- Cómo reparte esa regla: el mínimo de cada pista es un cuarto del ancho menos los tres huecos, así que siempre caben 4 pistas y nunca 5. Con `auto-fit`, las pistas que sobran se pliegan con sus huecos y `1fr` estira las ocupadas: 1 tarjeta a todo el ancho, 2 en mitades, 3 en tercios y 4 en cuartos. Con 5 o más, las 4 pistas están ocupadas y valen un cuarto; las filas siguientes usan las mismas pistas y las tarjetas sobrantes quedan en cuartos a la izquierda (con 9: 4, 4 y 1). Los `<li>` se estiran al alto de su fila, así que el mismo alto es solo dentro de cada fila.
- El `- 1px` es holgura frente al redondeo: sin él, 4 pistas mínimas más 3 huecos miden justo el ancho del contenedor y un redondeo de subpíxel dejaría 3 por fila. No cambia el ancho final porque `1fr` reparte el sobrante.
- Ningún ancho fijo: a 390 px las tarjetas miden 342 px por el margen lateral; a 1440 px las tres miden 368 px en los 1136 px del contenido, como Figma; a 1024 px los cuartos miden 232 px.
- Valores largos y zoom: `overflow-wrap: anywhere` en el valor y la etiqueta, para que nada desborde la tarjeta; la tarjeta crece en alto.
- Sin paradas de foco: nada interactivo.
- Medidas de Figma, fileKey `mk9u6AgoUF6niSC9CpCTgm`: Cifras escritorio claro 4:59 y oscuro 5:221 (tres tarjetas de 368 × 112 con hueco de 16 px en 1136 px); móvil claro 20:172 y oscuro 20:442; StatCard 3:22.

## Decisiones

- Fila automática con `repeat(auto-fit, minmax(…, 1fr))` en CSS, frente a pasar el número de columnas desde TypeScript con un `computed()` y una variable CSS: la regla de CSS cubre de 1 a 4 y las filas en cuartos sin lógica, sin estado y sin depender de que la plantilla y la variable coincidan.
- `auto-fit` con mínimo de un cuarto, frente a una consulta de cantidad con `:has(> li:nth-child(5))` que cambie a cuatro columnas fijas: son dos reglas en lugar de una y los tests actuales recorren todas las reglas con `element.matches`, que en jsdom puede fallar con `:has` relativo.
- Grid, frente a `flex-wrap`: con flex, la última fila de 5 o más se estiraría en lugar de quedarse en cuartos a la izquierda.
- Tarjeta en `src/app/features/home/components/stat-card/`, frente a `core/components/`: hoy solo la usa la portada y la futura tarjeta de artículos también vivirá en ella. Pasa a `core/` el día que otra funcionalidad la necesite.
- Interfaz en `src/app/features/home/interfaces/` y constante en `src/app/features/home/constants/`, frente a `core/`: solo las usan las Cifras.
- Frase completa para el lector en un texto visualmente oculto, frente a un `aria-label` en el `<li>` o en la tarjeta: `aria-label` en un elemento sin rol no se lee de forma fiable, y el texto oculto se traduce o copia junto al visible.
- Frase completa en el dato, frente a solo el valor hablado ("más de 5") más la etiqueta visible: con un único nodo de texto, el lector no parte el elemento en dos lecturas.
- Margen lateral compartido con `--page-gutter`, frente a repetir el `clamp` y el `@media (max-width: 359px)` en las Cifras: el Hero y las Cifras no pueden desalinearse.
- Sin `<section>` en las Cifras, frente a envolver la lista: la spec quiere solo la lista "Cifras" y un `<section>` sin nombre no aporta nada.
- Otros datos en los tests asignando el campo protegido `STATS` de la instancia antes del primer render, frente a añadir un input o un token de inyección: no cambia la API ni el código de producción por un test.

## Riesgos

- jsdom puede reescribir o descartar el valor con `calc()` de `grid-template-columns`; si lo hace, el test lee el texto de la regla (`cssText`) en lugar de la propiedad, y el reparto real se comprueba en el navegador.
- jsdom no calcula el grid: los tests de 1, 2, 4, 5 y 9 tarjetas solo prueban que se pintan y en orden; el reparto en partes iguales y los cuartos a la izquierda solo se ven en el navegador.
- En cuartos a 1024 px las etiquetas largas pasan a dos líneas y la fila crece; no ocurre con las tres cifras reales.
- Que `screenReaderText` y el valor se desincronicen al editar a mano: el test de `STATS` exige que cada frase termine en su etiqueta y contenga los dígitos del valor.
- La clase `visually-hidden` queda duplicada en la fila de redes y en la tarjeta; si aparece una tercera, conviene moverla a los estilos globales.

## Tests con Vitest y TestBed

- `STATS`: tres cifras en orden, "5+" con "años construyendo software" y "más de 5 años construyendo software", "5+" con "años administrando sistemas Linux" y "más de 5 años administrando sistemas Linux", y "7" con "apps en producción" y "7 apps en producción"; cada `screenReaderText` termina en su `label` y contiene los dígitos de su `value`.
- `StatCardComponent` con `setInput`: muestra el valor y la etiqueta recibidos dentro de un contenedor `aria-hidden="true"`; el texto oculto es `screenReaderText`; al cambiar los inputs cambia lo pintado; sin elementos enfocables; `min-height: 100px` en sus estilos (con `document.styleSheets`).
- `StatsComponent` con los datos reales: una sola `<ul role="list">` con `aria-label="Cifras"` y tres `<li>`, cada uno con una `app-stat-card`, en el orden de `STATS`; sin `<h1>`–`<h6>` ni `<section>`; sin `<img>`, `<script>` ni `<iframe>`; `padding-inline` con `var(--page-gutter)`.
- `StatsComponent` con otros datos: con `Object.assign` sobre la instancia antes de `whenStable`, listas de 1, 2, 4, 5 y 9 cifras de prueba con etiquetas distintas pintan ese mismo número de `<li>` en su orden.
- Estilos de la sección (con `document.styleSheets`): fuera de `@media (min-width: 1024px)`, `gap` de 12 px y ningún `grid-template-columns`; dentro, la regla `auto-fit` de arriba y `gap` de 16 px.
- `HomeComponent`: `app-stats` es el hermano siguiente de `app-hero` y la portada sigue con un solo `<h1>`.
- Hero: su `section` usa `var(--page-gutter)` y no tiene `@media (max-width: 359px)`.
- En el navegador, solo con las tres cifras reales y en ambos temas: a 1440 px, tres tarjetas de 368 × 112 con hueco de 16 px en 1136 px frente a Figma 4:59 y 5:221 ±2 px; a 390 px, tarjetas de 342 px apiladas frente a Figma ±2 px; a 1024 px, tres tercios del mismo alto; sin desplazamiento horizontal de 320 a 1920 px ni con zoom al 200 %; HTML prerenderizado con las Cifras; lista "Cifras" con sus tres frases en el árbol de accesibilidad de Chrome; AXE o Lighthouse sin violaciones; estilos de las Cifras por debajo de 4 kB en `pnpm build`. VoiceOver lo prueba el usuario.
