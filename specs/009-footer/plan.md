# Plan 009 — Pie de página

Status: implemented

## Archivos y responsabilidades

Nuevos:

- `src/app/core/interfaces/nav-link.interface.ts`: `NavLink`, una entrada de la lista común de enlaces.
- `src/app/core/constants/nav-links.constants.ts` y su `.spec.ts`: `NAV_LINKS`, la lista que hoy vive dentro del encabezado, con las mismas cuatro entradas y en el mismo orden, y cada una marcada para el pie. Es el único sitio que se edita para cambiar los enlaces del encabezado, del menú móvil y del pie.
- `src/app/layout/footer/interfaces/footer.interface.ts`: `Footer`, los textos del pie tal como los escribe el autor.
- `src/app/layout/footer/constants/footer.constants.ts` y su `.spec.ts`: `FOOTER`, con las dos líneas de firma de Figma tal cual («[TU STACK]» y «© 2026») y los títulos «WEB» y «REDES».
- `src/app/layout/footer/footer.component.ts`, `.html`, `.scss` y `.spec.ts`: `FooterComponent` (`app-footer`), la banda con la marca, la firma y las dos columnas.

Modificados:

- `src/app/layout/header/header.component.ts`: quita su lista propia y lee `NAV_LINKS` de `core/`. La plantilla y el SCSS no cambian.
- `src/app/layout/header/header.component.spec.ts`: los dos tests que fijan las cuatro entradas a mano pasan a sacar lo esperado de `NAV_LINKS`, como pide la regla de tests de `CLAUDE.md`. El resto sigue igual.
- `src/app/app.component.ts`, `.html`, `.scss` y `.spec.ts`: importa `FooterComponent`, coloca `<app-footer>` tras el `<main>` con el mismo `[attr.inert]="contentInert()"` y hace del host una columna que deja el pie abajo.
- `src/app/core/components/social-links/social-links.component.scss` y su `.spec.ts`: cinco propiedades personalizadas más, con los valores de hoy por defecto, para que el pie use el mismo componente con su tipografía, sin subrayado y en columna.

No se tocan `_themes.scss`, `_layout.scss`, `_section-heading.scss`, `app.config.ts`, `app.routes*.ts`, `SOCIAL_LINKS`, la plantilla ni el SCSS del encabezado ni la página de «no encontrada».

## API pública

- `NavLink`: `{ readonly label: string; readonly path: string; readonly inFooter: boolean }`.
- `NAV_LINKS: readonly NavLink[]`: Proyectos, Blog y Sobre mí con `inFooter: true`; Ahora con `inFooter: false`.
- `Footer`: `{ readonly tagline: string; readonly copyright: string; readonly webTitle: string; readonly socialTitle: string }`.
- `FOOTER: Footer`.
- `FooterComponent`: sin inputs ni outputs.
- `SocialLinksComponent`: sin cambios en su API; suma `--social-links-color`, `--social-links-font-family`, `--social-links-line-height`, `--social-links-direction` y `--social-links-text-decoration`, cuyos valores por defecto son los de hoy (`--color-text-muted`, mono, 1,8, fila y `underline`), así que el Hero y el menú móvil no cambian.

## Estado y derivados

- `FooterComponent` expone `protected readonly FOOTER: Footer = FOOTER`, `protected readonly SOCIAL_LINKS: readonly SocialLink[] = SOCIAL_LINKS` y `protected readonly webLinks: readonly NavLink[] = NAV_LINKS.filter((link) => link.inFooter)`, como Contacto: los datos no cambian en la página, así que no hace falta `signal` ni `computed`. Los tests cambian `webLinks` o `SOCIAL_LINKS` con `Object.assign` antes del primer render para cubrir las columnas vacías.
- La plantilla solo hace `@if (webLinks.length)`, `@if (SOCIAL_LINKS.length)` y un `@for`; no filtra ni calcula nada.
- El encabezado expone `protected readonly NAV_LINKS: readonly NavLink[] = NAV_LINKS` y sigue mostrando todas las entradas, sin mirar `inFooter`.
- `AppComponent` no gana estado: el pie usa el `contentInert()` que ya tiene el `<main>`.

## Efectos secundarios del navegador

- El pie no tiene ninguno: el prerender lo genera entero y se ve igual sin JavaScript. No carga nada de terceros.
- El foco tras elegir un enlace de «WEB» no necesita código nuevo: `AppComponent` ya enfoca el `<main>` en cada `NavigationEnd` después de la primera, venga el clic de donde venga. Es el mismo mecanismo que usa el encabezado, así que no hay nada que mover a `core/`.
- Un enlace a la página actual no emite `NavigationEnd`, así que el foco no se mueve. El router emite `NavigationSkipped` y, con `scrollPositionRestoration: 'enabled'`, lleva la vista arriba, igual que los enlaces del encabezado, como recoge la spec; no hay código propio para evitarlo.
- Pie abajo: solo CSS. `app.component.scss` añade `:host { display: flex; flex-direction: column; min-height: 100svh; }` y `main { flex: 1 0 auto; }`. Funciona en el prerender y sin JavaScript. El encabezado sigue `sticky` con `top: 0`: su bloque contenedor es el host raíz, que ocupa toda la página, así que se queda pegado durante todo el desplazamiento como hoy. El menú móvil es `fixed` y no se ve afectado.

## Plantilla y accesibilidad

- `<footer>` dentro del host `app-footer` y fuera del `<main>`, así que el árbol de accesibilidad lo anuncia como `contentinfo`. El host lleva `display: block`.
- Banda: `padding: 40px var(--page-gutter) 48px` en móvil y `48px var(--page-gutter)` desde 1024 px, borde superior de 1 px `--color-border-default` y fondo `--color-bg-surface`. `--page-gutter` da 24 px a 390, 152 px a 1440 y el mismo margen que el encabezado y las secciones en medio (16 px por debajo de 360 px).
- Disposición: columna con 28 px de hueco por debajo de 1024 px; desde 1024 px, fila con `justify-content: space-between`, `align-items: flex-start` y hueco de 48 px para que la marca y las columnas no se toquen.
- Marca: `<div class="brand">` en columna con 8/10 px de hueco, que solo separa el wordmark de la firma. `<p class="wordmark">BricksTo<span class="dev">.dev</span></p>` con 22 px, peso 800, interlineado 1,25 y -0,03 em; `.dev` en peso 500 y `--color-text-accent`. Debajo, un solo `<div class="signature">` con `<p>` de `FOOTER.tagline` y `<p>` de `FOOTER.copyright`, sin hueco ni margen entre ellos, así que solo los separa el interlineado (22,4/24 px, como en Figma): 14/15 px, interlineado 1,6, `--color-text-muted`, `max-width: 45ch` y `overflow-wrap: break-word`.
- Columnas: `@if (webLinks.length || SOCIAL_LINKS.length)` envuelve `<div class="columns">`, para que con las dos columnas vacías no quede el hueco de 28 px; en fila; 16 px de hueco y cada columna con `flex: 1 1 0` y `min-width: 0` en móvil; desde 1024 px, 48 px de hueco y columnas `flex: none`, para que no se encojan aunque la firma sea larga.
- Cada columna: `<nav aria-labelledby="footer-web-title">` con `<p class="title" id="footer-web-title">{{ FOOTER.webTitle }}</p>` y su lista; igual con `footer-social-title`. El nombre accesible de cada `nav` es su título visible, distinto de «Principal» y «Menú». Hueco 10/8 px entre título y enlaces. Título: mono 12 px, interlineado 1,8, `--color-text-muted`, sin `text-transform`, porque la mayúscula viene de los datos.
- «WEB»: `<ul role="list">` en columna con `@for (link of webLinks; track link.path)` y `<a [routerLink]="link.path">`, 15 px, interlineado 1,6 (24 px de alto), `--color-text-primary`, `display: block`, `min-height: 24px`, `text-decoration: none` y `overflow-wrap: anywhere`, con `&:hover { color: var(--color-text-accent) }`, igual que los de «REDES» desde su componente.
- «REDES»: `<app-social-links>` dentro del `nav`, con `--social-links-direction: column`, `--social-links-color: var(--color-text-primary)`, `--social-links-font-family: var(--font-sans)`, `--social-links-font-size: 0.9375rem`, `--social-links-line-height: 1.6`, `--social-links-text-decoration: none` y `--social-links-gap: 8px` (10 px en móvil). El componente ya da `target="_blank"`, `rel="noopener noreferrer"`, el aviso oculto «(abre en una pestaña nueva)», `min-height: 24px` y la lista con `role="list"`.
- Foco: el anillo global en todos los enlaces. Contrastes sobre `--color-bg-surface`, calculados a mano con los colores de los temas: muted 6,0:1 en claro y 7,8:1 en oscuro, acento 5,4:1 y 6,9:1; primario por encima de 13:1.
- HTML: línea en blanco entre la marca y las columnas, entre los dos `nav` y antes de `<app-social-links>`; las líneas de la firma, de una línea cada una, van seguidas.
- El orden del DOM coincide con el visual en todos los anchos. Un solo `<footer>` en la página, sin `section` ni encabezados.

## Decisiones

- `NAV_LINKS` y `NavLink` en `core/`, porque los usan el encabezado y el pie, frente a dejar la lista en el encabezado y que el pie la importe de `layout/header/`: la regla de estructura manda lo compartido a `core/`.
- Marca `inFooter` en cada entrada, frente a una segunda lista con las tres páginas del pie: con una sola lista, una dirección cambia en un único sitio, como pidió el usuario.
- `webLinks` filtrado en el `.ts` del componente, frente a un util aparte: es un `filter` de una línea sin DOM, y la regla de lógica separada solo saca de la plantilla los cálculos.
- `FOOTER` en `layout/footer/constants/`, frente a `core/`: solo lo usa el pie.
- Reutilizar `SocialLinksComponent` con cinco propiedades personalizadas, frente a repetir en el pie el `@for` con `target`, `rel` y el aviso oculto: así el patrón de enlace externo vive en un único sitio y el pie no puede desviarse de él.
- Wordmark con estilos propios iguales a los del encabezado, frente a sacar un mixin: es el segundo uso y la regla del proyecto extrae los estilos al tercero. Hay que mantener los dos a mano.
- Títulos de columna con estilos propios, frente al mixin `eyebrow`: el mixin da interlineado 1,4, espaciado 0,06 em, `text-transform` y otro tamaño en escritorio, y Figma pide mono 12 px con 1,8 sin espaciado.
- Pie abajo con una columna flexible en el host raíz y `min-height: 100svh`, frente a `position: sticky` o `fixed` del pie, que taparía contenido, o a medir la ventana con JavaScript, que no vale en el prerender. `100svh`, frente a `100vh`: en móvil `100vh` mide más que la parte visible y el pie quedaría por debajo.
- Validación de los datos en el test de las constantes, frente a avisar en tiempo de ejecución: los datos son del autor y la spec pide que falle un test.

## Riesgos

- Presupuesto de 4 kB por componente: el pie es pequeño (se estima en 1,5 kB) y se mide en `pnpm build`. `social-links` crece unos 150 B.
- `min-height: 100svh` no existe en navegadores muy antiguos: allí el host se queda sin altura mínima y el pie va justo tras el contenido, como hoy.
- Si alguien cambia el wordmark del encabezado, el del pie no le sigue solo.

## Tests con Vitest y TestBed

Los tests no fijan los datos reales: miran su forma o sacan lo esperado de `NAV_LINKS`, `FOOTER` y `SOCIAL_LINKS`. Los estilos se leen con el `declared()` de Sobre mí sobre `document.styleSheets`.

- `NAV_LINKS`: al menos una entrada, etiquetas no vacías y únicas, rutas que empiezan por «/» y únicas, e `inFooter` booleano en todas.
- `FOOTER`: `tagline` y `copyright` no vacíos tras recortarlos; `webTitle` y `socialTitle` no vacíos e iguales a su versión en mayúsculas con `toLocaleUpperCase('es')`.
- `FooterComponent` con los datos reales: un `<footer>`; el wordmark sin enlace, con «.dev» en su `<span>`; las dos líneas con `FOOTER.tagline` y `FOOTER.copyright` dentro de `.signature`, y `.brand` con solo `.wordmark` y `.signature` como hijos; dos `nav` nombrados por su título (`aria-labelledby` apunta a un elemento con `FOOTER.webTitle` o `FOOTER.socialTitle`), con nombres distintos de «Principal» y «Menú»; en «WEB», los textos y `href` de `NAV_LINKS` con `inFooter`, en su orden, y ninguno con `inFooter: false`; en «REDES», un `app-social-links`. Con `Object.assign` antes del primer render: `webLinks` vacío quita el `nav` de «WEB»; `SOCIAL_LINKS` vacío quita el de «REDES»; los dos vacíos dejan solo la marca. Sin imágenes, scripts ni iframes.
- Estilos del pie: rellenos y borde de la banda, fila y huecos desde 1024 px, columna con 28 px por debajo, tamaños e interlineados del wordmark, la firma y los títulos, `max-width` de la firma, `.signature` sin `gap` ni `margin`, `flex: none` de las columnas en escritorio, tokens de color de cada pieza, `text-decoration: none` en los enlaces de «WEB», `--social-links-text-decoration: none` en `app-social-links` y `--color-text-accent` en el `:hover` de los enlaces de «WEB», leído por `selectorText`.
- `SocialLinksComponent`: sus tests siguen en verde y uno nuevo comprueba que las cinco propiedades nuevas tienen el valor de hoy por defecto.
- Encabezado: los dos tests de enlaces comparan con `NAV_LINKS` (las cuatro entradas, también las que no salen en el pie); el resto, sin tocar.
- `AppComponent`: `app-footer` después del `<main>` y fuera de él en cualquier ruta, también en «no encontrada»; con el menú abierto, el pie lleva `inert` y sin menú no; tras navegar desde un enlace de «WEB», el foco está en el `<main>`; un enlace de «WEB» a la página actual no mueve el foco. Estilos del host: columna flexible con `min-height: 100svh` y `main` con `flex-grow: 1`.

En el navegador, en `pnpm start` y `pnpm preview`, en los dos temas:

- Figma ±2 px en claro a 1440 y 390 px: rellenos, borde, huecos y columnas; el wordmark igual que el del encabezado.
- «No encontrada» a 1440 × 900: el pie toca el borde inferior de la ventana; la portada, con el pie tras Contacto.
- Lighthouse a11y sin violaciones en los dos temas, fijando `sui-theme` y emulando `colorScheme`; en el árbol de accesibilidad, un `contentinfo` con dos `navigation` «WEB» y «REDES».
- De 320 a 1439 px y con zoom al 200 % sobre 640 px, sin desplazamiento horizontal ni cortes; el encabezado sigue pegado arriba al desplazar; con el menú abierto, el Tab no llega al pie.
- Sin JavaScript, el pie completo en el HTML prerenderizado. CSS del componente por debajo de 4 kB en `pnpm build`.
