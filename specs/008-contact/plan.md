# Plan 008 — Contacto

Status: implemented

## Archivos y responsabilidades

- `src/app/features/home/interfaces/contact.interface.ts`: `Contact`, los datos tal como los escribe el autor.
- `src/app/features/home/constants/contact.constants.ts`: `CONTACT`, con el titular y el texto de Figma tal cual (con «[24–48 h]») y el email confirmado por el autor. Es el único sitio donde vive el email real y el único que se edita para cambiar la sección.
- `src/app/features/home/utils/contact.utils.ts`: `isValidEmail`, la regla estricta de la spec, y `getContactEmail`, que da el email recortado o `null`, sin DOM.
- `src/app/features/home/components/contact/`: `ContactComponent` (`app-contact`), la sección con el bloque oscuro.
- `src/app/features/home/home.component.*`: `<app-contact />` justo después de `<app-about />`, con su test.
- `src/app/layout/header/header.component.ts`: en su `afterNextRender`, fija el desplazamiento de `ViewportScroller` a la altura del encabezado, para que el ancla quede justo debajo de él. Su spec suma los tests de «Hablemos».

Componente con `.ts`, `.html`, `.scss` y `.spec.ts`; utilidad y constantes con su `.spec.ts`. No se tocan `_themes.scss`, `_section-heading.scss`, `_layout.scss`, `app.config.ts`, la plantilla ni el SCSS del encabezado.

## API pública

- `Contact`: `{ readonly title: string; readonly text: string; readonly email: string }`.
- `CONTACT: Contact`.
- `isValidEmail(email: string): boolean`: recorta y aplica la definición de la spec: como máximo 254 caracteres, ASCII visible, exactamente una «@», parte local y dominio no vacíos, sin espacios ni `? & # % ,`, sin puntos al principio, al final o seguidos, y dominio con al menos un punto. Vacío o de espacios da `false`.
- `getContactEmail(email: string): string | null`: el email recortado si es válido; si no, `null`.
- `ContactComponent` y `HomeComponent`: sin inputs ni outputs.

## Estado y derivados

- `ContactComponent` expone `protected readonly CONTACT: Contact = CONTACT` y `protected readonly email: string | null = getContactEmail(CONTACT.email)`, como Sobre mí: los datos no cambian en la página, así que no hace falta `signal` ni `computed`. Los tests cambian `email` con `Object.assign` antes del primer render.
- La plantilla solo hace `@if (email)`; nada recorta ni valida en ella.

## Efectos secundarios del navegador

- La sección no tiene ninguno: el prerender la genera entera y se ve igual sin JavaScript. El `mailto:` no carga nada hasta que se pulsa, y no hay nada de terceros.
- El encabezado llama a `setOffset(() => [0, alto del host])` dentro de su `afterNextRender`, así que no corre en el prerender. El alto se lee en cada desplazamiento, no al arrancar, y sigue al encabezado si cambia de tamaño.
- No se llama a `scrollToAnchor` a mano: lo hace el router también con la misma dirección.

## Plantilla y accesibilidad

- `<section aria-labelledby="contact-title" id="contacto">` con `padding-inline: var(--page-gutter)`, sin relleno arriba y con 56/96 px abajo. Dentro, `<div class="block">` en columna con 16/18 px de hueco, relleno 28/22 px (56 px desde 1024 px), radio 18/20 px, `--color-bg-inverse` y borde de 1 px `--color-border-inverse`.
- Hijos del bloque, en este orden: `<p class="prompt">$ bricks build <span class="flag">--idea</span> tuya</p>`, `<h2 id="contact-title">` con `CONTACT.title`, `<p class="text">` con `CONTACT.text` y, solo con email, `<div class="actions">`, que con los datos reales se muestra. Sin email válido, el bloque termina en el párrafo y no queda hueco porque `.actions` no existe.
- Acciones: `<a aria-label="Escríbeme por correo" class="write text-label" href="mailto:{{ email }}">Escríbeme</a>` y `<p class="email">{{ email }}</p>`, texto sin enlace y seleccionable. La regla de la spec excluye `? & # % ,` y espacios, así que el email va sin codificar.
- HTML: el prompt, el `<h2>` y el párrafo van seguidos, por ser de una línea; una línea en blanco entre el párrafo y el `@if`, que ocupa varias; el enlace y el email, de una línea cada uno, van seguidos.
- Prompt: mono 12/13 px, interlineado 1,8, `--color-code-prompt`; `.flag` en `white-space: nowrap`, así baja entero si no cabe y el resto parte entre palabras.
- Titular: el `h2` global ya da peso 800 y espaciado -0,035 em; aquí 30 px con interlineado 1,1 y, desde 1024 px, 44 px con 1,08, `--color-text-on-inverse` y `overflow-wrap: anywhere`.
- Texto: 15/17 px, interlineado 1,6, `--color-text-on-inverse-muted`, `max-width: 70ch` en todos los anchos.
- Acciones por debajo de 1024 px: columna con 16 px de hueco; el botón ocupa todo el ancho con el texto centrado y el email debajo, alineado a la izquierda. Desde 1024 px: fila con `flex-wrap: wrap`, `align-items: center`, 16 px de hueco, alineada a la izquierda; el botón en `flex: none`.
- Botón: `inline-flex` centrado, relleno 16/24 px, radio 10 px, `--color-action-accent-bg` y `--color-action-accent-fg`, sin subrayado, y `--color-action-accent-bg-hover` en `:hover`. La clase global `text-label` da SemiBold 16 px con interlineado 1,2. Mide unos 51 px de alto, por encima de 24 × 24. Foco: el anillo global (2 px, `outline-offset: 2px`), que deja entre anillo y botón una franja del fondo del bloque, como pide la spec.
- Email: mono 14/15 px, interlineado 1,8, `--color-text-on-inverse`, `overflow-wrap: anywhere` y sin `hyphens`. En la fila, el salto de línea de `flex-wrap` usa su ancho natural: si no cabe junto al botón, baja; en su línea, parte por cualquier carácter sin guiones y lo copiado queda intacto.
- El orden del DOM coincide con el visual en todos los anchos. Sin `aside` ni `region` dentro de la sección.

## Decisiones

- «Hablemos» con la dirección ya en «/#contacto»: no se cambia el clic y se cubre solo con tests, que pasaron sin llamar a mano a `scrollToAnchor('contacto')`. En Angular 22, cuando el router ignora una navegación a la misma dirección emite `NavigationSkipped`, y su `RouterScroller` responde con un `Scroll` que lleva el ancla y llama a `scrollToAnchor('contacto')`. Es lo mismo que ya demuestra el test del encabezado en el que un enlace del menú a la página actual desplaza a `[0, 0]`. En el menú, el orden es: `onNavigate` borra `_scrollBeforeMenu` y llama a `_closeMenu`, que hace `location.back()`; el `popstate` llega a `_closeNow`, que cierra el menú (quita el `overflow: hidden` de `html`) y enfoca el botón; `_scrollToRestore` queda en `null`, así que el encabezado no restaura nada; y el `Scroll` del router llega después, en un `setTimeout`/`requestAnimationFrame`, y desplaza ya con el menú cerrado. Descartada la opción de llamar a mano a `ViewportScroller.scrollToAnchor` en el clic: duplica lo que hace el router y en el menú se adelantaría al cierre. Descartado `withRouterConfig({ onSameUrlNavigation: 'reload' })`: toca la configuración global, vuelve a ejecutar la navegación de todas las rutas y `app.config.ts` no se toca.
- Desplazamiento bajo el encabezado con `ViewportScroller.setOffset` y el alto real del encabezado tras el render, para todas las anclas del router, frente a confiar en el `scroll-padding-top` de `_layout.scss`: `scrollToAnchor` usa `window.scrollTo` con su propio desplazamiento (por defecto 0), que no tiene en cuenta `scroll-padding`. Sin él, la sección, que no tiene relleno arriba, quedaría tapada por los 69/77 px del encabezado fijo. Va en el encabezado, que es quien conoce su alto, frente a leer `--header-height` con `getComputedStyle`: el alto real también vale si el encabezado crece. Afecta a todas las anclas del router, que hoy son solo «Hablemos».
- `isValidEmail` y `getContactEmail` en `features/home/utils/contact.utils.ts`, frente a `core/utils/`: solo los usan esta sección y su test de datos.
- Dos funciones, frente a solo `isValidEmail`: con una sola, el recorte y la comparación quedarían en el componente, y la regla del proyecto deja la lógica fuera.
- El prompt en la plantilla y no en los datos, como el titular de Sobre mí: la spec solo pide titular, texto y email en los datos, y así el `nowrap` de «--idea» va en su `<span>`.
- Titular con medidas propias, frente al mixin `section-heading.title`: el mixin da interlineado 1,12/1,1 y margen superior de 8/10 px, y Figma pide 1,1/1,08 sin margen, porque el hueco lo da el bloque.
- Estilo del botón propio, frente a sacar un mixin con «Hablemos» del encabezado: solo comparten fondo, color, radio y subrayado; cambian el relleno y el hover, y la spec no toca el encabezado.
- Anillo de foco global, frente a uno propio: ya deja la franja del fondo del bloque entre anillo y botón. En claro mide 3,21:1 frente al bloque, como se aceptó en la clarificación.
- Email en `<p>` de texto, frente a un segundo enlace `mailto:`: la spec lo pide seleccionable y sin enlace.
- Email alineado a la izquierda bajo el botón en móvil, frente a centrarlo como el texto del botón: así aparece en el diseño móvil de Figma.
- Validación de los datos en el test de las constantes, frente a avisar en tiempo de ejecución: los datos son del autor y la spec pide que falle un test. Aun así, `getContactEmail` oculta las acciones si el email no es válido.

## Riesgos

- Si una versión futura de Angular dejara de desplazar con la dirección ya en «/#contacto», los tests del encabezado lo detectan; hoy el router lo hace solo, en los tests y en el navegador.
- Con el menú abierto, el `Scroll` del propio clic llega mientras `html` tiene `overflow: hidden`; el desplazamiento por código funciona igual y el del `popstate` lo repite con el menú cerrado.
- Al final de la página, el navegador no puede desplazar más: la sección se ve entera pero su borde de arriba no llega al encabezado, como admite la spec.
- Presupuesto de 4 kB por componente: la sección es pequeña; se mide en `pnpm build`.

## Tests con Vitest y TestBed

Los tests no fijan los datos reales: miran su forma o sacan lo esperado de `CONTACT` y `getContactEmail`; el email real solo vive en los datos. Los emails de prueba usan solo `example.com`. Los estilos se leen con el `declared()` de Sobre mí sobre `document.styleSheets`; `:hover` y `:focus-visible`, por su `selectorText`.

- Constantes: titular y texto no vacíos tras recortarlos; `email` de tipo texto y, si no está vacío tras recortarlo, válido según `isValidEmail`.
- `isValidEmail`: aceptados `ana@example.com`, `ana.lopez@mail.example.com`, uno con espacios alrededor y uno de 254 caracteres. Rechazados: vacío, de espacios, sin «@», con dos «@», sin parte local o sin dominio, dominio sin punto, puntos al principio, al final o seguidos (en la parte local y en el dominio), con un espacio dentro, con cada uno de `? & # % ,`, con un carácter no ASCII y uno de 255 caracteres.
- `getContactEmail`: el email recortado si es válido; `null` si es vacío, de espacios o inválido.
- `ContactComponent` con los datos reales: `<section id="contacto">` nombrada por el `<h2>` con `CONTACT.title`; antes del `<h2>`, el prompt con `.flag` «--idea»; el párrafo con `CONTACT.text`; `.actions` como último hijo del bloque, con un enlace cuyo `href` es `mailto:` más `getContactEmail(CONTACT.email)`, nombre «Escríbeme por correo», texto «Escríbeme» y sin `target`, y ese email en un `<p>` que no está dentro de ningún enlace. Con `Object.assign` sobre `email` antes del primer render: con `ana@example.com`, el enlace `mailto:ana@example.com` y el email en su `<p>`; vacío o no válido (`ana@example`), sin `.actions`, sin enlaces y el párrafo como último hijo del bloque.
- Estilos: rellenos de sección y bloque, radios, huecos de 16/18 y 16 px, `max-width: 70ch` del texto, tamaños e interlineados del titular, `nowrap` de `.flag`, `flex-wrap` y fila de las acciones solo desde 1024 px, tokens de color de cada pieza, `--color-action-accent-bg-hover` en `:hover` y `overflow-wrap: anywhere` del email.
- `HomeComponent`: `app-contact` justo después de `app-about` y un solo `<h1>`.
- Encabezado, en el bloque con desplazamiento en memoria y `scrollToAnchor` simulado: con la dirección en «/#contacto», pulsar «Hablemos» de escritorio dos veces llama dos veces a `scrollToAnchor('contacto')`; abrir el menú y pulsar su «Hablemos» deja el menú cerrado, la dirección en «/#contacto», `scrollToAnchor('contacto')` llamado después del cierre y ninguna restauración a la posición previa. Además, tras renderizar, el desplazamiento de `ViewportScroller` es `[0, alto del host]`. Los tests existentes siguen en verde sin tocarlos.

En el navegador, en `pnpm start` y `pnpm preview`, en los dos temas:

- Figma ±2 px en claro a 1440 y 390 px: rellenos de sección y bloque, radios, huecos, botón y email a la izquierda en móvil.
- Lighthouse a11y sin violaciones en los dos temas, fijando `sui-theme` y emulando `colorScheme`; en el árbol de accesibilidad, la sección con el titular como nombre y el enlace «Escríbeme por correo».
- De 320 a 1439 px y con zoom al 200 % sobre 640 px, sin desplazamiento horizontal ni cortes; el prompt baja sin partir «--idea»; un email largo de prueba, puesto en el DOM desde las herramientas del navegador sin tocar archivos, baja bajo el botón y parte sin guiones.
- «Hablemos» desde otra página, desde la portada, por segunda vez con «/#contacto» puesto y desde el menú móvil: la parte de arriba de la sección queda justo bajo el encabezado y el foco no se mueve.
- Con el email real de los datos: el botón abre el programa de correo con ese destinatario y el email se puede seleccionar y copiar. Sin JavaScript, la sección completa en el HTML prerenderizado, con el enlace `mailto:` hacia el email de los datos y ese email visible. CSS del componente por debajo de 4 kB en `pnpm build`.
