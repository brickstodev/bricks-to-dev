# Tareas 001 — Encabezado

- [x] **Recursos y estilos base.** Hecho cuando: los SVG de Figma están en línea con `currentColor`, existen la fuente 500 y `_layout.scss` con altura de barra, `scroll-padding` y bloqueo del fondo, y `pnpm build` pasa.
- [x] **Página "no encontrada", rutas y 404 en el servidor.** Hecho cuando: los tests de la página pasan y `pnpm build` termina con `**` servida con 404.
- [x] **Barra superior.** Hecho cuando: los tests de logo, enlaces, "Hablemos" y botón de menú pasan y el estilo queda por debajo de 4 kB.
- [x] **Menú móvil.** Hecho cuando: los tests de apertura, cierre, foco, enlaces, "Hablemos", Escape, Atrás y paso a 1024 px pasan.
- [x] **Plantilla de la app, `inert` y foco tras navegar.** Hecho cuando: los tests de la app pasan sin rastro de la plantilla de Angular CLI.
- [x] **Formatear la plantilla del encabezado.** Hecho cuando: `pnpm exec prettier --check src/app/layout/header` pasa sin cambiar el comportamiento.
- [x] **Un solo botón de tema, el de la librería, y tests del menú.** Hecho cuando: los tests del encabezado pasan con un solo `sui-theme-toggle` con nombres en español, sin interruptor en el menú y con el menú abierto tras pulsar el botón, y el botón mide 44 px con foco visible.
- [x] **Retirar el botón de tema propio y lo que solo él usaba.** Hecho cuando: no existen `theme/theme-toggle/`, los tokens `--theme-*` ni los estilos del interruptor, el `README.md` del tema está al día y `pnpm test` y `pnpm build` pasan.
- [x] **Servicio del sitio sobre el tema de la librería.** Hecho cuando: los tests de constantes, reglas puras y servicio pasan (clave `sui-theme`, `theme-color`, seguir al sistema sin guardar, no seguirlo tras una elección y nada en el servidor) y ya no existen `theme/types/` ni `resolveTheme`.
- [x] **Script previo al pintado con la clave de la librería.** Hecho cuando: al recargar con una elección contraria al sistema no se ve el tema contrario y la barra del navegador tiene su color.
- [x] **Renombrar la página "no encontrada" y la raíz al sufijo `.component`.** Hecho cuando: existen `not-found.component.*` con `NotFoundComponent` y `app.component.*` con `AppComponent`, y `pnpm test` y `pnpm build` pasan.
- [x] **Verificación final.** Hecho cuando: se han borrado los comentarios del código tocado (salvo los bloques de documentación de varias líneas), todos los comandos pasan y en el navegador se ha revisado lo que el plan deja para él, incluido VoiceOver.
