# Spec 006 — Blog

Status: implemented

## Contexto y objetivo

Blog es la sección «03 · Blog» de la portada y va justo debajo de Proyectos. Enseña las últimas entradas del autor: una destacada en una tarjeta oscura y hasta tres más en tarjetas sencillas, con filtros por categoría que funcionan de verdad. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio y móvil, solo en tema claro). Las entradas, su orden, su categoría y cuál es la destacada los decide el autor solo en los datos. El contenido inicial son los textos de Figma tal cual, sin direcciones y con la fecha como el marcador «[FECHA]», que se ve como cualquier texto hasta que el autor lo sustituya: una destacada de Noticias y una tarjeta de cada una de las demás categorías.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene las entradas.

## Historias de usuario

- Como visitante, quiero ver la última entrada destacada y otras recientes para saber de qué escribe el autor y con qué frecuencia.
- Como visitante, quiero filtrar por categoría para ver solo las noticias, los tutoriales, lo que construye en público o sus notas.
- Como usuario de teclado o de lector de pantalla, quiero saber qué filtro está activo y enterarme cuando no hay entradas de esa categoría.
- Como autor, quiero añadir, quitar, reordenar o destacar entradas, y ponerles dirección, editando solo los datos.

## Definiciones

- Categorías: lista fija en los datos, en este orden: Noticias, Tutoriales, Construyendo en público y Notas. Cada una trae fijas su forma en plural, para el filtro («Tutoriales»), y en singular, para la tarjeta («Tutorial»). Cada entrada lleva una.
- Destacada: la primera entrada que los datos marcan como tal; hay una como máximo.
- Dirección: enlace a una página del propio sitio o a una externa http(s). Una dirección o un texto superior vacíos o con solo espacios cuentan como ausentes.
- Línea de datos: «fecha · N min», con la fecha tal como viene en los datos y N los minutos de lectura.

## Requisitos funcionales

- EL SISTEMA muestra la sección justo debajo de Proyectos, con el ancla «#blog», en una banda con fondo de superficie, borde arriba y abajo y el ancho y los márgenes del Hero, con la etiqueta monoespaciada «03 · Blog» y el titular «Diario de obra» como encabezado de nivel 2 que da nombre a la sección, con el mismo estilo que en Proyectos.
- SI los datos traen la dirección de «Ver todas las entradas →», ENTONCES EL SISTEMA muestra ese enlace a la derecha del titular desde 1024 px y al final de la sección por debajo, y oculta el otro para que el orden de lectura y de teclado coincida con lo que se ve; si no la traen, no lo muestra.
- EL SISTEMA muestra, en un grupo con el nombre «Filtrar entradas por categoría» oculto a la vista, un botón para «Todo» y otro por cada categoría, también sin entradas, que anuncia si está pulsado, con uno solo pulsado a la vez y «Todo» al cargar; se recorren con Tab y se activan con Enter o Espacio, sin flechas.
- MIENTRAS el ancho es menor de 1024 px, EL SISTEMA muestra los filtros en una sola fila que se desliza en horizontal, cortada por la derecha, y el filtro que recibe el foco se ve entero, con su anillo de foco sin recortar.
- CUANDO el visitante pulsa un filtro, EL SISTEMA lo marca como pulsado y muestra solo las entradas de esa categoría, o todas si es «Todo», sin recargar la página ni mover el foco.
- MIENTRAS la destacada pertenece al filtro activo, EL SISTEMA la muestra primero y a todo el ancho en una tarjeta oscura con su texto superior o, si no lo trae, su categoría en singular, en mayúsculas solo visuales; su título como encabezado de nivel 3; su resumen, que se omite sin dejar hueco si falta; y su línea de datos, a la derecha y alineada abajo desde 1024 px, donde no se parte nunca y con textos largos se estrecha el resto, y al final por debajo, donde puede partirse si la fecha es larga.
- EL SISTEMA muestra, tras la destacada, como máximo las tres primeras entradas no destacadas del filtro activo, en el orden de los datos y sin aviso ni contador de las que sobran, en tres columnas iguales desde 1024 px y una por fila por debajo, cada una solo con su categoría en singular en mayúsculas solo visuales, su título como encabezado de nivel 3 y su línea de datos.
- SI una entrada trae dirección, ENTONCES EL SISTEMA hace de su tarjeta un único enlace en la misma pestaña cuyo nombre es el título, sin que el resto del texto forme parte de ese nombre; en reposo no se distingue de una tarjeta sin enlace, al pasar el ratón cambia su borde y el foco se ve en toda la tarjeta.
- SI el filtro activo no tiene entradas, ENTONCES EL SISTEMA muestra en el lugar de las entradas, antes de «Ver todas las entradas», el mensaje «Todavía no hay entradas de esta categoría.» y lo anuncia a los lectores de pantalla desde una zona presente y vacía desde la carga; ningún otro cambio de filtro se anuncia.
- EL SISTEMA exige en los datos que cada entrada tenga un título y una fecha que no estén vacíos ni sean solo espacios, una categoría de la lista y unos minutos de lectura enteros y positivos, y que toda dirección, también la de «Ver todas las entradas», sea interna o http(s); si un dato no cumple, falla un test.

## Requisitos no funcionales

- WCAG 2.2 AA en ambos temas: contraste de textos, filtros, tarjetas y enlaces, y del anillo de foco sobre la tarjeta oscura; la tarjeta oscura se distingue de la banda en los dos temas; foco visible y sin tapar, y área de pulsación de al menos 24 × 24 px en filtros y enlaces.
- Figma ±2 px solo en tema claro, a 390 y 1440 px, en estructura y medidas, no en textos ni en los altos que dependen de ellos: banda 88/152 en escritorio y 56/24 en móvil, destacada con relleno 40/24, tarjeta 26/20 y pastilla 10×16 en escritorio y 10×14 en móvil; en la destacada, texto superior con `--color-code-prompt` y línea de datos con `--color-code-comment`, y borde `--color-border-inverse` en los dos temas, que en claro apenas se ve.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni la página se desplaza en horizontal, salvo el carril de filtros, que se desliza dentro de sí mismo.
- El prerender y la página sin JavaScript muestran el estado «Todo», con los filtros visibles y «Todo» pulsado; hasta hidratar no responden y un clic previo se pierde, como el botón de tema. La sección no carga nada de terceros.

## Casos límite

- SI los datos no traen ninguna entrada, ENTONCES EL SISTEMA no muestra la sección, tampoco su encabezado ni sus filtros.
- SI ninguna entrada está marcada como destacada, ENTONCES EL SISTEMA muestra todas como tarjetas normales; SI hay varias marcadas, ENTONCES EL SISTEMA destaca solo la primera y trata las demás como normales.
- SI el filtro activo no incluye la destacada, ENTONCES EL SISTEMA la quita sin que nada ocupe su sitio; SI solo incluye la destacada, ENTONCES EL SISTEMA muestra solo esta, sin mensaje ni hueco, y la sección termina en el último bloque visible.
- SI las tarjetas normales son menos de tres, ENTONCES EL SISTEMA las alinea a la izquierda desde 1024 px y deja vacías las columnas que sobran.
- SI un texto no cabe en una línea, ENTONCES EL SISTEMA lo pasa a la siguiente entre palabras, hace crecer la tarjeta e iguala el alto de las tarjetas de una misma fila.

## Fuera de alcance

- La página de todas las entradas y las páginas de cada entrada.
- Rellenar los marcadores con contenido real: lo hace el autor en los datos.
- Recordar el filtro en la dirección o en el navegador, búsqueda, paginación, carruseles o animaciones.
- Fechas reales con formato, ordenación por fecha o cálculo automático de los minutos de lectura.
- Cambios en el resto de secciones de la portada, incluido el enlace «Blog» del encabezado.

## Criterios de finalización

- La portada muestra, bajo Proyectos y en «#blog», la banda con la etiqueta, el titular, los filtros, la destacada y las tres tarjetas del contenido inicial, sin «Ver todas las entradas» ni enlaces en las tarjetas.
- Cada filtro muestra solo las entradas de su categoría, «Todo» vuelve a mostrarlas todas y una categoría sin entradas muestra el mensaje anunciado.
- En tema claro, la estructura y las medidas coinciden con Figma ±2 px a 390 y 1440 px; en oscuro cumple el contraste AA y la destacada se distingue de la banda.
- Añadir, quitar o destacar una entrada, cambiar su categoría o ponerle dirección cambia la sección sin tocar el diseño.
- En el árbol de accesibilidad hay una sección con el titular como nombre, un grupo de filtros con nombre y el pulsado anunciado, y un encabezado de nivel 3 por entrada visible; AXE o Lighthouse no dan violaciones en ningún tema.
- El estado «Todo» se ve sin JavaScript, nada se corta entre 320 y 1439 px salvo el carril de filtros y la sección no carga nada de terceros.

## Preguntas abiertas
