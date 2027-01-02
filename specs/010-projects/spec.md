# Spec 010 — Página de proyectos

Status: implemented

## Contexto y objetivo

Hoy «Proyectos» del encabezado y del pie lleva a «no encontrada». Esta spec crea la página que reúne todos los proyectos de los mismos datos que la portada, con filtros por categoría, un bloque «En obra» y un bloque de contacto propio; además, el encabezado marca la página actual y el pie recupera la columna «MÁS». La referencia visual es el Figma "BricksTo.dev · Portada", página «Páginas interiores», en escritorio, móvil y los dos temas. Los textos van en los datos tal cual de Figma, y cada proyecto gana en los datos, como opcionales, un identificador, categorías, rol, stack y año.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene los proyectos y los textos de la página.

## Historias de usuario

- Como posible cliente, quiero ver todos los proyectos del autor en una página para valorar su experiencia.
- Como visitante, quiero filtrar por web, móvil u open source y saber cuántos proyectos muestra el filtro.
- Como usuario de teclado o de lector de pantalla, quiero saber qué filtro está activo y oír el nuevo recuento al cambiarlo.
- Como visitante, quiero saber en qué página estoy y poder escribir al autor desde aquí.
- Como autor, quiero añadir proyectos, sus categorías, su ficha y los textos de la página editando solo los datos.

## Definiciones

- Categorías: lista fija en los datos, en este orden: Web, Móvil y Open source. Un proyecto tiene ninguna, una o varias, sin repetir; sin categoría solo sale con «Todos». No son sus etiquetas (como «Android»).
- Destacado: el primer proyecto marcado como tal en los datos, como en la portada; si no hay ninguno, todos van en tarjetas, sin bloque grande.
- Identificador: nombre del proyecto para la dirección de su futura página, solo con `a-z` y `0-9` en ASCII y guiones únicamente entre palabras (ni al principio, ni al final, ni dobles), único entre los proyectos que lo tienen; vacío o con solo espacios cuenta como ausente.
- Recuento: total de proyectos del filtro activo, destacado incluido, con los textos de los datos «N proyectos» y «1 proyecto».
- Dirección: enlace interno o http(s) que se abre en la misma pestaña; vacía o con solo espacios cuenta como ausente.

## Requisitos funcionales

- EL SISTEMA sirve en «/projects» una página con la etiqueta monoespaciada «Proyectos», en mayúsculas solo visuales, el titular «Obras terminadas» como encabezado de nivel 1 y la entradilla larga de Figma, con el título «Proyectos · BricksToDev» y la entradilla como descripción; «Ver todos los proyectos →» de la portada lleva a ella.
- EL SISTEMA muestra, en un grupo con el nombre «Filtrar proyectos por categoría» oculto a la vista, un botón «Todos» y otro por cada categoría con proyectos, en el orden de los datos, que anuncia si está pulsado, uno solo a la vez y «Todos» al cargar, con el recuento a su derecha y centrado en vertical con los filtros desde 1024 px y debajo por debajo; en menos de 1024 px los filtros se deslizan en una fila, como los del blog.
- CUANDO el visitante pulsa un filtro que no está activo, EL SISTEMA muestra solo sus proyectos, o todos con «Todos», sin recargar ni mover el foco, y actualiza y anuncia el recuento; pulsar el activo no cambia ni anuncia nada.
- EL SISTEMA muestra los proyectos del filtro en el orden de los datos: el destacado primero y a todo el ancho, en fila con la captura en la proporción de Figma, como en la portada, y del alto de su contenido desde 1024 px, y en columna por debajo; el resto, en las tarjetas de la portada, en dos columnas desde 1024 px y una por debajo; cada nombre es un encabezado de nivel 2.
- EL SISTEMA muestra en el destacado la etiqueta «Destacado», sus etiquetas de datos, su nombre, su descripción y la ficha «Rol», «Stack» y «Año» con sus valores, sin puntos ni botones.
- SI los datos traen el texto de «En obra», ENTONCES EL SISTEMA muestra tras el listado un bloque con borde discontinuo, la etiqueta «En obra», ese texto como párrafo y, si hay dirección, el botón secundario «Seguir la bitácora →»; la dirección empieza vacía.
- EL SISTEMA muestra al final un bloque de contacto oscuro con el indicador decorativo «$ bricks build --idea tuya», oculto al lector de pantalla, el título «¿Tienes un proyecto en mente?» como encabezado de nivel 2, el texto «Cuéntame qué quieres construir y te digo cómo lo haría.» y el botón de acento «Hablemos», que se comporta como el del encabezado; CUANDO se llega a la sección de contacto de la portada desde cualquier «Hablemos» o desde «Contacto» del pie, EL SISTEMA lleva el foco a esa sección.
- MIENTRAS la dirección es «/projects» o una por debajo de ella, EL SISTEMA marca «Proyectos» en el encabezado y en el menú móvil en negrita semi y color de acento, anunciado como página actual, y mantiene «Ahora» entre sus enlaces.
- EL SISTEMA muestra en el pie, entre «WEB» y «REDES», la columna con el título de los datos «MÁS» y los enlaces «Contacto», que se comporta como «Hablemos», «RSS» y «CV (PDF)», que descarga el de «Sobre mí», cada uno solo si tiene dirección; sin ninguno, la columna no sale; en móvil, las tres columnas van a partes iguales.
- EL SISTEMA exige en los datos categorías de la lista sin repetir, identificadores que cumplan su regla y direcciones válidas; si un dato no cumple, falla un test.

## Requisitos no funcionales

- WCAG 2.2 AA en los dos temas: contraste de textos y botones; filtros con los colores de los del blog (el activo, con fondo y texto de acción primaria, unos 17:1); el borde de «En obra» es decorativo y no necesita 3:1; foco visible y sin tapar; pulsación de al menos 24 × 24 px.
- La tolerancia de ±2 px vale para todas las medidas de Figma a 390 y 1440 px en los dos temas, no para textos ni altos que dependen de ellos. Excepciones: en móvil salen el recuento, la ficha y el indicador; el encabezado mantiene «Ahora»; los filtros van como los del blog; el fondo de captura y el borde discontinuo usan el fondo sutil y el borde fuerte del tema.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, ningún texto se corta, tampoco un filtro largo, ni la página se desplaza en horizontal, salvo el carril de filtros.
- El prerender y la página sin JavaScript muestran todos los proyectos con «Todos» pulsado; la página no carga nada de terceros.

## Casos límite

- SI los datos no traen ningún proyecto, ENTONCES EL SISTEMA no muestra filtros, recuento ni listado, y sí la cabecera, «En obra» y el contacto.
- SI ningún proyecto tiene categoría, todos comparten una sola o solo hay uno, ENTONCES EL SISTEMA oculta los filtros y deja el recuento.
- SI el filtro activo no incluye el destacado, ENTONCES EL SISTEMA lo quita sin que nada ocupe su sitio; SI las tarjetas son impares, la última va a la izquierda desde 1024 px.
- SI al destacado le faltan etiquetas, descripción, rol, stack o año, ENTONCES EL SISTEMA omite esa parte sin hueco, y la ficha entera si no tiene ninguno.
- CUANDO el visitante sale de «/projects», EL SISTEMA vuelve al título «BricksToDev» y quita la descripción de la página.

## Fuera de alcance

- La página de cada proyecto, «Leer el caso de estudio» y «Probar la demo», que llegarán con la spec del detalle.
- El feed RSS, el blog de «Seguir la bitácora» y cambiar «Ahora» por «Contacto».
- Recordar el filtro en la dirección o en el navegador, búsqueda, paginación o animaciones.
- Rellenar los marcadores, sacar la línea de datos de las tarjetas del stack y el año, y crear colores nuevos.
- Cambios en la portada, salvo la dirección de «Ver todos los proyectos», y marcar la página actual en el pie.

## Criterios de finalización

- «/projects» se prerenderiza con la cabecera, los filtros, el recuento, todos los proyectos, «En obra» y el contacto; los enlaces a «Proyectos» y «Ver todos» llevan a ella.
- Cada filtro muestra solo sus proyectos con su recuento anunciado, «Todos» los vuelve a mostrar y sin JavaScript se ven todos.
- En «/projects», «Proyectos» del encabezado y del menú se ve en acento y se anuncia como página actual; el pie muestra «MÁS» solo con los enlaces con dirección.
- Cambiar proyectos, categorías, ficha o textos en los datos cambia la página sin tocar el diseño; un dato no válido hace fallar un test.
- En los dos temas, las medidas coinciden con Figma ±2 px a 390 y 1440 px, salvo las excepciones; AXE o Lighthouse no dan violaciones.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta salvo el carril de filtros, y la página no carga nada de terceros.

## Preguntas abiertas

Ninguna.
