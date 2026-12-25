# Spec 004 — Stack

Status: implemented

## Contexto y objetivo

El Stack es la sección «01 · Stack» de la portada y va justo debajo de las Cifras. Enseña las tecnologías con las que trabaja el autor como un muro de ladrillos repartido en columnas por área, siguiendo la idea de marca de BricksToDev. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio a 1440 px y móvil a 390 px, en ambos temas). El autor pondrá las tecnologías reales más adelante: hasta entonces se publican los marcadores tal cual. Las columnas, los ladrillos y su orden los decide el autor solo en los datos, sin tocar el diseño. El contenido inicial es el de Figma más un marcador «[Framework]» al final de «back/»: «front/» con TypeScript (sólido), JavaScript (sólido) y [Framework] (hueco); «back/» con [Runtime], [Base de datos] y [Framework] (huecos); «móvil/» con Ionic (acento) y Android · iOS (sólido); «herramientas/» con Figma (sólido) y [Despliegue] (hueco).

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene la lista de tecnologías.

## Historias de usuario

- Como posible cliente, quiero ver de un vistazo con qué tecnologías trabaja el autor en cada área para saber si encaja con mi proyecto.
- Como usuario de lector de pantalla, quiero recorrer cada área como una lista con nombre para saber qué tecnologías incluye.
- Como autor, quiero añadir, quitar o reordenar tecnologías y columnas editando solo los datos, sin rehacer el diseño.

## Definiciones

- Ladrillo: recuadro con el nombre de una tecnología. Hay tres tipos: sólido (relleno), acento (relleno azul, solo decorativo) y hueco (borde discontinuo, marca un marcador pendiente).
- Ladrillo impar o par: según su posición en la columna contando desde arriba; cada ladrillo ocupa su propia fila dentro de la columna.
- Marcador: ladrillo hueco con un texto entre corchetes, como «[Framework]», que el autor sustituirá por una tecnología real.

## Requisitos funcionales

- EL SISTEMA muestra la sección Stack justo debajo de las Cifras, con la separación que ya dejan ellas, sobre una banda a todo el ancho de la página con el fondo de las tarjetas y una línea de 1 px del color de borde por defecto arriba y abajo; el contenido mantiene el ancho y los márgenes laterales del Hero.
- MIENTRAS la ventana mide 1024 px o más, EL SISTEMA da a la banda 88 px de relleno vertical y reparte las columnas como las Cifras: de una a cuatro, en una sola fila a partes iguales y a todo el ancho del contenido (una entera, dos mitades, tres tercios, cuatro cuartos, 266 px cada una a 1440 px), separadas 24 px; con cinco o más, todas en cuartos, con 24 px entre filas.
- MIENTRAS la ventana mide menos de 1024 px, sea cual sea su ancho, EL SISTEMA da a la banda 56 px de relleno vertical y coloca dos columnas por fila, de igual ancho, separadas 16 px y con 24 px entre filas, en el orden de los datos.
- EL SISTEMA muestra arriba una etiqueta monoespaciada «01 · Stack», en mayúsculas solo visualmente, y debajo el titular «Los ladrillos con los que construyo» como encabezado de nivel 2 que da nombre a la sección.
- EL SISTEMA muestra las columnas y los ladrillos definidos en los datos, en su orden, cada ladrillo con su texto y su tipo; cada columna crece hacia abajo con los ladrillos que tenga.
- EL SISTEMA exige en los datos al menos una columna, nombres de columna no vacíos, sin barra y sin repetir, y un tipo sólido, acento o hueco en cada ladrillo.
- EL SISTEMA alterna siempre los ladrillos en zigzag en todas las columnas y anchos: los impares se meten hacia dentro desde la derecha y los pares desde la izquierda, 24 px desde 1024 px y 16 px por debajo, de modo que todos miden lo mismo: el ancho de la columna menos ese desplazamiento.
- EL SISTEMA muestra cada ladrillo con un alto mínimo de 40 px, el texto centrado en vertical y 16 px de relleno lateral desde 1024 px y 12 px por debajo, con el fondo, el borde, el radio y la tipografía de Figma en cada tema; el hueco lleva su texto entre corchetes y un borde discontinuo con un color de borde reforzado propio de cada tema.
- EL SISTEMA expone cada columna al lector de pantalla como una lista con el nombre de la columna sin la barra (por ejemplo «front»; la barra solo se ve) y un elemento por ladrillo, que se lee con su texto tal cual, corchetes incluidos; el acento y el desplazamiento no se anuncian.
- EL SISTEMA muestra los ladrillos solo como texto: sin enlaces, efectos al pasar el ratón ni paradas de foco.

## Requisitos no funcionales

- WCAG 2.2 AA: el texto de los tres tipos de ladrillo, la etiqueta y los nombres de columna cumplen el contraste AA en ambos temas; los bordes y rellenos son decorativos y no se les exige 3:1.
- Coincidencia con Figma ±2 px en ambos temas a 390 px y a 1440 px, salvo la alternancia en zigzag, que se aparta de Figma a propósito; también en estas medidas (desde 1024 px / por debajo): etiqueta a titular 10/8; encabezado a muro 40/28; nombre de columna a primer ladrillo y entre ladrillos 10/8; titular 44/30 px; etiqueta y nombres de columna en monoespaciada 13/12 px; texto del ladrillo 16/14 px con peso 600; radio 6 px; discontinuo con trazo de 4 px y hueco de 4 px.
- Entre 320 y 1439 px, y con zoom al 200 % sobre una ventana de 640 px (320 px CSS), nada se corta ni hay desplazamiento horizontal; todo se ve antes de que cargue el JavaScript, sin saltos de diseño.
- La sección no carga nada de terceros.

## Casos límite

- SI el texto de un ladrillo o el nombre de una columna no cabe en una línea, ENTONCES pasa a la siguiente entre palabras y el ladrillo crece sin cortar el texto; una palabra solo se parte por dentro si no cabe sola, lo que se admite por debajo de unos 300 px CSS.
- SI un ladrillo tiene el texto vacío o solo espacios, ENTONCES no se muestra; SI una columna se queda sin ladrillos que mostrar, ENTONCES no se muestra, ni siquiera su nombre.
- SI el número de columnas no llena la última fila (cinco o más desde 1024 px, o un número impar por debajo), ENTONCES las que quedan conservan su ancho de cuarto o de mitad y se alinean a la izquierda.
- SI el autor sustituye un marcador por una tecnología real y cambia su tipo en los datos, ENTONCES el ladrillo pasa a verse y leerse como sólido o acento sin otro cambio.

## Fuera de alcance

- Elegir las tecnologías reales que sustituyen a los marcadores.
- Iconos o logotipos de las tecnologías.
- Enlaces, animaciones o efectos en los ladrillos.
- Dar significado al ladrillo acento o explicar los tipos con una leyenda.
- El resto de secciones de la portada: cada una tendrá su spec.

## Criterios de finalización

- La portada muestra, bajo las Cifras y sobre su banda, la etiqueta, el titular y las columnas de los datos con sus ladrillos, en su orden y con su tipo.
- En ambos temas, con el contenido inicial, la sección coincide con Figma ±2 px a 390 px (dos columnas) y a 1440 px (cuatro columnas), salvo los ladrillos, que alternan en zigzag y miden todos lo mismo.
- Cambiar los datos (añadir un ladrillo, una columna o cambiar un tipo) cambia la sección sin tocar el diseño, y los ladrillos siguen alternando.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni hay desplazamiento horizontal.
- En el árbol de accesibilidad de Chrome hay una sección con el titular como nombre y una lista con nombre por columna; AXE o Lighthouse no dan violaciones en ningún tema y la sección no añade paradas de foco; VoiceOver lo prueba el usuario.
- El texto se ve sin JavaScript y la sección no carga nada de terceros.

## Preguntas abiertas

Ninguna.
