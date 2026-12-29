# Plan 007 — Sobre mí

Status: implemented

## Archivos y responsabilidades

- `src/app/features/home/interfaces/about.interface.ts`: `AboutStage`, `NowItem`, `NowCard` y `About`, tal como los escribe el autor; `NowCardView` y `AboutSection`, lo que pintan los componentes ya resuelto.
- `src/app/features/home/constants/about.constants.ts`: `ABOUT`, con la historia de relleno de Figma, las tres etapas con sus marcadores, la tarjeta «/ahora» con «[FECHA]» y sus tres filas, y `cvUrl` vacía. Es el único sitio que se edita para cambiar la sección.
- `src/app/features/home/utils/about.utils.ts`: `getAboutSection`, que decide si hay tarjeta, si hay fecha y si hay CV, sin DOM.
- `src/app/features/home/components/now-card/`: `NowCardComponent` (`app-now-card`), la tarjeta «/ahora».
- `src/app/features/home/components/about/`: `AboutComponent` (`app-about`), la sección: encabezado, historia, trayectoria, enlace del CV y la tarjeta.
- `src/app/features/home/home.component.*`: `<app-about />` justo después de `<app-blog />`, con su test.
- `src/styles/_visually-hidden.scss`: mixin `visually-hidden` (posición absoluta, 1 × 1 px, `overflow: hidden`, `clip-path: inset(50%)` y `nowrap`), sin comentarios. Lo usan la tarjeta, `social-links.component.scss` y `stat-card.component.scss`, que cambian su regla copiada por el mixin.
- `src/styles/_section-heading.scss`: suma el mixin `section-link` con el estilo común de «Ver todos» (`inline-flex`, `min-height: 24px`, SemiBold 15/16 px, interlineado 1,2, `--color-text-accent`, sin subrayado y `overflow-wrap: break-word`). Lo usan el enlace del CV y `.all` en `projects.component.scss` y `blog.component.scss`, que conservan aparte sus reglas de `.top` y `.bottom`.

Cada componente lleva `.ts`, `.html`, `.scss` y `.spec.ts`; utilidad y constantes, su `.spec.ts`. No se tocan `_themes.scss`, `app.config.ts`, `url.utils.ts` ni el enlace «Sobre mí» del encabezado.

## API pública

- `AboutStage`: `{ readonly title: string; readonly years: string }`.
- `NowItem`: `{ readonly label: string; readonly value: string }`.
- `NowCard`: `{ readonly updated?: string; readonly items: readonly NowItem[] }`.
- `About`: `{ readonly story: string; readonly stages: readonly AboutStage[]; readonly now: NowCard; readonly cvUrl: string }`.
- `NowCardView`: `{ readonly updated: string | null; readonly items: readonly NowItem[] }`.
- `AboutSection`: `{ readonly story: string; readonly stages: readonly AboutStage[]; readonly now: NowCardView | null; readonly cvUrl: string | null }`.
- `ABOUT: About`.
- `getAboutSection(about: About): AboutSection`: historia y etapas tal cual y en su orden; `now` es `null` sin filas y, si hay, lleva las filas en su orden y la fecha recortada, o `null` si falta, está vacía o es de espacios; `cvUrl` recortada o `null`. No modifica la entrada.
- `NowCardComponent`: input `card: InputSignal<NowCardView>` (`input.required()`); sin outputs.
- `AboutComponent` y `HomeComponent`: sin inputs ni outputs.

## Estado y derivados

- `AboutComponent` expone `protected readonly section: AboutSection = getAboutSection(ABOUT)`, como Proyectos: los datos no cambian en la página, así que no hace falta `signal` ni `computed`. Los tests lo cambian con `Object.assign` antes del primer render.
- La sección se pinta siempre. La plantilla usa `@if` solo sobre lo que ya resuelve la utilidad: `section.stages.length`, `section.cvUrl` y `section.now`; la tarjeta, sobre `card().updated`. Nada compara ni recorta en la plantilla.

## Efectos secundarios del navegador

- No hay ninguno: nada de `window`, `document`, almacenamiento ni hora. El prerender genera toda la sección y se ve igual sin JavaScript.
- El enlace del CV usa `href` con `download` y sin `target`; no carga nada hasta que se pulsa. Nada de terceros ni dependencias nuevas.

## Plantilla y accesibilidad

- Sección: `<section aria-labelledby="about-title" id="sobre-mi">`, sin fondo ni borde, con relleno 56/96 px en vertical y `padding-inline: var(--page-gutter)`. Dentro, un `<div class="main">` con `<div class="heading">` (`<p class="eyebrow">04 · Sobre mí</p>` y `<h2 id="about-title">Bases sólidas, piezas que encajan</h2>`, con los mixins `eyebrow` y `title`), la historia en `<p class="story">`, la trayectoria y el enlace; después, si hay tarjeta, `<app-now-card [card]>`.
- Disposición: por debajo de 1024 px, sección y `.main` en columna con 20 px entre bloques, y la tarjeta al final a todo el ancho. Desde 1024 px, la sección pasa a fila con `align-items: flex-start` y 48 px de separación; `.main` va en `flex: 1 1 0`, `min-width: 0` y 24 px entre bloques; la tarjeta en `flex: none` con 380 px de ancho, sin `position: sticky`. Sin tarjeta, `.main` ocupa todo el ancho y `section:not(:has(app-now-card)) .story` lleva `max-width: 70ch` desde 1024 px.
- Historia: 16/18 px con interlineado 1,6 en `--color-text-body`.
- Trayectoria, solo si hay etapas: `<ul class="stages" role="list" aria-label="Trayectoria">` (el `role` devuelve la semántica que Safari quita con `list-style: none`), con `border-top` de 1 px `--color-border-default` y un `<li>` por etapa (`track $index`) con `border-bottom` igual. Cada `<li>` lleva `<span class="title">` (SemiBold 15/16 px, interlineado 1,2, `--color-text-primary`) y `<span class="years">` (mono 13/14 px, interlineado 1,8, `--color-text-muted`). Por debajo de 1024 px, columna con 4 px de separación y relleno vertical de 14 px. Desde 1024 px, relleno de 18 px y fila con `flex-wrap: wrap`, `justify-content: space-between` y 16 px entre columnas; el título en `flex: 1 1 16rem` y `min-width: 0`, así se estrecha y parte antes de que bajen los años; los años en `flex: none` y `white-space: nowrap`, que bajan solo si no caben junto a esos 16rem.
- Enlace del CV, solo si hay ruta: `<a class="cv" [href]="section.cvUrl" download>Descargar CV (PDF) <span aria-hidden="true">→</span></a>`, cuyo nombre accesible queda en «Descargar CV (PDF)». Estilo del mixin `section-link`, más `align-self: flex-start`, y el anillo global de foco.
- Tarjeta: `:host` en bloque; dentro, `<div class="card">` en columna con `--color-bg-surface`, borde 1 px `--color-border-default`, radio 16 px, relleno 22/32 px y 14/18 px entre bloques. Sin `aside` ni `region`, que fallan en AXE dentro de una sección con nombre.
- Cabecera de la tarjeta: `<div class="head">` en `flex` con `flex-wrap: wrap`, `justify-content: space-between`, `align-items: baseline` y 16 px entre columnas. `<h3>/ahora</h3>` mono 12/13 px, interlineado 1,4, espaciado 0,06 em, `uppercase`, peso 400 y `--color-text-muted`. Si hay fecha, `<p class="updated">` mono 12 px con interlineado 1,8 en `--color-text-muted`, con `margin-left: auto` y `text-align: right`: si no cabe, baja entera y sigue a la derecha, y parte entre palabras. Dentro, `<span aria-hidden="true">act. </span><span class="visually-hidden">actualizado </span>` y la fecha, así se ve «act. [FECHA]» y se lee «actualizado [FECHA]».
- Filas: `<dl>` en columna con 14/18 px de separación y un `<div class="row">` por fila (`track $index`) con `<dt>` (13 px, interlineado 1,6, `--color-text-muted`) y `<dd>` (SemiBold 16/17 px, interlineado 1,2, `--color-text-primary`, sin margen), separados 2/4 px.
- Textos largos: `overflow-wrap: anywhere` en historia, títulos, años por debajo de 1024 px, fecha, etiquetas y valores; el enlace, con el `break-word` del mixin. El texto oculto de «actualizado» usa el mixin `visually-hidden`. El orden del DOM coincide con el visual en todos los anchos.

## Tokens

- Existen todos con su nombre: bg/surface, border/default, text/body, text/primary, text/muted y text/accent, más `--font-mono` y el anillo `--color-focus-ring`. No se crea ninguno. En oscuro la tarjeta se distingue solo por `--color-border-default`, como acepta la spec.

## Decisiones

- Dos componentes, sección y tarjeta, frente a uno solo o uno más por etapa: la tarjeta tiene su propia cabecera y lista, se prueba aparte y reparte el CSS para no pasar de 4 kB; una etapa son dos textos en un `<li>` y no merece componente.
- Un único objeto `ABOUT`, frente a cuatro constantes sueltas: un solo sitio que editar y un solo argumento para la utilidad.
- `getAboutSection` con su test, frente a recortar en el componente: hay tres decisiones (tarjeta, fecha y CV) y la regla del proyecto deja la lógica fuera del componente.
- Ruta del CV validada con una expresión en el test de las constantes (vacía, o una sola `/` al inicio, sin espacios, `?` ni `#`, y terminada en `.pdf` en minúsculas), frente a un validador nuevo en `core/utils/`: solo la usa ese test, y `isValidUrl` no sirve porque acepta direcciones externas.
- «act.» en `aria-hidden` con «actualizado» en un texto oculto a la vista, frente a `<abbr title>`, cuyo `title` casi ningún lector lee, o `aria-label` en un `<p>`, que ARIA no permite.
- Filas en `<dl>` con un `<div>` por par, frente a una lista de párrafos: la spec pide pares de etiqueta y valor, y el `<div>` agrupa cada par para el espaciado.
- Etapas con dos `<span>`, frente a un `<h3>` por etapa: añadiría encabezados que la spec no pide junto al de «/ahora».
- Nombre de la trayectoria con `aria-label`, frente a un encabezado oculto: es lo que pide la spec sin otra copia de texto.
- Base de 16rem en el título de la etapa con `min-width: 0`, frente a `flex: 1 1 0`, que con `overflow-wrap: anywhere` no dejaría bajar nunca los años y con `break-word` desbordaría con una palabra larga.
- Límite de 70ch con `:has()` en CSS, frente a una clase calculada en la plantilla o un campo más en `AboutSection`: la plantilla sigue sin cálculos y el caso sin tarjeta ya lo marca su ausencia.
- Validación solo en el test de las constantes, frente a filtrar en tiempo de ejecución: los datos son del autor y la spec pide que falle un test.

- Mixin `visually-hidden` en su propio parcial, frente a una tercera copia en la tarjeta: la regla del proyecto es extraer al tercer uso (redes, cifras y tarjeta). Va sin comentarios porque Sass los copiaría al CSS de cada componente, y el CSS de redes y cifras queda igual.
- Mixin `section-link` en `_section-heading.scss`, frente a copiar el estilo una vez más: el enlace del CV es su tercer uso, tras Proyectos y Blog. Lleva solo lo común; `.top` y `.bottom` se quedan en cada sección, así que su CSS compilado no cambia.

## Riesgos

- Unos años muy largos desde 1024 px no se parten, como pide la spec, y podrían desbordar la columna; se asume que son cortos.
- `:has()` necesita navegadores recientes; en uno antiguo, sin tarjeta, la historia ocupa todo el ancho.
- Con `download`, una ruta a un PDF que no existe guarda la 404 de la app como PDF falso: solo se ve en el navegador.
- Presupuesto de 4 kB: la sección es la más pesada (dos disposiciones y la trayectoria); se mide en `pnpm build`.

## Tests con Vitest y TestBed

Los tests no fijan los datos reales: miran su forma o sacan lo esperado de `ABOUT` y `getAboutSection`. Los datos inventados de cada test sí pueden ser fijos. Los estilos se leen con el `declared()` de Proyectos sobre `document.styleSheets`, y `:has()` por su `selectorText`.

- Constantes: historia no vacía tras recortar; cada etapa con título y años no vacíos; cada fila con etiqueta y valor no vacíos; fecha, si existe, de tipo texto; `cvUrl`, recortada antes de comprobarla, vacía o interna terminada en `.pdf` según la expresión del test, que se comprueba también con rutas inventadas buenas y malas (externa, `//`, `.PDF`, con `?`).
- `getAboutSection`: historia y etapas en su orden; sin filas, `now` es `null` aunque haya fecha; fecha que falta, vacía o de espacios como `null` y recortada si no; `cvUrl` vacía o de espacios como `null` y recortada si no; no modifica la entrada.
- `NowCardComponent`: un `<h3>` «/ahora» y ningún `aside` ni `role="region"`; con fecha, el `<p>` con «act.» en `aria-hidden`, «actualizado» en `.visually-hidden` y la fecha; sin fecha, sin ese `<p>`; un `<dt>` y un `<dd>` por fila en su orden; medidas, tokens, `uppercase` y el `flex-wrap` de la cabecera en cada ancho.
- `AboutComponent`: `<section id="sobre-mi">` nombrada por el `<h2>`; etiqueta; historia; lista «Trayectoria» con `role="list"` y un `<li>` por etapa; tarjeta presente y sin enlace del CV con los datos reales. Con `Object.assign` sobre `section`: sin etapas, sin lista; sin tarjeta, sin `app-now-card`; con ruta, un enlace con `download`, su `href`, sin `target`, nombre «Descargar CV (PDF)» y flecha en `aria-hidden`. Con `document.styleSheets`: fila de 48 px y tarjeta de 380 px desde 1024 px, huecos de 20/24 px, rellenos, `nowrap` de los años solo desde 1024 px, `min-height: 24px` del enlace y la regla de 70ch.
- `HomeComponent`: `app-about` justo después de `app-blog` y un solo `<h1>`.
- Mixins: los tests de redes, cifras, Proyectos y Blog siguen en verde sin tocarlos, y el CSS compilado de esos cuatro componentes se compara antes y después con el sass de `node_modules`, como en la 006: debe salir idéntico.

En el navegador, en `pnpm start` y `pnpm preview`, en los dos temas:

- Figma ±2 px en claro a 1440 y 390 px, en estructura y medidas: rellenos de sección, columnas, tarjeta, etapas y huecos.
- De 320 a 1439 px y con zoom al 200 % sobre 640 px, sin desplazamiento horizontal ni cortes, también con palabras largas de prueba; desde 1024 px, años en la fila y bajando solo con un título de prueba que no cabe; sin filas de prueba, la historia a unos 70 caracteres.
- Sin JavaScript, la sección completa en el HTML prerenderizado.
- Árbol de accesibilidad de Chrome y Lighthouse sin violaciones en los dos temas, fijando `sui-theme` y emulando `colorScheme`; «act.» se anuncia como «actualizado». CSS de cada componente por debajo de 4 kB en `pnpm build`.
- Con un PDF de prueba en `public/`, el enlace lo descarga (o lo abre en iOS) y no guarda la 404; hoy no hay CV. VoiceOver, Safari y Firefox los prueba el usuario.
