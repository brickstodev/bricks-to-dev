# Spec 004 — Stack

Status: implemented

## Contexto y objetivo

El Stack es la sección «01 · Stack» de la portada y va justo debajo de las Cifras. Enseña las tecnologías con las que trabaja el autor como un muro de ladrillos repartido en columnas por área, siguiendo la idea de marca de BricksToDev. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio a 1440 px y móvil a 390 px, en ambos temas). El autor pondrá las tecnologías reales más adelante: hasta entonces se publican los marcadores tal cual. Las columnas, los ladrillos y su orden los decide el autor solo en los datos, sin tocar el diseño. El contenido inicial parte del de Figma, con «front/» ya rellenado por el autor y un marcador «[Framework]» al final de «back/»: «front/» con HTML, «CSS - SCSS», JavaScript, TypeScript, Angular, Tailwind y RxJs (todos sólidos); «back/» con [Runtime], [Base de datos] y [Framework] (huecos); «móvil/» con Ionic (acento) y Android · iOS (sólido); «herramientas/» con Figma (sólido) y [Despliegue] (hueco). Para que las tecnologías se reconozcan de un vistazo, un ladrillo puede llevar delante del texto el logotipo de su tecnología con el color de su marca; lo llevan los siete de «front/».

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene la lista de tecnologías.

## Historias de usuario

- Como posible cliente, quiero ver de un vistazo con qué tecnologías trabaja el autor en cada área para saber si encaja con mi proyecto.
- Como posible cliente, quiero reconocer las tecnologías por su logotipo para recorrer el muro más rápido.
- Como usuario de lector de pantalla, quiero recorrer cada área como una lista con nombre para saber qué tecnologías incluye.
- Como autor, quiero añadir, quitar o reordenar tecnologías, columnas e iconos editando solo los datos, sin rehacer el diseño.

## Definiciones

- Ladrillo: recuadro con el nombre de una tecnología. Hay tres tipos: sólido (relleno), acento (relleno azul, solo decorativo) y hueco (borde discontinuo, marca un marcador pendiente).
- Ladrillo impar o par: según su posición en la columna contando desde arriba; cada ladrillo ocupa su propia fila dentro de la columna.
- Marcador: ladrillo hueco con un texto entre corchetes, como «[Framework]», que el autor sustituirá por una tecnología real.
- Icono: logotipo de una sola forma y un solo color de Simple Icons (licencia CC0), servido desde el propio dominio. Hay siete, con estos colores de marca: HTML5 #E34F26 (ladrillo HTML), Sass #CC6699 (ladrillo «CSS - SCSS»; no hay icono de CSS), JavaScript #F7DF1E, TypeScript #3178C6, Angular, Tailwind CSS #06B6D4 y ReactiveX #B7178C (ladrillo RxJs). Excepción: Angular usa la forma de su logotipo actual pintada con el degradado oficial de 2023, de rojo a rosa y a violeta (aproximadamente #E40035, #F60A48 y #9C14F7), en lugar del casi negro que le da Simple Icons, que no se vería en el tema oscuro.

## Requisitos funcionales

- EL SISTEMA muestra la sección Stack justo debajo de las Cifras, con la separación que ya dejan ellas, sobre una banda a todo el ancho de la página con el fondo de las tarjetas y una línea de 1 px del color de borde por defecto arriba y abajo; el contenido mantiene el ancho y los márgenes laterales del Hero.
- MIENTRAS la ventana mide 1024 px o más, EL SISTEMA da a la banda 88 px de relleno vertical y reparte las columnas como las Cifras: de una a cuatro, en una sola fila a partes iguales y a todo el ancho del contenido (una entera, dos mitades, tres tercios, cuatro cuartos, 266 px cada una a 1440 px), separadas 24 px; con cinco o más, todas en cuartos, con 24 px entre filas.
- MIENTRAS la ventana mide menos de 1024 px, sea cual sea su ancho, EL SISTEMA da a la banda 56 px de relleno vertical y coloca dos columnas por fila, de igual ancho, separadas 16 px y con 24 px entre filas, en el orden de los datos.
- EL SISTEMA muestra arriba una etiqueta monoespaciada «01 · Stack», en mayúsculas solo visualmente, y debajo el titular «Los ladrillos con los que construyo» como encabezado de nivel 2 que da nombre a la sección.
- EL SISTEMA muestra las columnas y los ladrillos definidos en los datos, en su orden, cada ladrillo con su texto, su tipo y, si lo lleva, su icono; cada columna crece hacia abajo con los ladrillos que tenga.
- EL SISTEMA exige en los datos al menos una columna, nombres de columna no vacíos, sin barra y sin repetir, un tipo sólido, acento o hueco en cada ladrillo y, si un ladrillo lleva icono, que sea uno de los siete.
- EL SISTEMA alterna siempre los ladrillos en zigzag en todas las columnas y anchos: los impares se meten hacia dentro desde la derecha y los pares desde la izquierda, 24 px desde 1024 px y 16 px por debajo, de modo que todos miden lo mismo: el ancho de la columna menos ese desplazamiento.
- EL SISTEMA muestra cada ladrillo con un alto mínimo de 40 px, el texto centrado en vertical y 16 px de relleno lateral desde 1024 px, 12 px entre 360 y 1023 px y 8 px por debajo de 360 px, con el fondo, el borde, el radio y la tipografía de Figma en cada tema; el hueco lleva su texto entre corchetes y un borde discontinuo con un color de borde reforzado propio de cada tema.
- MIENTRAS un ladrillo lleva icono, EL SISTEMA lo muestra delante del texto, de 16 px desde 1024 px y 14 px por debajo, a 8 px del texto, centrado en vertical y siempre con el color de su marca (el degradado, en Angular), en cualquier tipo de ladrillo y en ambos temas; un ladrillo sin icono se ve igual que sin esta función.
- EL SISTEMA expone cada columna al lector de pantalla como una lista con el nombre de la columna sin la barra (por ejemplo «front»; la barra solo se ve) y un elemento por ladrillo, que se lee con su texto tal cual, corchetes incluidos; el acento, el desplazamiento y el icono no se anuncian, y ni los ladrillos ni sus iconos llevan enlaces, efectos al pasar el ratón ni paradas de foco.

## Requisitos no funcionales

- WCAG 2.2 AA: el texto de los tres tipos de ladrillo, la etiqueta y los nombres de columna cumplen el contraste AA en ambos temas; los bordes, los rellenos y los iconos son decorativos y no se les exige 3:1.
- Coincidencia con Figma ±2 px en ambos temas a 390 px y a 1440 px, salvo la alternancia en zigzag y los iconos, que se apartan de Figma a propósito; también en estas medidas (desde 1024 px / por debajo): etiqueta a titular 10/8; encabezado a muro 40/28; nombre de columna a primer ladrillo y entre ladrillos 10/8; titular 44/30 px; etiqueta y nombres de columna en monoespaciada 13/12 px; texto del ladrillo 16/14 px con peso 600; radio 6 px; discontinuo con trazo de 4 px y hueco de 4 px.
- Entre 320 y 1439 px, y con zoom al 200 % sobre una ventana de 640 px (320 px CSS), nada se corta ni hay desplazamiento horizontal; todo se ve antes de que cargue el JavaScript, sin saltos de diseño, también los iconos.
- La sección no carga nada de terceros: los iconos se sirven desde el propio dominio.

## Casos límite

- SI el texto de un ladrillo o el nombre de una columna no cabe en una línea, ENTONCES pasa a la siguiente entre palabras y el ladrillo crece sin cortar el texto; una palabra solo se parte por dentro si no cabe sola, lo que se admite por debajo de 310 px CSS; con el contenido actual, desde 310 px ninguna palabra se parte por dentro, tampoco en los ladrillos con icono.
- SI el texto de un ladrillo con icono parte en varias líneas, ENTONCES el icono no se desplaza, no se encoge ni se deforma y sigue centrado en vertical delante del texto.
- SI un ladrillo tiene el texto vacío o solo espacios, ENTONCES no se muestra, aunque lleve icono; SI una columna se queda sin ladrillos que mostrar, ENTONCES no se muestra, ni siquiera su nombre.
- SI el número de columnas no llena la última fila (cinco o más desde 1024 px, o un número impar por debajo), ENTONCES las que quedan conservan su ancho de cuarto o de mitad y se alinean a la izquierda.
- SI el autor sustituye un marcador por una tecnología real y cambia su tipo o le pone icono en los datos, ENTONCES el ladrillo pasa a verse y leerse como sólido o acento, con su icono, sin otro cambio.

## Fuera de alcance

- Elegir las tecnologías reales que sustituyen a los marcadores de «back/» y «herramientas/»: lo hace el autor en los datos.
- Iconos de otras tecnologías, iconos en el nombre de la columna e iconos que se puedan pulsar.
- Enlaces, animaciones o efectos en los ladrillos.
- Dar significado al ladrillo acento o explicar los tipos con una leyenda.
- El resto de secciones de la portada: cada una tendrá su spec.

## Criterios de finalización

- La portada muestra, bajo las Cifras y sobre su banda, la etiqueta, el titular y las columnas de los datos con sus ladrillos, en su orden y con su tipo; los siete ladrillos de «front/» llevan su icono delante del texto, con su color de marca (Angular, con su degradado) en ambos temas.
- En ambos temas, con el contenido inicial, la sección coincide con Figma ±2 px a 390 px (dos columnas) y a 1440 px (cuatro columnas), salvo los ladrillos, que alternan en zigzag, miden todos lo mismo y pueden llevar icono, y la columna «front/», que tiene más ladrillos que en Figma.
- Cambiar los datos (añadir un ladrillo, una columna, cambiar un tipo o poner o quitar un icono) cambia la sección sin tocar el diseño, y los ladrillos siguen alternando; un ladrillo sin icono se ve como antes.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni hay desplazamiento horizontal.
- En el árbol de accesibilidad de Chrome hay una sección con el titular como nombre y una lista con nombre por columna cuyos elementos se leen solo con su texto, sin los iconos; AXE o Lighthouse no dan violaciones en ningún tema y la sección no añade paradas de foco; VoiceOver lo prueba el usuario.
- El texto y los iconos se ven sin JavaScript y la sección no carga nada de terceros.

## Preguntas abiertas

- Ninguna.
