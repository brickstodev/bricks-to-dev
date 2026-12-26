# Plan 004 — Stack

Status: approved

## Archivos y responsabilidades

- `src/app/features/home/types/stack-icon.types.ts`: `StackIcon`, los dieciocho slugs de icono.
- `src/app/features/home/interfaces/stack-column.interface.ts`: `StackBrick` (texto, tono e icono opcional) y `StackColumn` (nombre y ladrillos).
- `src/app/features/home/constants/stack.constants.ts`: `STACK_COLUMNS` y `STACK_ICON_PATHS` con las dieciocho rutas. Es el único sitio que se edita a mano para cambiar tecnologías, tonos, iconos o columnas.
- `src/app/features/home/utils/stack.utils.ts`: `getVisibleStackColumns`, que recorta los nombres de columna y quita ladrillos vacíos y columnas sin ladrillos.
- `src/app/features/home/components/stack-column/`: `StackColumnComponent` (`app-stack-column`), la columna: pinta el nombre con la barra, o nada si está vacío, y la lista de ladrillos que recibe, con su icono si lo llevan. No filtra ni normaliza.
- `src/app/features/home/components/stack/`: `StackComponent` (`app-stack`), la sección: banda, etiqueta, titular y el muro con una `app-stack-column` por columna visible.
- `src/app/features/home/home.component.*`: `<app-stack />` justo después de `<app-stats />`, con su test.
- `src/styles/_themes.scss`: `--brick-001` … `--brick-005` (fondos), `--brick-border-001` … `--brick-border-005` (bordes) y `--brick-dark-icon-filter`, con su valor claro en `:root, [data-theme='light']` y el oscuro en `@mixin dark-theme`. Claro: fondos `#eef3fc`, `#e3ecfb`, `#d6e3fa`, `#c7d8f8`, `#b6ccf5`; bordes `#d3def3`, `#c3d3f0`, `#b0c5ec`, `#9cb6e7`, `#86a5e0`; filtro `brightness(0)`. Oscuro: fondos `#111e36`, `#152544`, `#1a3059`, `#1f3b6e`, `#234785`; bordes `#1b2f54`, `#223b6b`, `#294a87`, `#3159a3`, `#3869bd`; filtro `none`.
- `public/icons/tech/`: los dieciocho SVG, uno por slug y con su nombre.

Iconos:

- De Simple Icons 16.41.0 (CC0), descargados a mano una sola vez desde el paquete publicado, sin dependencia: `html5.svg`, `sass.svg`, `javascript.svg`, `typescript.svg`, `angular.svg` (con el degradado del press kit de angular.dev en `objectBoundingBox`), `tailwindcss.svg` y `reactivex.svg`, de 312 B a 2723 B; `nodedotjs.svg` `#5FA04E` (1591 B), `nestjs.svg` `#E0234E` (6301 B), `mongodb.svg` `#47A248` (510 B), `postgresql.svg` `#4169E1` (5185 B), `ionic.svg` `#3880FF` (689 B), `capacitor.svg` `#119EFF` (289 B), `android.svg` `#3DDC84` (1067 B), `apple.svg` `#FFFFFF` (635 B), `linux.svg` `#FCC624` (5448 B) y `proxmox.svg` `#E57000` (1471 B).
- `windows.svg` (169 B), dibujo propio del sitio (Windows no está en Simple Icons): cuatro cuadrados iguales en `#0078D4` sobre `viewBox="0 0 24 24"`, de 11,4 de lado con 1,2 de separación. Un solo camino: `M0 0h11.4v11.4H0zm12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zm12.6 0H24V24H12.6z`.
- Todos sin `role` ni `<title>`, con `fill` fijo en el `<svg>` con el hex de la marca y con `xmlns` y `viewBox="0 0 24 24"`. Todos pesan menos de 3 kB salvo `nestjs.svg`, `linux.svg` y `postgresql.svg`, que se aceptan sin recortar.
- Licencia: CC0 no exige atribución, así que no hay archivo de licencia. Las marcas siguen siendo de sus dueños: se usan solo para nombrar la tecnología, con su forma y su color oficial.

## API pública

- `StackIcon`: `'html5' | 'sass' | 'javascript' | 'typescript' | 'angular' | 'tailwindcss' | 'reactivex' | 'nodedotjs' | 'nestjs' | 'mongodb' | 'postgresql' | 'ionic' | 'capacitor' | 'android' | 'apple' | 'linux' | 'windows' | 'proxmox'`. Cada slug es también el nombre de su archivo.
- `StackBrick`: `{ readonly text: string; readonly type: 'first-tone' | 'second-tone' | 'third-tone' | 'fourth-tone' | 'fifth-tone'; readonly icon?: StackIcon }`.
- `StackColumn`: `{ readonly name: string; readonly bricks: readonly StackBrick[] }`. El nombre va sin la barra y puede estar vacío.
- `STACK_COLUMNS: readonly StackColumn[]`.
- `STACK_ICON_PATHS: Readonly<Record<StackIcon, string>>`, con `'/icons/tech/<slug>.svg'` para cada slug.
- `getVisibleStackColumns(columns: readonly StackColumn[]): StackColumn[]`: devuelve cada columna con `name: column.name.trim()` y sin los ladrillos vacíos o de solo espacios, y quita las columnas que se quedan sin ladrillos; no modifica la entrada.
- `StackColumnComponent`: inputs `name: InputSignal<string>` y `bricks: InputSignal<readonly StackBrick[]>`, los dos `input.required()`; sin outputs.
- `StackComponent` y `HomeComponent`: sin inputs ni outputs.

Iconos por ladrillo en los datos: en «front» HTML `html5`, «CSS - SCSS» `sass`, JavaScript `javascript`, TypeScript `typescript`, Angular `angular`, Tailwind `tailwindcss` y RxJs `reactivex`; en «back» NodeJS `nodedotjs`, TypeScript `typescript`, NestJS `nestjs`, MongoDB `mongodb` y SQL `postgresql`; en «móvil» Ionic `ionic`, Capacitor `capacitor`, Android `android` e iOS `apple`; en «administración de sistemas» Linux `linux`, Windows `windows` y VMs `proxmox`.

## Estado y derivados

- Sin estado ni signals propios más allá de los inputs: todo es texto fijo.
- `StackComponent` expone `protected readonly columns: readonly StackColumn[] = getVisibleStackColumns(STACK_COLUMNS)`, ya con los nombres recortados, y la plantilla lo recorre con `@for (column of columns; track $index)`.
- `StackColumnComponent` recorre `bricks()` con `track $index` y expone `protected readonly STACK_ICON_PATHS`.
- El tono, la alternancia y el reparto salen del CSS: la clase del tono en cada `<li>`, su posición (`:nth-child(odd)` y `:nth-child(even)`) y el número de columnas pintadas.

## Efectos secundarios del navegador

- Ninguno: no se lee `window`, `document`, `matchMedia` ni la hora. El prerender genera el HTML completo, con los `<img>`, y el texto y los iconos se ven sin JavaScript.
- Las rutas de los iconos son absolutas (`/icons/tech/…`) y el build copia `public/` tal cual: valen igual en el prerender, en el SSR del Worker y en cualquier ruta, y el Worker las sirve como assets estáticos.
- El `<img>` lleva `width` y `height` y el nombre vacío reserva una línea con `min-height: 1lh`: no hay saltos de diseño.
- Nada de terceros ni dependencias nuevas.

## Plantilla y accesibilidad

- Sección: `<section aria-labelledby="stack-title">` con `<p class="eyebrow">01 · Stack</p>`, `<h2 id="stack-title">` y `<div class="wall">` con las columnas.
- Columna: `<p aria-hidden="true" class="name">{{ name() ? name() + '/' : '' }}</p>` y `<ul [attr.aria-label]="name() || null" role="list">`. Con nombre, la lista se anuncia con él sin la barra y el nombre visible no se lee dos veces; sin nombre, el párrafo queda vacío y la lista sin nombre accesible. Como el nombre llega recortado, un nombre de solo espacios se comporta igual que uno vacío.
- Ladrillo: `<li [class]="brick.type">` con, si lo lleva, `<img [src]="STACK_ICON_PATHS[brick.icon]" alt="" aria-hidden="true" height="16" width="16" />` delante del texto, sin `<span>`. Se lee solo con su texto; el tono, el desplazamiento y el icono no se anuncian. Nada enfocable, ni enlaces ni `:hover`.
- Estilos de la columna: `.name` en `--font-mono` 0.75rem/0.8125rem, `line-height: 1.8`, `min-height: 1lh`, `overflow-wrap: anywhere` y `--color-text-muted`. `li` con `min-height: 40px`, `padding-inline` 8/12/16 px (base, desde 360 y desde 1024 px), `border: 1px solid`, radio 6 px, texto 0.875rem/1rem con peso 600 e interlineado 1.2, `gap: 8px`, `align-items: center` y zigzag con `margin-right` en impares y `margin-left` en pares, 16/24 px. Cada tono, `.first-tone` … `.fifth-tone`, pone `background: var(--brick-00N)`, `border-color: var(--brick-border-00N)` y `color: var(--color-text-primary)`, navy-900 en claro y `#eef2f8` en oscuro. `img` de 14 px y 16 px desde 1024 px con `flex-shrink: 0`; `img[src$='/apple.svg']` e `img[src$='/linux.svg']` con `filter: var(--brick-dark-icon-filter)`, que vuelve negros la manzana blanca y Tux en el tema claro.
- Estilos de la sección y del muro: banda con `--color-bg-surface` y `border-block` de 1 px, relleno 56/88 px, dos columnas por debajo de 1024 px y la regla `auto-fit` con 24 px desde 1024 px.

## Decisiones

- Trim en `getVisibleStackColumns`, frente a un `computed` con el nombre recortado en `StackColumnComponent` o una función aparte que la plantilla llame: la utilidad ya recorre las columnas y prepara lo visible, así que basta con recortar en el mismo `map`. El `computed` metería lógica en el componente, que la regla de estructura saca a los `*.utils.ts`. Consecuencia aceptada: un nombre con espacios pasado a mano a `app-stack-column` no se recorta; hoy solo la usa la sección.
- `track $index` en las columnas, frente a `track column.name`: con tres columnas sin nombre las claves se repiten y Angular avisa en consola de claves duplicadas. Las columnas son fijas y no se reordenan, así que el índice basta.
- Tonos `--brick-00N` con un valor por tema en el bloque claro y en `@mixin dark-theme`, frente a dejarlos fijos en la paleta primitiva de `:root`: los ladrillos oscuros pesan demasiado sobre la página clara, y con el mismo nombre de token en los dos temas el componente no cambia.
- Texto con `--color-text-primary`, frente a un token propio de los ladrillos: ese token ya da el contraste AA sobre los fondos de cada tema y sigue al resto de textos del sitio.
- Manzana y Linux en negro con `filter` y un token por tema sobre `img[src$='/apple.svg']` e `img[src$='/linux.svg']`, frente a un segundo SVG negro o una máscara con `currentColor`: no añade archivos ni cambia los datos ni la plantilla, y en oscuro el filtro vale `none`.
- Slug `apple` para iOS, frente a `ios`: es el slug de Simple Icons y el archivo se llama como su slug, igual que `html5` para HTML o `postgresql` para SQL; el test de rutas exige que coincidan.
- Windows como dibujo propio de cuatro cuadrados, frente a otra fuente de iconos o una dependencia: no está en Simple Icons, y un camino de cuatro rectángulos no necesita nada más.
- `nestjs.svg`, `linux.svg` y `postgresql.svg` se quedan con su peso, frente a recortar decimales del camino: el recorte arriesga la forma y los tres juntos suman menos de 17 kB servidos como assets estáticos.
- Ladrillo como `<li>` y no componente; columna como componente con inputs; todo en `features/home/` porque solo lo usa la portada; icono como slug con `Record` de rutas y no la ruta en los datos ni compuesta en la plantilla; `<img>` con color fijo y no máscara ni SVG en línea; SVG descargados a mano y no la dependencia `simple-icons`; filtrar antes de pintar; relleno de 8 px por debajo de 360 px; regla `auto-fit` repetida y no mixin hasta un tercer uso; nombre visible `aria-hidden` con `aria-label` en la lista y no `aria-labelledby`; otros datos en los tests con `Object.assign`; existencia de los SVG comprobada en el navegador y no en Vitest.

## Riesgos

- Contraste del texto: de 15,4:1 a 10,6:1 en claro y de 14,8:1 a 8,1:1 en oscuro, del primer al quinto tono; todo por encima de AA.
- Contraste de los iconos: en oscuro, PostgreSQL, Windows, RxJS y el violeta de Angular apenas se ven sobre los tonos más claros; en claro, JavaScript (1,2:1), Android (1,6:1) y Tailwind (2,0:1). Aceptado como decorativo por el usuario: mantienen su color de marca.
- El filtro depende de que los archivos se sigan llamando `apple.svg` y `linux.svg`: si cambia un slug, hay que cambiar el selector.
- Windows es un dibujo propio que imita una marca: no es el archivo oficial de Microsoft y puede diferir algo de él a 16 px.
- Hay tres columnas sin nombre con el mismo contenido (Figma y [Despliegue]): se ven repetidas hasta que el autor las rellene.
- «administración de sistemas/» ocupa dos líneas por debajo de 1024 px y desalinea su fila: aceptado.
- «administración» es de las palabras más largas de los datos: por debajo de 310 px puede partirse por dentro; se admite.
- jsdom no calcula el grid, la alternancia, los tamaños ni `1lh`, ni avisa de claves duplicadas: los tests leen las reglas con `document.styleSheets` y el resultado real se ve en el navegador.

## Tests con Vitest y TestBed

Los tests no fijan valores de los datos reales: miran su forma o derivan lo esperado de ellos. En total, 152 tests en el proyecto.

- `STACK_COLUMNS`: al menos una columna, nombres sin barra y sin repetir comparados recortados y descartando los vacíos, cada ladrillo con uno de los cinco tonos y cada icono con su ruta en `STACK_ICON_PATHS`; `STACK_ICON_PATHS` con `/icons/tech/<slug>.svg` en cada entrada.
- `getVisibleStackColumns`: quita los ladrillos vacíos o de solo espacios, aunque lleven icono, y las columnas sin ladrillos; conserva el orden y el icono; devuelve vacío un nombre de solo espacios o tabuladores y recortado uno con espacios alrededor; no modifica la entrada.
- `StackColumnComponent`: nombre con barra en un elemento `aria-hidden`; lista `role="list"` con `aria-label` sin barra; con nombre vacío, párrafo vacío y lista sin `aria-label`; un `<li>` por ladrillo con su texto y la clase de su tono; icono como primer hijo con `alt=""`, `aria-hidden`, 16 × 16 y `src` de `STACK_ICON_PATHS`; un test por tono con su `var(--brick-00N)`, su `var(--brick-border-00N)` y `var(--color-text-primary)`; solo los iconos `apple.svg` y `linux.svg` con `filter: var(--brick-dark-icon-filter)`; medidas, relleno, zigzag e icono con `declared`; sin `:hover` ni elementos enfocables.
- `StackComponent`: sección con el titular, etiqueta, una columna por columna visible con su `aria-label` o sin él, dos columnas sin nombre pintadas las dos y sin `aria-label`, un `<img>` por ladrillo visible con icono, 1, 2, 4, 5 y 9 columnas con `Object.assign`, y los estilos de la banda y del muro.
- `HomeComponent`: `app-stack` justo después de `app-stats` y un solo `<h1>`.

En el navegador, en `pnpm start` y `pnpm preview`, en los dos temas:

- Los dieciocho iconos con su color (el degradado en Angular; la manzana de iOS blanca en oscuro y negra en claro; Linux negro en claro) y los cinco tonos de cada tema con el texto principal del tema.
- Las ocho columnas a 1440, 1024 y 390 px; las columnas sin nombre alineadas con las de nombre de su fila.
- A 310, 320 y 359 px ninguna palabra de los datos se parte por dentro (se cuentan las líneas de `Range.getClientRects()` desde después del `<img>` y se comparan con las palabras) y no hay desplazamiento horizontal.
- Cada `/icons/tech/<slug>.svg` responde 200, la consola no muestra 404 ni avisos de claves duplicadas y el HTML prerenderizado trae los `<img>`.
- Árbol de accesibilidad de Chrome: una lista por columna, las sin nombre sin nombre accesible, y los ladrillos solo leen su texto; Lighthouse sin violaciones de accesibilidad en ningún tema, con la clave `sui-theme` fijada y `colorScheme` emulado antes de cada auditoría; CSS de cada componente por debajo de 4 kB en `pnpm build`. VoiceOver, Safari y Firefox los prueba el usuario.
