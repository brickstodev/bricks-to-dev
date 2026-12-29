# Spec 009 — Pie de página

Status: implemented

## Contexto y objetivo

El sitio necesita un pie común a todas las páginas, también la de «no encontrada», que cierre cada página con la marca, una firma con el copyright y dos columnas de enlaces: «WEB», a las mismas páginas que el encabezado, y «REDES», con las mismas redes que el Hero y el menú móvil. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio y móvil, solo en tema claro), sin la columna «MÁS» y con el wordmark al tamaño del encabezado. Los textos de la firma son los de Figma tal cual, con su marcador «[TU STACK]», y viven en los datos.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene los textos de la firma y la lista de redes.

## Historias de usuario

- Como visitante que llega al final de una página, quiero enlaces a las secciones principales para seguir navegando sin volver arriba.
- Como posible cliente, quiero ver los perfiles del autor en sus redes desde cualquier página.
- Como usuario de lector de pantalla, quiero identificar el pie y sus grupos de enlaces por su nombre, sin confundirlos con los del encabezado.
- Como autor, quiero cambiar la firma o añadir una red editando solo los datos, y que aparezca a la vez en el pie, el Hero y el menú móvil.

## Requisitos funcionales

- EL SISTEMA muestra el pie al final de todas las páginas, incluida la de «no encontrada», fuera del contenido principal, anunciado como información de la página y pegado al borde inferior de la ventana cuando el contenido no la llena.
- EL SISTEMA muestra el pie como una banda con fondo de superficie y borde superior que contiene la marca, la firma y las columnas «WEB» y «REDES».
- EL SISTEMA muestra la marca como el wordmark del encabezado, con su mismo tamaño y espaciado, «BricksTo» con «.dev» en color de acento, en texto y sin enlace, y debajo las dos líneas de firma de los datos, sin calcular el año: «Hecho ladrillo a ladrillo con [TU STACK].» y «© 2026 Alex Brito de las Cuevas.».
- EL SISTEMA exige en los datos las dos líneas de firma, sin que estén vacías ni sean solo espacios, y los títulos de columna en mayúsculas, como en Figma.
- EL SISTEMA muestra cada columna como un grupo de navegación con su título visible («WEB», «REDES») como nombre accesible, distinto de los nombres de la navegación del encabezado, y sus enlaces en una lista.
- EL SISTEMA muestra en «WEB» Proyectos, Blog y Sobre mí, tomados de la misma lista de enlaces que el encabezado, en la que cada entrada indica si sale en el pie, de modo que «Ahora» solo aparece en el encabezado y en el menú móvil.
- CUANDO el visitante elige un enlace de «WEB», EL SISTEMA navega a su página sin recargar y lleva el foco al inicio del contenido principal, igual que el encabezado.
- EL SISTEMA muestra en «REDES» las mismas redes, en el mismo orden, que el Hero y el menú móvil; cada enlace abre en una pestaña nueva, sin dar acceso a la página de origen, y el lector de pantalla anuncia que abre en una pestaña nueva.
- MIENTRAS el menú móvil está abierto, EL SISTEMA deja el pie fuera del recorrido del foco y del lector de pantalla, igual que el contenido principal.
- MIENTRAS el ancho es de 1024 px o más, EL SISTEMA muestra la marca a la izquierda y las columnas en fila a la derecha, alineadas arriba; por debajo, la marca arriba y las columnas en una fila a todo el ancho debajo, repartidas a partes iguales.

## Requisitos no funcionales

- WCAG 2.2 AA en los dos temas, con `--color-bg-surface` de fondo, `--color-border-default` de borde, `--color-text-primary` en «BricksTo» y los enlaces, que van sin subrayado, también al pasar el puntero, y pasan entonces a `--color-text-accent`, igual en «WEB» que en «REDES», `--color-text-accent` en «.dev» y `--color-text-muted` en la firma y los títulos, todos con contraste de al menos 4,5:1; foco visible en cada enlace; área de pulsación de al menos 24 × 24 px por enlace.
- Figma ±2 px solo en tema claro, a 390 y 1440 px, en estructura y medidas, no en textos ni en los altos que dependen de ellos, salvo el wordmark (22 px y -3 %, como el encabezado): relleno lateral igual al margen lateral común de la página, alineado con el encabezado (152 a 1440 y 24 a 390, y el de las demás secciones en los anchos intermedios); en escritorio, relleno vertical 48, hueco 10 en la marca, 48 entre columnas y 8 dentro de cada una; en móvil, relleno 40 arriba y 48 abajo, hueco 28 entre marca y columnas, 8 en la marca, 16 entre columnas y 10 dentro de cada una.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni la página se desplaza en horizontal.
- Todo se ve antes de que cargue el JavaScript y el pie no carga nada de terceros.

## Casos límite

- SI «WEB» o «REDES» se quedan sin entradas, ENTONCES EL SISTEMA no muestra esa columna ni deja hueco; si están vacías las dos, solo queda la marca con la firma.
- CUANDO el autor añade una red a la lista, EL SISTEMA la muestra en «REDES» sin más cambios, igual que en el Hero y el menú móvil.
- SI una línea de la firma o un enlace no cabe, ENTONCES EL SISTEMA lo pasa a la línea siguiente sin desbordar: la firma tiene un ancho máximo y las columnas no se encogen.
- CUANDO el visitante elige en «WEB» el enlace de la página en la que ya está, EL SISTEMA no navega ni mueve el foco y lleva la vista arriba, igual que los enlaces del encabezado.
- MIENTRAS las páginas de «WEB» no existan, EL SISTEMA lleva sus enlaces a la página de «no encontrada», que también muestra el pie.

## Fuera de alcance

- La columna «MÁS» (/ahora, /uses y RSS) y cualquier feed RSS.
- Añadir X o Instagram a las redes: aparecerán cuando el autor las ponga en la lista de redes.
- Rellenar el marcador «[TU STACK]» y actualizar el año del copyright, que hace el autor en los datos.
- Marcar el enlace de la página actual, un botón de volver arriba y un enlace «Saltar al contenido».
- El encabezado, el menú móvil, las secciones de la portada y la dirección de «Sobre mí», que sigue en /about-me: esta spec solo cambia de ellos la lista de enlaces compartida.

## Criterios de finalización

- La portada y la página de «no encontrada» muestran el pie bajo el contenido principal, con la marca, las dos líneas de firma de los datos y las columnas «WEB» y «REDES»; en «no encontrada», pegado al borde inferior de la ventana.
- «WEB» lleva a las mismas direcciones que el encabezado sin recargar; «REDES» muestra las mismas redes que el Hero y abre cada una en una pestaña nueva; una firma vacía en los datos hace fallar un test.
- Con el menú móvil abierto, el foco no llega al pie.
- En el árbol de accesibilidad hay un único pie con dos grupos de navegación con nombres distintos de los del encabezado; AXE o Lighthouse no dan violaciones en ningún tema.
- En tema claro, la estructura y las medidas coinciden con Figma ±2 px a 390 y 1440 px, salvo el wordmark, que coincide con el del encabezado.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni hay desplazamiento horizontal; el pie se ve sin JavaScript.

## Preguntas abiertas

Ninguna.
