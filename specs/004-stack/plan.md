# Plan 004 — Stack

Status: approved

## Archivos y responsabilidades

Se crean (cada uno con su test `.spec.ts` al lado, salvo la interfaz):

- `src/app/features/home/interfaces/stack-column.interface.ts`: interfaces `StackBrick` (texto y tipo de un ladrillo) y `StackColumn` (nombre y ladrillos de una columna).
- `src/app/features/home/constants/stack.constants.ts`: `STACK_COLUMNS`, las columnas con sus ladrillos, en orden (al principio, el contenido inicial de la spec). Es el único sitio que se edita a mano para cambiar tecnologías, tipos o columnas.
- `src/app/features/home/utils/stack.utils.ts`: `getVisibleStackColumns`, que quita los ladrillos vacíos o de solo espacios y las columnas que se quedan sin ladrillos. Sin DOM.
- `src/app/features/home/components/stack-column/`: `StackColumnComponent` (`app-stack-column`), la columna reutilizable: pinta el nombre con la barra y la lista de ladrillos que recibe.
- `src/app/features/home/components/stack/`: `StackComponent` (`app-stack`), la sección: banda, etiqueta, titular y el muro con una `app-stack-column` por columna visible, repartidas en escritorio y de dos en dos por debajo.

Cambian:

- `src/styles/_themes.scss`: token `--color-border-emphasis`, `var(--slate-300)` en claro y `var(--slate-600)` en `@mixin dark-theme`.
- `src/app/features/home/home.component.html` y `.ts`: `<app-stack />` justo después de `<app-stats />`; importa `StackComponent`.
- `src/app/features/home/home.component.spec.ts`: comprueba que el Stack va justo después de las Cifras.

## API pública

- `StackBrick`: `{ readonly text: string; readonly type: 'solid' | 'accent' | 'hollow' }`. El texto del hueco lleva sus corchetes en el dato.
- `StackColumn`: `{ readonly name: string; readonly bricks: readonly StackBrick[] }`. El nombre va sin la barra (`'front'`); la barra la añade la plantilla.
- `STACK_COLUMNS: readonly StackColumn[]`.
- `getVisibleStackColumns(columns: readonly StackColumn[]): StackColumn[]`.
- `StackColumnComponent`: inputs `name: InputSignal<string>` y `bricks: InputSignal<readonly StackBrick[]>`, los dos con `input.required()`; sin outputs. No filtra: pinta lo que recibe.
- `StackComponent` y `HomeComponent`: sin inputs ni outputs.

## Estado y derivados

- Sin estado ni signals propios: todo es texto fijo.
- `StackComponent` expone `protected readonly columns: readonly StackColumn[] = getVisibleStackColumns(STACK_COLUMNS)` (en `camelCase` porque se deriva) y la plantilla lo recorre con `@for (column of columns; track column.name)`; por eso los nombres de columna no se repiten.
- `StackColumnComponent` recorre `bricks()` con `@for (brick of bricks(); track $index)`: dos ladrillos pueden tener el mismo texto.
- La alternancia, el reparto de columnas y el tipo visual salen del CSS: posición del `<li>` (`:nth-child(odd)` y `:nth-child(even)`), número de columnas pintadas y una clase con el tipo.

## Efectos secundarios del navegador

- Ninguno: no se lee `window`, `document`, `matchMedia` ni la hora. El prerender genera el HTML completo y el texto se ve sin JavaScript.
- El reparto y la alternancia son solo CSS con `@media (min-width: 1024px)`: no hay salto de diseño al hidratar.
- Nada de terceros: ni imágenes, ni iconos, ni scripts. Sin dependencias nuevas.

## Plantilla y accesibilidad

- Sección: `<section aria-labelledby="stack-title">` con la etiqueta y el titular (`<p class="eyebrow">01 · Stack</p>` y `<h2 id="stack-title">Los ladrillos con los que construyo</h2>`) y debajo `<div class="wall">` con las `app-stack-column`. El muro es un `div` y no una lista para no anunciar una lista de listas. El `id` es único porque la sección aparece una vez.
- Columna: `<p class="name" aria-hidden="true">{{ name() }}/</p>` y `<ul role="list" [attr.aria-label]="name()">` con un `<li [class]="brick.type">{{ brick.text }}</li>` por ladrillo. La lista se anuncia con el nombre sin la barra y el nombre visible no se lee dos veces; cada ladrillo se lee con su texto tal cual. `role="list"` evita que Safari quite la semántica al quitar las viñetas. El tipo solo es una clase: el acento y el desplazamiento no se anuncian.
- Nada enfocable ni enlaces ni `:hover`.
- Estilos de la sección: `:host { display: block }` aparte; `section` con fondo `--color-bg-surface`, `border-block: 1px solid var(--color-border-default)`, `padding-inline: var(--page-gutter)` y `padding-block` 56 px (88 px desde 1024 px). Sin `max-width`: el ancho del contenido lo da `--page-gutter`, como en el Hero. Etiqueta con los mismos valores que la del Hero: `--font-mono`, `font-size` 0.75rem (`var(--font-size-eyebrow)`, 13 px, desde 1024 px), `line-height: 1.4`, `letter-spacing: 0.06em`, mayúsculas con `text-transform` y color `--color-text-muted`. Titular con los estilos globales de `h2`, `font-size` 1.875rem y `line-height: 1.12` (2.75rem y 1.1 desde 1024 px). Separaciones con `margin-top`: el titular 8/10 px y el muro 28/40 px.
- Muro: `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 16px`; desde 1024 px `grid-template-columns: repeat(auto-fit, minmax(calc((100% - 3 * 24px) / 4 - 1px), 1fr)); gap: 24px`. Igual que en las Cifras: siempre caben cuatro pistas y nunca cinco; `auto-fit` pliega las vacías y `1fr` estira las ocupadas (una entera, mitades, tercios, cuartos); con cinco o más, cuartos a la izquierda. El `- 1px` es holgura frente al redondeo de subpíxel. A 1440 px, (1136 − 72) / 4 = 266 px.
- Columna: `:host { display: flex; flex-direction: column; gap: 8px; min-width: 0 }` (10 px desde 1024 px); nombre en `--font-mono` 0.75rem/0.8125rem, `line-height: 1.8`, `overflow-wrap: anywhere` y `--color-text-muted`; `ul` en `flex` columna con el mismo `gap`.
- Ladrillo: `display: flex; align-items: center; min-height: 40px; padding-inline: 12px` (16 px desde 1024 px), borde de 1 px en todos los tipos para que midan igual, radio 6 px, texto 0.875rem/1rem con peso 600 e interlineado 1.2, y `overflow-wrap: anywhere` para que crezca sin cortar. Zigzag: impares con `margin-right: 16px` y pares con `margin-left: 16px` (24 px desde 1024 px); en una columna flex estirada todos pierden ese ancho y miden lo mismo: 242 px a 1440 px y 147 px a 390 px. Se aparta de Figma a propósito. Tipos: `solid` con fondo y borde `--color-bg-inverse` y texto `--color-text-on-inverse`; `accent` con fondo y borde `--color-action-accent-bg` y texto `--color-text-on-inverse`; `hollow` con fondo `--color-bg-page`, `border-style: dashed` y `border-color: var(--color-border-emphasis)` sueltos sobre el borde común de 1 px (jsdom no expande el atajo `border` con `var()`), y texto `--color-text-muted`, como en Figma (Brick 3:16).
- Medidas de Figma, fileKey `mk9u6AgoUF6niSC9CpCTgm`: Stack escritorio claro 4:69 y oscuro 5:225, móvil claro 20:182 y oscuro 20:446, Brick 3:16 (Sólido 3:10, Acento 3:12, Hueco 3:14).

## Decisiones

- El ladrillo es un `<li>` de la columna y no un componente propio: solo es texto con una clase y la alternancia depende de su posición en la lista; un componente añadiría un host entre `<ul>` y `<li>` (o un selector de atributo) sin aportar nada.
- La columna es un componente con `name` y `bricks` por inputs, frente a pintarla dentro de la sección: es la pieza reutilizable que pide el usuario y se prueba con `setInput` sin tocar los datos reales.
- Columna en `features/home/components/` y datos, interfaz y utilidad en `features/home/`, frente a `core/`: hoy solo los usa la portada.
- Filtrar en `getVisibleStackColumns` antes de pintar, frente a que cada columna se oculte sola: una columna oculta seguiría siendo un elemento del grid y `auto-fit` le daría su pista, y la regla de la constitución pide la lógica fuera de la plantilla y sin DOM.
- Repetir la regla `auto-fit` en el SCSS del Stack (con 24 px) frente a un mixin compartido con las Cifras (con 16 px): son dos líneas, cada componente tendría que importar el mixin por ruta relativa desde `src/styles/` y no hay más usos. Con un tercer uso, se saca a un mixin.
- Borde `dashed` nativo frente a un SVG o un `background` con degradados para clavar el trazo de 4 px y el hueco de 4 px: el SVG de fondo no puede leer variables CSS por tema y el SVG en línea añade un nodo por ladrillo. El trazo nativo mide unos 3 px de raya y 2 px de hueco, dentro de la tolerancia de ±2 px.
- Token nuevo `--color-border-emphasis` frente a reutilizar `--color-border-strong`: este ya existe con otros valores (`--slate-450` / `--navy-500`) y los de Figma, aprobados por el usuario, son `--slate-300` / `--slate-600`.
- Nombre visible con `aria-hidden` y `aria-label` en la lista, frente a `aria-labelledby` hacia el nombre visible: el nombre accesible tiene que ir sin la barra, y así no hace falta un `id` por columna.
- Otros datos en los tests con `Object.assign` sobre el campo protegido `columns` antes de `whenStable`, como en las Cifras, frente a un input o un token: no cambia el código de producción por un test.

## Riesgos

- La longitud del trazo de `dashed` depende del navegador (en Chrome, unos 3 px de raya y 2 px de hueco con borde de 1 px); si en otro navegador sale de ±2 px o el usuario lo quiere exacto, se pasa a un SVG en línea con `stroke-dasharray`.
- jsdom no calcula el grid ni la alternancia: los tests leen las reglas con `document.styleSheets` (el `calc()` puede aparecer como `calc(25% - 19px)`) y el reparto real se comprueba en el navegador.
- El sólido sobre la banda en oscuro tiene 1,11:1 de contraste de relleno; la spec lo admite como decorativo.
- La regla `auto-fit` queda duplicada en las Cifras y en el Stack con huecos distintos: si se cambia una, revisar la otra.
- Con cuatro columnas a 1024 px, los nombres o ladrillos largos pasan a dos líneas y la fila crece.

## Tests con Vitest y TestBed

- `STACK_COLUMNS`: se comprueba la forma de los datos y no su contenido: al menos una columna; nombres no vacíos, sin barra y sin repetir; cada ladrillo con tipo `solid`, `accent` o `hollow`. No se exige texto en los ladrillos, porque `getVisibleStackColumns` oculta los vacíos.
- `getVisibleStackColumns`: quita ladrillos con texto vacío o de solo espacios, quita la columna que se queda sin ladrillos, conserva el orden y no modifica la entrada.
- `StackColumnComponent` con `setInput`: nombre visible con la barra dentro de un elemento `aria-hidden="true"`; una `<ul role="list">` con `aria-label` igual al nombre sin barra; un `<li>` por ladrillo con su texto tal cual (corchetes incluidos) y la clase de su tipo; al cambiar los inputs cambia lo pintado; sin elementos enfocables ni enlaces. Estilos con `document.styleSheets`: `min-height: 40px`, impares con `margin-right` y pares con `margin-left`, los dos de 16 px fuera y 24 px dentro de `@media (min-width: 1024px)`, el hueco con `dashed` y `var(--color-border-emphasis)`, sin reglas `:hover`.
- `StackComponent` con los datos reales: un `<section>` con `aria-labelledby` que apunta al `<h2>` con el titular; la etiqueta «01 · Stack»; tantas `app-stack-column` como columnas visibles, en el orden de los datos; sin `<h1>`, `<img>`, `<script>` ni `<iframe>`.
- `StackComponent` con otros datos: 1, 2, 4, 5 y 9 columnas pintan ese número de `app-stack-column` en su orden.
- Estilos de la sección (con `document.styleSheets`): `padding-block` 56/88 px y `padding-inline` con `var(--page-gutter)`; muro con `repeat(2, minmax(0, 1fr))` y huecos 24/16 fuera de la consulta; dentro, la regla `auto-fit` con 24 px y `gap: 24px`.
- `HomeComponent`: `app-stack` es el hermano siguiente de `app-stats` y la portada sigue con un solo `<h1>`.
- En el navegador, en ambos temas: frente a Figma 4:69 y 5:225 a 1440 px (cuatro columnas de 266 px) y 20:182 y 20:446 a 390 px (dos columnas) ±2 px, incluidos trazo del discontinuo y tipografía, salvo la alternancia: zigzag con todos los ladrillos de 242 px a 1440 px y de 147 px a 390 px; reparto de 1 a 9 columnas clonando `app-stack-column` a 1440 y 1024 px; sin desplazamiento horizontal de 320 a 1920 px ni con zoom al 200 % sobre 640 px; HTML prerenderizado con el Stack; en el árbol de accesibilidad de Chrome, la sección con el titular y una lista con nombre por columna; Lighthouse sin violaciones de accesibilidad en ambos temas; sin paradas de foco nuevas; CSS de cada componente por debajo de 4 kB en `pnpm build`. VoiceOver lo prueba el usuario.
