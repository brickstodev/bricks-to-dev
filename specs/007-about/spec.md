# Spec 007 — Sobre mí

Status: implemented

## Contexto y objetivo

Sobre mí es la sección «04 · Sobre mí» de la portada y va justo debajo del Blog. Cuenta quién es el autor: una historia breve, su trayectoria por etapas y una tarjeta «/ahora» con lo que hace en este momento. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio y móvil, solo en tema claro). La historia, las etapas, la tarjeta y el CV los decide el autor solo en los datos. El contenido inicial son los textos de Figma tal cual, con sus marcadores («[Puesto]», «[Empresa]», «[AÑO]», «[Formación]», «[Tema]», «[Libro]», «[FECHA]» y la historia de relleno), que se ven como cualquier texto hasta que el autor los sustituya, y sin CV.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene su historia, su trayectoria y su tarjeta «/ahora».

## Historias de usuario

- Como posible cliente, quiero leer quién es el autor y por dónde ha pasado para decidir si encaja con mi proyecto.
- Como visitante, quiero ver en qué trabaja, qué aprende y qué lee ahora para saber si su información está al día.
- Como reclutador, quiero descargar su CV en PDF para guardarlo o compartirlo.
- Como usuario de lector de pantalla, quiero recorrer la trayectoria como una lista y la tarjeta «/ahora» como pares de etiqueta y valor.
- Como autor, quiero añadir, quitar o reordenar etapas y filas de «/ahora», cambiar su fecha y poner el CV editando solo los datos.

## Definiciones

- Etapa: un paso de la trayectoria, con un título (como «[Puesto] · [Empresa]») y sus años (como «[AÑO] — hoy»).
- Tarjeta «/ahora»: una fecha de actualización y una lista de filas, cada una con una etiqueta (como «Construyendo») y un valor.
- Ruta del CV: dirección de un PDF del propio sitio; vacía o con solo espacios cuenta como ausente. Es interna si empieza por «/» y no por «//», y termina en «.pdf» en minúsculas, sin parámetros.

## Requisitos funcionales

- EL SISTEMA muestra la sección justo debajo del Blog, con el ancla «#sobre-mi», sobre el fondo de la página sin banda propia, con el ancho y los márgenes del Hero y el relleno vertical de Proyectos.
- EL SISTEMA muestra la etiqueta monoespaciada «04 · Sobre mí», en mayúsculas solo visuales, y el titular «Bases sólidas, piezas que encajan» como encabezado de nivel 2 que da nombre a la sección, con el mismo estilo que en Proyectos y Blog.
- EL SISTEMA muestra siempre la sección, con el encabezado y la historia de los datos como un único párrafo bajo el titular, sin límite de longitud, aunque no haya etapas, CV ni tarjeta «/ahora».
- EL SISTEMA muestra las etapas de los datos, todas, sin límite y en su orden, como una lista sin numerar con el nombre accesible «Trayectoria» oculto a la vista, con una línea separadora arriba y otra bajo cada etapa, cada una con su título y sus años.
- MIENTRAS el ancho es de 1024 px o más, EL SISTEMA muestra los años de cada etapa a la derecha en la misma fila que su título, estrechando y partiendo el título sin partir nunca los años, y si aun así no caben pasa los años debajo del título; por debajo de 1024 px, siempre debajo del título.
- SI los datos traen la ruta del CV, ENTONCES EL SISTEMA muestra tras la trayectoria el enlace «Descargar CV (PDF) →», que pide al navegador descargar el PDF (abrirlo en el visor, como hace iOS, también vale) y cuyo nombre accesible es «Descargar CV (PDF)»; si no la traen, no lo muestra. Con el contenido inicial no se muestra.
- EL SISTEMA muestra la tarjeta «/ahora» como un contenedor sin zona propia (ni región ni aside), con la cabecera «/ahora» en mayúsculas solo visuales como encabezado de nivel 3 (se acepta que el lector de pantalla diga «barra ahora») y, fuera del encabezado y a la derecha, el texto aparte «act. » con su fecha, que el lector de pantalla anuncia como «actualizado» y la fecha.
- EL SISTEMA muestra las filas de la tarjeta «/ahora», todas, sin límite y en su orden, como pares de etiqueta y valor.
- MIENTRAS el ancho es de 1024 px o más, EL SISTEMA muestra la sección en dos columnas alineadas arriba: a la izquierda encabezado, historia, trayectoria y CV, y a la derecha la tarjeta con ancho fijo, que no se queda fija al desplazar; entre 640 y 1023 px, una columna con la tarjeta al final a todo el ancho; por debajo de 640 px, igual en una columna.
- EL SISTEMA exige en los datos una historia que no esté vacía ni sea solo espacios, que cada etapa tenga título y años y cada fila de «/ahora» etiqueta y valor no vacíos, y que la ruta del CV, si la hay, sea interna; si un dato no cumple, falla un test.

## Requisitos no funcionales

- WCAG 2.2 AA en ambos temas: contraste de textos, tarjeta y enlace; foco visible y área de pulsación de al menos 24 × 24 px en el enlace del CV. En tema oscuro no se exige que la tarjeta se distinga del fondo: basta con el borde del tema.
- Figma ±2 px solo en tema claro, a 390 y 1440 px, en estructura y medidas, no en textos ni en los altos que dependen de ellos: sección 96/152 en escritorio y 56/24 en móvil; columnas con 48 de separación y tarjeta de 380 de ancho; tarjeta con relleno 32 en escritorio y 22 en móvil y radio 16; etapas con relleno vertical 18 en escritorio y 14 en móvil; huecos de 24 entre bloques en escritorio y 20 en móvil, 8 en el encabezado en móvil, 18 dentro de la tarjeta en escritorio y 14 en móvil, y 4 entre etiqueta y valor en escritorio y 2 en móvil.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni la página se desplaza en horizontal.
- Todo se ve antes de que cargue el JavaScript y la sección no carga nada de terceros.

## Casos límite

- SI los datos no traen etapas, ENTONCES EL SISTEMA no muestra la trayectoria ni sus líneas separadoras, y si tampoco hay CV la columna termina en la historia sin dejar hueco.
- SI la tarjeta «/ahora» no trae filas, ENTONCES EL SISTEMA no muestra la tarjeta y, desde 1024 px, la columna «Sobre mí» ocupa todo el ancho, con la historia limitada a un ancho legible de unos 70 caracteres.
- SI la fecha de «/ahora» falta, está vacía o solo tiene espacios, ENTONCES EL SISTEMA muestra solo «/ahora» en su cabecera, sin «act.»; si es larga, pasa a la línea siguiente entre palabras y sigue alineada a la derecha.
- SI un título de etapa, un valor o la historia no caben en una línea, ENTONCES EL SISTEMA los pasa a la siguiente entre palabras, y parte donde haga falta las palabras que no caben solas (URLs, términos largos) para no desbordar.
- SI la ruta del CV no corresponde a un archivo de la carpeta pública, ENTONCES el enlace guardaría la página de error como un PDF falso; que el archivo exista se comprueba en la validación.

## Fuera de alcance

- El enlace «Ver /uses» de la tarjeta y la página /uses.
- El enlace «Sobre mí» del encabezado, que hoy apunta a /about-me (una página futura) y no a esta sección, la propia página /about-me y el resto de secciones de la portada: esta spec no los cambia.
- Rellenar los marcadores, escribir la historia o subir el PDF del CV: lo hace el autor en los datos, y subir el PDF exige que el autor confirme los datos que contiene, porque un CV suele llevar email y teléfono.
- Fechas reales con formato o cálculo automático de los años o de la fecha de actualización.
- Fotos, avatar, animaciones o enlaces dentro de las etapas.

## Criterios de finalización

- La portada muestra, bajo el Blog y en «#sobre-mi», la etiqueta, el titular, la historia, las tres etapas y la tarjeta «/ahora» del contenido inicial, sin enlace de CV ni de /uses.
- En tema claro, la estructura, las medidas y los huecos coinciden con Figma ±2 px a 390 y 1440 px; en oscuro cumple el contraste AA con los tokens del tema.
- Añadir o quitar etapas o filas, vaciar una lista, cambiar o vaciar la fecha o poner la ruta del CV cambia la sección sin tocar el diseño.
- En el árbol de accesibilidad hay una sección con el titular como nombre, una lista «Trayectoria» con una entrada por etapa y, sin zona propia, un encabezado de nivel 3 «/ahora» seguido de la fecha y los pares de etiqueta y valor; AXE o Lighthouse no dan violaciones en ningún tema.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni hay desplazamiento horizontal, tampoco con palabras largas en los datos.
- El contenido se ve sin JavaScript y la sección no carga nada de terceros.

## Preguntas abiertas

Ninguna.
