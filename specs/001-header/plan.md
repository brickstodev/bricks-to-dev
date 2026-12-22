# Plan 001 — Encabezado

Status: approved

## Archivos y responsabilidades

Se quedan como están (ya hechos):

- `src/app/layout/header/header.component.*`: barra superior y menú móvil (estado, Escape, Atrás, cierre a 1024 px, restauración del desplazamiento).
- `src/app/app.routes.server.ts`: portada `''` prerenderizada y `**` con 404 por SSR.
- `src/styles/_layout.scss`, la fuente Plus Jakarta Sans 500 y su `@font-face`.

Cambian:

- `src/app/layout/header/header.component.html`: un solo botón de tema, `<sui-theme-toggle>` con sus dos nombres en español; se quita `<app-theme-toggle />`. Se formatea con Prettier.
- `src/app/layout/header/header.component.ts`: importa solo `SuiThemeToggleComponent`; deja de importar `ThemeToggle` y de inyectar `ThemeService`.
- `src/app/layout/header/header.component.scss`: da valor a las variables `--sui-*` que usa el botón de la librería a partir de los tokens `--color-*`; se borran los estilos del interruptor retirado.
- `src/app/theme/constants/theme.constants.ts` + test: `THEME_STORAGE_KEY` pasa a `'sui-theme'`; `THEME_COLOR` se queda (`#ffffff` / `#111e38`), tipado con `SUI_THEME`.
- `src/app/theme/utils/theme.utils.ts` + test: `parseTheme` se queda; `resolveTheme` se sustituye por `shouldFollowSystem`, la regla de si un cambio del sistema debe aplicarse.
- `src/app/theme/services/theme.service.ts` + test: `ThemeService` deja de llevar el tema y pasa a completar `SuiThemeService`: `theme-color` y seguir al sistema.
- `src/app/app.config.ts`: además del desplazamiento en memoria con anclas, `provideAppInitializer` que crea `ThemeService` al arrancar.
- `src/index.html`: el script previo al pintado lee `sui-theme` en lugar de `theme` y ya no borra nada.
- `src/styles/_themes.scss`: se borran los tokens `--theme-icon-*` y `--theme-switch-*`, que ya no usa nadie.
- `src/app/theme/README.md`: describe lo que queda en `theme/`.

Se renombran (regla de nombres de `CLAUDE.md`):

- `src/app/features/not-found/not-found.*` → `not-found.component.*`, clase `NotFoundComponent`; se actualiza `app.routes.ts`.
- `src/app/app.*` → `app.component.*`, clase `AppComponent`; se actualizan `main.ts`, `main.server.ts` y su test. La regla dice "todo el proyecto" y no hay motivo técnico para exceptuar la raíz: el CLI no depende del nombre del archivo.

Se borran:

- `src/app/theme/theme-toggle/` entera (componente, plantilla, estilos, test y `README.md`).
- `src/app/theme/types/` entera: el tipo `Theme` se sustituye por `SUI_THEME`, que exporta la librería.

## API pública

- `HeaderComponent` (`app-header`): `menuOpen = model(false)`, sin cambios.
- `ThemeService`: sin API pública; solo efectos al crearse.
- `shouldFollowSystem(stored, current, followed): boolean` y `parseTheme(value): SUI_THEME | null`.
- `NotFoundComponent` y `AppComponent`: sin inputs ni outputs.

## Estado y derivados

- El tema vive en `SuiThemeService.theme` (`null` en el servidor). El sitio no duplica ese estado.
- `ThemeService` guarda solo `followed`: el último tema que vino del sistema, o `null` si el visitante ya eligió en esta visita.
- `shouldFollowSystem` devuelve verdadero si no hay elección guardada válida y el tema actual sigue siendo el que vino del sistema. Así, si el almacenamiento falla y el visitante pulsa el botón, un cambio del sistema no deshace su elección.

## Efectos secundarios del navegador

- La librería, al crearse en el navegador, siempre pone `data-theme` en `<html>`: con la elección guardada o con el tema del sistema leído una vez. Por eso el respaldo de CSS por `prefers-color-scheme` deja de bastar para seguir al sistema en directo: lo tiene que hacer `ThemeService`.
- Seguir al sistema: `ThemeService` escucha `matchMedia('(prefers-color-scheme: dark)')`; si `shouldFollowSystem` lo permite, llama a `SuiThemeService.setTheme()` y borra al momento `sui-theme`, porque la librería no tiene forma pública de aplicar un tema sin guardarlo.
- `theme-color`: un `effect` sobre `SuiThemeService.theme` escribe el color en los dos `<meta name="theme-color">` cada vez que cambia el tema, sea por el botón o por el sistema.
- Todo dentro de `isPlatformBrowser` y con `localStorage` y `matchMedia` en `try/catch`; en el servidor y en el prerender no se toca nada.
- Script previo al pintado, en línea en `<head>`: si `sui-theme` vale `light` o `dark`, pone `data-theme` y los dos `theme-color`; si no, no hace nada y mandan el CSS y los `<meta>` con `media`. Al arrancar, la librería pone el mismo tema que ya se ve, sin destello.
- La clave `sui-theme` y los dos colores están repetidos a mano en el script y en las constantes.

## Plantilla y accesibilidad

- `<sui-theme-toggle>` con "Activar tema claro" y "Activar tema oscuro" como nombres; la librería elige el nombre del tema al que cambia y pone luna en claro y sol en oscuro.
- Estilo del botón desde fuera, sin `::ng-deep` ni los estilos globales de la librería: en `header.component.scss`, el selector `sui-theme-toggle` da valor a las variables `--sui-*` que usa el botón (tamaño de 44 px, borde, radio, fondo, texto, anillo de foco y tamaño del icono de 18 px), que llegan al componente por herencia. Son unas 9 declaraciones; el archivo sigue por debajo de 4 kB.
- Sin esas variables el botón no tendría tamaño ni anillo de foco: la regla de foco de la librería anula la global y, con la variable vacía, el contorno desaparece.
- Antes de hidratar, el botón de la librería no muestra icono y su nombre es el de cambiar a oscuro; tras hidratar, muestra el correcto.
- El menú no tiene control de tema; el botón sigue en la barra con el menú abierto.

## Decisiones

- Completar `SuiThemeService` desde un servicio del sitio, frente a sustituirlo en la inyección por un servicio propio con la misma forma: lo segundo contradice que mande el mecanismo de la librería y depende de cómo la librería usa su servicio por dentro.
- Seguir al sistema con `setTheme()` y borrado inmediato de la clave, frente a poner `data-theme` a mano: así el botón queda sin actualizar su icono y su nombre.
- Script propio adaptado a `sui-theme`, frente al `theme-init.js` de la librería: el de la librería no pone `theme-color` y cargarlo exigiría tocar `angular.json` o copiarlo a `public/`; usar los dos duplicaría la lectura sin aportar nada.
- Variables `--sui-*` en el encabezado, frente a importar los estilos globales de la librería (decisión del usuario) o `::ng-deep` (más frágil y más bytes).
- `SUI_THEME` de la librería, frente a mantener un tipo `Theme` propio idéntico.
- `ThemeService` creado con `provideAppInitializer`, frente a inyectarlo en el encabezado: el tema no depende de que el encabezado exista.
- La clave antigua `theme` se deja como está en el navegador del visitante, frente a borrarla: ninguna regla lo pide y no se vuelve a leer.

## Riesgos

- Seguir al sistema sin guardar no es posible con la API pública de la librería: hay una escritura de `sui-theme` que se borra al instante. Si una versión futura cambia `setTheme()`, se rompe. Alternativa limpia: añadir a `smooth-ui` una opción para seguir al sistema o aplicar sin guardar, y quitar este apaño.
- Los iconos de sol y luna son los de la librería, no los SVG de Figma: pueden no coincidir con el diseño a ±2 px.
- Antes de hidratar, con el sistema en oscuro, el botón se llama "Activar tema oscuro" durante un instante.

## Tests con Vitest y TestBed

- Constantes: clave `sui-theme` y los dos colores.
- Reglas puras: `parseTheme` con valores válidos e inválidos; `shouldFollowSystem` con y sin elección guardada y con elección solo en memoria.
- `ThemeService` con el `SuiThemeService` real, `matchMedia` con `vi.stubGlobal` y `Storage.prototype` con `vi.spyOn`: `theme-color` al arrancar y al alternar; sigue un cambio del sistema sin elección y deja `localStorage` vacío; no lo sigue con elección guardada ni tras pulsar con el almacenamiento bloqueado; en el servidor no toca nada.
- Encabezado: un solo botón de tema (`sui-theme-toggle`, sin `app-theme-toggle`) con nombre en español; el menú abierto no tiene interruptor; pulsar el botón de tema con el menú abierto no lo cierra. Se reescriben los dos tests que esperaban el interruptor.
- `NotFoundComponent` y `AppComponent`: los tests de siempre con los nombres nuevos.
- En el navegador: medidas frente a Figma (incluidos los iconos de la librería), sin destello al recargar con y sin elección, seguir al sistema en directo sin que aparezca `sui-theme`, color de la barra del navegador, foco visible del botón, AXE, VoiceOver, Atrás real y 404 por SSR.
