# Plan 003 — Cifras

Status: approved

## Archivos y responsabilidades

Se crean (cada uno con su test `.spec.ts` al lado, salvo la interfaz):

- `src/app/features/home/interfaces/stat.interface.ts`: interfaz `Stat` con el valor visible, la etiqueta y el texto para el lector de una cifra.
- `src/app/features/home/constants/stats.constants.ts`: `STATS`, la lista de cifras ("5+" años y "7" apps, en ese orden). Es el único sitio que se edita a mano para cambiar un valor.
- `src/app/features/home/components/stat-card/`: `StatCardComponent` (`app-stat-card`), la tarjeta de cifra reutilizable: pinta el valor y la etiqueta que recibe y el texto para el lector.
- `src/app/features/home/components/stats/`: `StatsComponent` (`app-stats`), la sección Cifras: la lista "Cifras" con una `app-stat-card` por cada dato de `STATS` y su maquetación en fila o apilada.

Cambian:

- `src/app/features/home/home.component.html` y `.ts`: `<app-stats />` justo después de `<app-hero />`; importa `StatsComponent`.
- `src/styles/_layout.scss`: nueva variable `--page-gutter` en `:root` con el margen lateral del Hero: `1.5rem`, `1rem` por debajo de 360 px y `clamp(1.5rem, (100vw - 1136px) / 2, 152px)` desde 1024 px, igual que `--header-height`.
- `src/app/features/home/components/hero/`: el `section` usa `padding-inline: var(--page-gutter)` y pierde su `@media (max-width: 359px)` y el `clamp` propio. Los márgenes verticales no cambian.
- `src/app/features/home/home.component.spec.ts`: comprueba que las Cifras van justo después del Hero.

## API pública

- `Stat`: `{ value: string; label: string; screenReaderText: string }`, de solo lectura.
- `STATS: readonly Stat[]`.
- `StatCardComponent`: inputs `value: InputSignal<string>`, `label: InputSignal<string>` y `screenReaderText: InputSignal<string>`, los tres con `input.required<string>()`; sin outputs.
- `StatsComponent` y `HomeComponent`: sin inputs ni outputs.

## Estado y derivados

- Sin estado: todo es texto fijo. `StatsComponent` expone `protected readonly STATS: readonly Stat[] = STATS`, como `SOCIAL_LINKS` en `SocialLinksComponent`, y la plantilla lo recorre con `@for (stat of STATS; track stat.label)`.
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
- Estilos de la tarjeta: fondo `--color-bg-surface`, borde de 1 px `--color-border-default` (decorativo), radio, padding, tamaños y pesos de Figma; `min-height: 100px`; el valor y la etiqueta en columna, arriba a la izquierda; valor en `--color-text-primary` y etiqueta en `--color-text-muted`, los dos pares ya cumplen AA en ambos temas. `:host { display: block; height: 100% }` para que, en fila, las dos tarjetas tengan el mismo alto.
- Estilos de la sección: `:host` aparte con `display: block`, `padding-inline: var(--page-gutter)` y el espacio vertical de Figma; un solo selector raíz `ul` con `display: grid` y `gap: 12px`, y desde 1024 px `grid-template-columns: repeat(2, minmax(0, 1fr))` con el hueco de Figma. Los `<li>` se estiran a lo alto de la fila. Ningún ancho fijo: a 390 px las tarjetas miden 342 px por el margen lateral, no por un `width`.
- Valores largos y zoom: `overflow-wrap: anywhere` en el valor y la etiqueta, para que nada desborde la tarjeta; la tarjeta crece en alto.
- Sin paradas de foco: nada interactivo.
- Medidas exactas (espacio con el Hero, hueco entre tarjetas, padding, radio, tamaños y pesos) se toman en la implementación de Figma, fileKey `mk9u6AgoUF6niSC9CpCTgm`: Cifras escritorio claro 4:59 y oscuro 5:221; móvil claro 20:172 y oscuro 20:442; StatCard 3:22. Si el fondo o el borde de Figma no coinciden con un token, se usa el token más cercano y se apunta en `MEMORY.md`.

## Decisiones

- Tarjeta en `src/app/features/home/components/stat-card/`, frente a `core/components/`: hoy solo la usa la portada y la futura tarjeta de artículos también vivirá en ella. Pasa a `core/` el día que otra funcionalidad la necesite.
- Interfaz en `src/app/features/home/interfaces/stat.interface.ts` y constante en `src/app/features/home/constants/stats.constants.ts`, frente a `core/interfaces/` y `core/constants/`: solo las usan las Cifras.
- Frase completa para el lector en un texto visualmente oculto, frente a un `aria-label` en el `<li>` o en la tarjeta: `aria-label` en un elemento sin rol no se lee de forma fiable, y el texto oculto se traduce o copia junto al visible.
- Frase completa en el dato, frente a solo el valor hablado ("más de 5") más la etiqueta visible: con un único nodo de texto, el lector no parte el elemento en dos lecturas.
- Margen lateral compartido con `--page-gutter`, frente a repetir el `clamp` y el `@media (max-width: 359px)` en las Cifras: el Hero y las Cifras no pueden desalinearse, y el Hero baja unos bytes, lejos de su tope de 4 kB. El encabezado tiene la misma regla, pero no se toca en esta spec.
- Sin `<section>` en las Cifras, frente a envolver la lista: la spec quiere solo la lista "Cifras" y un `<section>` sin nombre no aporta nada.

## Riesgos

- Presupuesto del Hero: el cambio solo quita reglas, pero hay que comprobar en `pnpm build` que no sube de 3,8 kB.
- `--page-gutter` cambia el Hero: si el `clamp` o el corte de 360 px se copian mal, el Hero se desalinea del encabezado. Se mide a 320, 359, 360, 390, 1024, 1440 y 1920 px.
- Que `screenReaderText` y el valor se desincronicen al editar a mano: el test de `STATS` exige que cada frase termine en su etiqueta y contenga los dígitos del valor.
- La clase `visually-hidden` queda duplicada en la fila de redes y en la tarjeta; si aparece una tercera, conviene moverla a los estilos globales.

## Tests con Vitest y TestBed

- `STATS`: dos cifras en orden, "5+" con "años construyendo software" y "más de 5 años construyendo software", y "7" con "apps en producción" y "7 apps en producción"; cada `screenReaderText` termina en su `label` y contiene los dígitos de su `value`.
- `StatCardComponent` con `setInput`: muestra el valor y la etiqueta recibidos dentro de un contenedor `aria-hidden="true"`; el texto oculto es `screenReaderText`; al cambiar los inputs cambia lo pintado; sin elementos enfocables; `min-height: 100px` en sus estilos (con `document.styleSheets`).
- `StatsComponent`: una sola `<ul role="list">` con `aria-label="Cifras"`, dos `<li>`, cada uno con una `app-stat-card` y en el orden de `STATS`; sin `<h1>`–`<h6>`, sin `<section>`; sin `<img>`, `<script>` ni `<iframe>`; dos columnas solo dentro de `@media (min-width: 1024px)` y `gap` de 12 px fuera de ella (con `document.styleSheets`); `padding-inline` con `var(--page-gutter)`.
- `HomeComponent`: `app-stats` es el hermano siguiente de `app-hero` y la portada sigue con un solo `<h1>`.
- Hero: su `section` usa `var(--page-gutter)` y ya no tiene `@media (max-width: 359px)`.
- En el navegador: medidas frente a Figma ±2 px a 390 px (todo) y a 1440 px (todo salvo el ancho y la posición de las mitades) en ambos temas; alineación con el Hero de 320 a 1920 px; de 320 a 1439 px y con zoom al 200 % sin corte ni desplazamiento horizontal; mismo alto en fila; HTML prerenderizado con las Cifras; lista "Cifras" y las dos frases en el árbol de accesibilidad de Chrome; AXE o Lighthouse sin violaciones en ambos temas; peso de estilos en `pnpm build`. VoiceOver lo prueba el usuario.
