# Spec 001 — Encabezado

Status: implemented

## Contexto y objetivo

El sitio necesita un encabezado común a todas las páginas que muestre la marca (BricksTo.dev), lleve a las secciones principales (Proyectos, Blog, Sobre mí, Ahora), invite a contactar ("Hablemos") y permita elegir tema claro u oscuro. Es la primera pieza de la portada; la referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio a 1440 px y móvil a 390 px, en ambos temas).

Dependencia aprobada: `@brickstodev/smooth-ui` (^0.3.0, MIT, librería de componentes del autor del sitio). Aporta el único botón de cambiar tema de la barra superior, y su mecanismo de tema guarda y aplica la elección. No se cargan sus estilos globales: el botón usa los colores del sitio. El sitio añade lo que la librería no hace: actualizar el color de la barra del navegador y seguir en directo al tema del sistema mientras no hay elección. Las elecciones de tema guardadas antes de usar la librería se pierden una vez.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.

## Historias de usuario

- Como visitante, quiero tener siempre arriba la marca y el acceso a las secciones para saber dónde estoy y moverme sin volver al principio.
- Como visitante en el móvil, quiero un menú desplegable para llegar a cualquier sección sin que la barra ocupe media pantalla.
- Como posible cliente, quiero un botón "Hablemos" a mano para ir directo al contacto.
- Como visitante, quiero elegir tema claro u oscuro y que el sitio lo recuerde en mi próxima visita.
- Como usuario de teclado o lector de pantalla, quiero usar todo el encabezado y el menú sin ratón.

## Definiciones

- Barra superior: la franja fija con el logo, el botón de cambiar tema y el botón de menú (en escritorio, también los enlaces y "Hablemos").
- Tema del sistema: la preferencia de tema que comunica el sistema operativo o el navegador.
- Elección guardada: el último tema elegido con el botón de cambiar tema, guardado solo en el navegador del visitante.

## Requisitos funcionales

- EL SISTEMA muestra la barra superior fija arriba en todas las páginas, visible durante todo el desplazamiento.
- CUANDO el visitante pulsa el logo, EL SISTEMA muestra la portada (`/`) desde su inicio, sin recargar.
- MIENTRAS la ventana mide 1024 px o más, EL SISTEMA muestra el logo, los enlaces Proyectos, Blog, Sobre mí y Ahora, el botón de cambiar tema y "Hablemos".
- MIENTRAS la ventana mide menos de 1024 px, EL SISTEMA muestra solo el logo, el botón de cambiar tema y el botón de abrir menú.
- CUANDO el visitante pulsa abrir menú, EL SISTEMA muestra bajo la barra, que sigue visible, un menú a pantalla completa con los cuatro enlaces y "Hablemos", y el botón pasa a ser de cerrar.
- CUANDO el visitante pulsa cerrar, pulsa Escape o va atrás en el navegador con el menú abierto, EL SISTEMA cierra el menú sin cambiar de página y lleva el foco al botón de menú.
- CUANDO el visitante elige Proyectos, Blog, Sobre mí o Ahora, EL SISTEMA cierra el menú, navega a `/proyectos`, `/blog`, `/sobre-mi` o `/ahora` sin recargar y lleva el foco al inicio del contenido principal.
- CUANDO el visitante pulsa "Hablemos", EL SISTEMA cierra el menú y muestra la portada con la vista y el foco en su sección Contacto, con su título visible bajo la barra.
- CUANDO el visitante pulsa el botón de cambiar tema, con el menú abierto o cerrado, EL SISTEMA alterna entre claro y oscuro en todo el sitio y en el color de la barra del navegador, sin recargar, guarda la elección y deja el menú como estaba. El menú no tiene control de tema propio.
- MIENTRAS no hay elección guardada, EL SISTEMA muestra el tema del sistema y lo sigue al momento si cambia, en el sitio, en el botón de tema y en la barra del navegador, sin guardar nada.

## Requisitos no funcionales

- WCAG 2.2 AA: todo se usa con teclado y foco visible; cada botón tiene un nombre en español que dice lo que hace (el de tema, el tema al que cambia, también al seguir al sistema); el de menú indica si está abierto; con el menú abierto el foco solo recorre el menú y la barra; botones de al menos 44 × 44 px y enlaces de texto de al menos 24 px de alto; desplazamientos instantáneos si el sistema pide reducir el movimiento.
- A 390 y 1440 px, en ambos temas, el encabezado coincide con Figma (salvo, en el menú móvil, el enlace "Contacto", el interruptor "Tema oscuro" y la fila de redes; sin ella, "Hablemos" sigue pegado al fondo del menú, unos 39 px más abajo que en Figma) con ±2 px y los colores y tipografías de los tokens. Entre 1024 y 1439 px, la barra de escritorio con menos margen, sin cortes; a 320 px caben el logo y los dos botones sin desplazamiento horizontal.
- El sitio, el botón de tema (uno solo, con los colores del sitio) y la barra del navegador muestran siempre el mismo tema: al cargar (sin destello del contrario), al pulsar el botón y al cambiar el tema del sistema sin elección. Luna en tema claro, sol en oscuro.
- No se envía ningún dato del visitante a terceros, tampoco desde la librería. Solo se guarda en su navegador una elección de tema, y solo al pulsar el botón.

## Casos límite

- SI el navegador no deja guardar o leer datos, o el valor guardado no es válido, ENTONCES el tema cambia igual, sin errores, y se sigue al tema del sistema. Una elección válida no cambia si cambia el sistema.
- MIENTRAS el menú está abierto, la página de fondo no se desplaza y el menú sí, si no cabe.
- SI el menú está abierto y la ventana pasa a 1024 px o más, ENTONCES el menú se cierra.
- SI el elemento con el foco queda bajo la barra fija, ENTONCES la vista se desplaza para mostrarlo entero.
- MIENTRAS no existan, las cuatro páginas muestran "no encontrada"; sin sección Contacto, "Hablemos" lleva a la portada y en ella no hace nada visible.

## Fuera de alcance

- Las páginas Proyectos, Blog, Sobre mí y Ahora y la sección Contacto: cada una tendrá su spec.
- El pie de página.
- Marcar el enlace de la página actual.
- Un tercer estado de tema "seguir al sistema" elegible a mano.
- Del diseño del menú móvil, el enlace "Contacto", el interruptor "Tema oscuro" y los enlaces a redes sociales.

## Criterios de finalización

- A 390 y 1440 px, en ambos temas, coincide con Figma ±2 px; a 320 y 1024 px nada se corta ni hay desplazamiento horizontal.
- Desde cualquier página, cada enlace lleva a su ruta sin recargar, y el logo y "Hablemos" a la portada.
- El menú se abre, se recorre y se cierra solo con teclado, sin que el foco salga de menú y barra, y al cerrar vuelve al botón de menú.
- Con lector de pantalla, cada botón anuncia lo que hace y el de menú si está abierto.
- Tras recargar se mantiene el tema elegido; sin elección, todo sigue al tema del sistema, también si cambia con la página abierta.
- Al cargar no se ve nunca el tema contrario; hay un solo botón de tema y no se cargan los estilos globales de la librería.

## Preguntas abiertas

Ninguna.
