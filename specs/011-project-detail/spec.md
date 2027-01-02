# Spec 011 — Detalle de proyecto

Status: implemented

## Contexto y objetivo

Los proyectos del listado no llevan a ninguna parte. Esta spec crea la base de la página de cada proyecto: miga, etiquetas, nombre, subtítulo y botones de enlace, la ficha, la captura principal, anterior y siguiente, y el bloque de contacto de «/projects» con otros textos. También abre el acceso desde el listado, y con ello sustituye la regla de la sección de proyectos de la portada y de la página de proyectos de que el destacado va sin botones ni enlaces. La referencia visual es el Figma "BricksTo.dev · Portada", página «Páginas interiores», en escritorio, móvil y los dos temas, sin el caso de estudio ni la galería, que llegan con sus propias specs. Los textos fijos de la página van en los datos, como en «/projects», y cada proyecto gana en los datos, como opcionales, un resumen, sus plataformas y las direcciones de la demo, el código en GitHub, App Store y Google Play.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene los proyectos en los datos.

## Historias de usuario

- Como posible cliente, quiero abrir un proyecto del listado y ver de qué trata, qué hizo el autor y con qué, para juzgar si encaja con lo que necesito.
- Como visitante, quiero probar la demo, ver el código o descargar la app desde la propia página, para comprobar el resultado por mí mismo.
- Como visitante, quiero pasar al proyecto anterior o al siguiente, para recorrerlos sin volver al listado.
- Como usuario de lector de pantalla, quiero saber dónde estoy y que un enlace abre una pestaña nueva, para no perderme.
- Como autor, quiero añadir un proyecto con su página editando solo los datos, para no tocar el diseño.

## Definiciones

- Proyecto con página: proyecto con un identificador válido según la regla de la página de proyectos; su dirección usa el identificador recortado y distingue mayúsculas.
- Orden de los proyectos: el que se ve en «/projects» con «Todos»: el destacado primero y después los demás en el orden de los datos, contando solo los proyectos con página y sin tener en cuenta el filtro activo.
- Subtítulo: el resumen del proyecto o, si está vacío, su descripción.
- Dirección externa: dirección http(s) que se abre en una pestaña nueva sin enviar la página de origen, como las redes; su nombre accesible es el texto visible más «(abre en una pestaña nueva)». Vacía o con solo espacios cuenta como ausente.

## Requisitos funcionales

- EL SISTEMA sirve cada proyecto con página en «/projects/<identificador>», prerenderizada, con el título «<nombre> · BricksToDev» y el subtítulo como descripción.
- EL SISTEMA muestra la miga «← Proyectos / <nombre>» como una navegación con el nombre «Miga de pan», en la que «Proyectos» lleva a «/projects», la flecha y la barra son decorativas y el nombre del proyecto es texto anunciado como página actual.
- EL SISTEMA muestra en la cabecera las etiquetas del proyecto con contorno, su nombre como encabezado de nivel 1 y el subtítulo.
- EL SISTEMA muestra «Probar la demo» como botón primario y «Ver código en GitHub», «App Store» y «Google Play» como secundarios, en ese orden y cada uno solo con su dirección externa. Por debajo de 1024 px van a todo el ancho, con las dos tiendas en una fila a partes iguales, o una sola a todo el ancho.
- EL SISTEMA muestra la ficha con Rol, Año, Stack y Plataformas, cada uno un texto, solo con los valores no vacíos, en celdas con separadores que se reparten el ancho a partes iguales desde 1024 px y en una columna sin separadores por debajo.
- EL SISTEMA muestra como captura principal la imagen del proyecto con su texto de captura como texto alternativo; sin imagen, el recuadro gris con ese texto, y sin texto, el recuadro vacío y decorativo.
- EL SISTEMA muestra, en el orden de los proyectos, un enlace al anterior y otro al siguiente con su nombre, anunciados como «Anterior: <nombre>» y «Siguiente: <nombre>» con la flecha decorativa; el primero no tiene anterior y el último no tiene siguiente. Desde 1024 px van en fila, cada uno en su mitad y con el siguiente alineado a la derecha, también cuando falta el otro.
- EL SISTEMA muestra al final el bloque de contacto de «/projects», compartido entre las dos páginas y al tamaño de Figma para esta página, con el título «¿Quieres algo así para tu idea?» como encabezado de nivel 2, el texto «Cuéntame qué quieres construir.», sin indicador, y «Hablemos», que lleva a «/#contacto».
- EL SISTEMA hace solo del nombre de cada tarjeta y del destacado, en la portada y en «/projects», un enlace a la página del proyecto, y muestra en el destacado de las dos el botón «Ver el proyecto» hacia ella, con su texto en los datos; todo solo para proyectos con página.
- EL SISTEMA exige en los datos que las direcciones de la demo, GitHub, App Store y Google Play sean http(s) y que el resumen y las plataformas sean texto; si un dato no cumple, falla un test.

## Requisitos no funcionales

- WCAG 2.2 AA en los dos temas: contraste de textos y botones; foco visible y sin tapar; pulsación de al menos 24 × 24 px; el nombre accesible de cada enlace empieza por su texto visible.
- La tolerancia de ±2 px vale para todas las medidas de Figma a 390 y 1440 px en los dos temas, no para textos ni altos que dependen de ellos.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, ningún texto se corta ni la página se desplaza en horizontal.
- La página se ve completa sin JavaScript y no carga nada de terceros.

## Casos límite

- SI la dirección «/projects/…» no corresponde a ningún proyecto con página, también por mayúsculas, como «/projects/Proyecto-1», ENTONCES EL SISTEMA muestra «no encontrada» con el estado 404.
- CUANDO el visitante pasa a otro proyecto o sale de la página, EL SISTEMA cambia el título y la descripción a los del nuevo proyecto o vuelve a «BricksToDev» sin descripción.
- SI solo hay un proyecto con página, ENTONCES EL SISTEMA no muestra anterior ni siguiente.
- SI faltan etiquetas, subtítulo, botones o todos los valores de la ficha, contando como vacío un valor con solo espacios, ENTONCES EL SISTEMA omite esa parte sin hueco y, sin subtítulo, no pone descripción.
- SI un nombre o un valor no cabe en una línea, ENTONCES EL SISTEMA lo pasa a la siguiente entre palabras.

## Fuera de alcance

- El caso de estudio en seis secciones con su índice lateral y sus enlaces, y el texto «Leer el caso de estudio» del botón del destacado, que llegarán en su propia spec.
- La galería de capturas, que llegará en su propia spec.
- «Probar la demo» y los demás botones de enlace en el listado de «/projects», y cambios en la ficha de su destacado, que sigue con Rol, Stack y Año.
- El orden circular de anterior y siguiente que muestra Figma.
- Rellenar los marcadores y usar logotipos oficiales de las tiendas.

## Criterios de finalización

- Cada proyecto con página se prerenderiza en su dirección con la miga, la cabecera, los botones con dirección, la ficha, la captura, anterior y siguiente, y el contacto; «Proyectos» sigue marcado en el encabezado.
- Una dirección de proyecto desconocida, con mayúsculas o de un proyecto sin identificador devuelve «no encontrada» con el estado 404.
- El nombre de las tarjetas y del destacado y «Ver el proyecto», en la portada y en «/projects», llevan a la página solo con identificador válido; el resto de la tarjeta no es enlace.
- El título y la descripción cambian al entrar, al pasar de proyecto y al salir; un dato no válido hace fallar un test.
- En los dos temas, las medidas coinciden con Figma ±2 px a 390 y 1440 px; AXE o Lighthouse no dan violaciones.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta, y sin JavaScript la página se ve completa.

## Preguntas abiertas

Ninguna.
