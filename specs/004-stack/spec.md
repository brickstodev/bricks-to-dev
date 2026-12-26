# Spec 004 — Stack

Status: implemented

## Contexto y objetivo

El Stack es la sección «01 · Stack» de la portada y va justo debajo de las Cifras. Enseña las tecnologías con las que trabaja el autor como un muro de ladrillos repartido en columnas por área, siguiendo la idea de marca de BricksToDev. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio a 1440 px y móvil a 390 px, en ambos temas), del que la sección se aparta a propósito en el color de los ladrillos, su alternancia y sus iconos. Las columnas, los ladrillos, su tono y su orden los decide el autor solo en los datos, sin tocar el diseño. El contenido inicial es: «front/» con HTML, «CSS - SCSS», JavaScript, TypeScript, Angular, Tailwind y RxJs; «back/» con NodeJS, TypeScript, NestJS, MongoDB y SQL; «móvil/» con Ionic, Capacitor, Android e iOS; «administración de sistemas/» con Linux, Windows y VMs; «herramientas/» con Figma y [Despliegue]; y tres columnas sin nombre con Figma y [Despliegue]. Para que las tecnologías se reconozcan de un vistazo, un ladrillo puede llevar delante del texto el logotipo de su tecnología con el color de su marca; lo llevan todos los de «front/», «back/», «móvil/» y «administración de sistemas/».

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene la lista de tecnologías.

## Historias de usuario

- Como posible cliente, quiero ver de un vistazo con qué tecnologías trabaja el autor en cada área para saber si encaja con mi proyecto.
- Como posible cliente, quiero reconocer las tecnologías por su logotipo para recorrer el muro más rápido.
- Como usuario de lector de pantalla, quiero recorrer cada área como una lista con nombre para saber qué tecnologías incluye.
- Como autor, quiero añadir, quitar o reordenar tecnologías, columnas, tonos e iconos editando solo los datos, sin rehacer el diseño.

## Definiciones

- Ladrillo: recuadro relleno con el nombre de una tecnología en el color de texto principal del tema. Hay cinco tonos de azul que siguen el tema, cada uno con su fondo y su borde: en oscuro son oscuros, del primero (el más oscuro) al quinto, con el borde algo más claro; en claro son claros, del primero (el más claro) al quinto, con el borde algo más oscuro. Solo son decorativos.
- Ladrillo impar o par: según su posición en la columna contando desde arriba; cada ladrillo ocupa su propia fila dentro de la columna.
- Marcador: texto entre corchetes, como «[Despliegue]», que el autor sustituirá por una tecnología real; se ve como cualquier otro ladrillo.
- Icono: logotipo de una sola forma y un solo color, servido desde el propio dominio. Hay dieciocho, de Simple Icons (licencia CC0) salvo Windows, con estos colores de marca: HTML5 #E34F26 (ladrillo HTML), Sass #CC6699 (ladrillo «CSS - SCSS»; no hay icono de CSS), JavaScript #F7DF1E, TypeScript #3178C6 (en «front/» y en «back/»), Angular, Tailwind CSS #06B6D4, ReactiveX #B7178C (ladrillo RxJs), Node.js #5FA04E (ladrillo NodeJS), NestJS #E0234E, MongoDB #47A248, PostgreSQL #4169E1 (ladrillo SQL), Ionic #3880FF, Capacitor #119EFF, Android #3DDC84, Apple (ladrillo iOS), Linux #FCC624, Windows y Proxmox #E57000 (ladrillo VMs). Excepciones: Angular usa la forma de su logotipo actual con el degradado oficial de 2023, de rojo a rosa y a violeta (aproximadamente #E40035, #F60A48 y #9C14F7); iOS usa la manzana de Apple en blanco #FFFFFF en el tema oscuro y en negro en el claro; Linux se ve en negro en el tema claro; Windows no está en Simple Icons y es un dibujo propio del sitio con las cuatro ventanas en #0078D4.

## Requisitos funcionales

- EL SISTEMA muestra la sección Stack justo debajo de las Cifras, con la separación que ya dejan ellas, sobre una banda a todo el ancho de la página con el fondo de las tarjetas y una línea de 1 px del color de borde por defecto arriba y abajo; el contenido mantiene el ancho y los márgenes laterales del Hero.
- MIENTRAS la ventana mide 1024 px o más, EL SISTEMA da a la banda 88 px de relleno vertical y reparte las columnas como las Cifras: de una a cuatro, en una sola fila a partes iguales y a todo el ancho del contenido (una entera, dos mitades, tres tercios, cuatro cuartos, 266 px cada una a 1440 px), separadas 24 px; con cinco o más, todas en cuartos, con 24 px entre filas.
- MIENTRAS la ventana mide menos de 1024 px, sea cual sea su ancho, EL SISTEMA da a la banda 56 px de relleno vertical y coloca dos columnas por fila, de igual ancho, separadas 16 px y con 24 px entre filas, en el orden de los datos.
- EL SISTEMA muestra arriba una etiqueta monoespaciada «01 · Stack», en mayúsculas solo visualmente, y debajo el titular «Los ladrillos con los que construyo» como encabezado de nivel 2 que da nombre a la sección.
- EL SISTEMA muestra las columnas y los ladrillos definidos en los datos, en su orden, cada columna con su nombre seguido de una barra y cada ladrillo con su texto, su tono y, si lo lleva, su icono; cada columna crece hacia abajo con los ladrillos que tenga.
- EL SISTEMA exige en los datos al menos una columna, nombres de columna sin barra y que no se repitan cuando no están vacíos (un nombre con solo espacios cuenta como vacío, y se comparan sin los espacios del principio y del final), uno de los cinco tonos en cada ladrillo y, si un ladrillo lleva icono, que sea uno de los dieciocho.
- EL SISTEMA alterna siempre los ladrillos en zigzag en todas las columnas y anchos: los impares se meten hacia dentro desde la derecha y los pares desde la izquierda, 24 px desde 1024 px y 16 px por debajo, de modo que todos miden lo mismo: el ancho de la columna menos ese desplazamiento.
- EL SISTEMA muestra cada ladrillo con un alto mínimo de 40 px, el texto en el color principal del tema centrado en vertical, 16 px de relleno lateral desde 1024 px, 12 px entre 360 y 1023 px y 8 px por debajo de 360 px, un borde continuo de 1 px y el fondo y el borde de su tono en el tema activo, con el radio y la tipografía de Figma.
- MIENTRAS un ladrillo lleva icono, EL SISTEMA lo muestra delante del texto, de 16 px desde 1024 px y 14 px por debajo, a 8 px del texto, centrado en vertical y siempre con el color de su marca (el degradado en Angular), en cualquier tono y en ambos temas, salvo la manzana de iOS, blanca en oscuro y negra en claro, y Linux, negro en claro; un ladrillo sin icono se ve igual que sin esta función.
- EL SISTEMA expone cada columna al lector de pantalla como una lista con el nombre de la columna sin la barra (por ejemplo «front»; la barra solo se ve) y un elemento por ladrillo, que se lee con su texto tal cual, corchetes incluidos; el tono, el desplazamiento y el icono no se anuncian, y ni los ladrillos ni sus iconos llevan enlaces, efectos al pasar el ratón ni paradas de foco.

## Requisitos no funcionales

- WCAG 2.2 AA: el texto sobre los cinco tonos (de 15,4:1 a 10,6:1 en claro y de 14,8:1 a 8,1:1 en oscuro), la etiqueta y los nombres de columna cumplen el contraste AA en ambos temas; los bordes, los rellenos y los iconos son decorativos y no se les exige 3:1, aunque algunos iconos apenas contrasten: en oscuro, PostgreSQL, Windows, RxJS y el violeta de Angular sobre los tonos más claros; en claro, JavaScript, Android y Tailwind. Se reconocen por la forma y su color de marca no cambia; solo la manzana de iOS y Linux cambian de color con el tema.
- Coincidencia con Figma ±2 px en ambos temas a 390 px y a 1440 px, salvo los colores de los ladrillos, la alternancia en zigzag y los iconos; también en estas medidas (desde 1024 px / por debajo): etiqueta a titular 10/8; encabezado a muro 40/28; nombre de columna a primer ladrillo y entre ladrillos 10/8; titular 44/30 px; etiqueta y nombres de columna en monoespaciada 13/12 px; texto del ladrillo 16/14 px con peso 600; radio 6 px.
- Entre 320 y 1439 px, y con zoom al 200 % sobre una ventana de 640 px (320 px CSS), nada se corta ni hay desplazamiento horizontal; todo se ve antes de que cargue el JavaScript, sin saltos de diseño, también los iconos.
- La sección no carga nada de terceros: los iconos se sirven desde el propio dominio.

## Casos límite

- SI el texto de un ladrillo o el nombre de una columna no cabe en una línea, ENTONCES pasa a la siguiente entre palabras y el ladrillo crece sin cortar el texto; una palabra solo se parte por dentro si no cabe sola, lo que se admite por debajo de 310 px CSS; con el contenido actual, desde 310 px ninguna palabra se parte por dentro, tampoco en los ladrillos con icono. Si un nombre de columna ocupa más líneas que el de su vecina de fila (por ejemplo «administración de sistemas/» por debajo de 1024 px), sus ladrillos empiezan más abajo: los nombres de una misma fila no reservan el mismo alto.
- SI el texto de un ladrillo con icono parte en varias líneas, ENTONCES el icono no se desplaza, no se encoge ni se deforma y sigue centrado en vertical delante del texto.
- SI un ladrillo tiene el texto vacío o solo espacios, ENTONCES no se muestra, aunque lleve icono; SI una columna se queda sin ladrillos que mostrar, ENTONCES no se muestra, ni siquiera su nombre.
- SI el número de columnas no llena la última fila (cinco o más desde 1024 px, o un número impar por debajo), ENTONCES las que quedan conservan su ancho de cuarto o de mitad y se alinean a la izquierda.
- SI una columna tiene el nombre vacío o solo con espacios, ENTONCES su nombre visible queda vacío, sin la barra, pero conserva el alto de una línea para que sus ladrillos sigan alineados con los de las columnas con nombre, y su lista no lleva nombre accesible.

## Fuera de alcance

- Elegir las tecnologías reales que sustituyen a los marcadores y el contenido de las columnas sin nombre: lo hace el autor en los datos.
- Iconos de otras tecnologías (Figma, despliegue), iconos en el nombre de la columna e iconos que se puedan pulsar.
- Enlaces, animaciones o efectos en los ladrillos.
- Dar significado a los tonos o explicarlos con una leyenda.
- El resto de secciones de la portada: cada una tendrá su spec.

## Criterios de finalización

- La portada muestra, bajo las Cifras y sobre su banda, la etiqueta, el titular y las columnas de los datos con sus ladrillos, en su orden y con su tono; los ladrillos de «front/», «back/», «móvil/» y «administración de sistemas/» llevan su icono delante del texto, con su color de marca (Angular con su degradado) en ambos temas, salvo iOS, blanco en oscuro y negro en claro, y Linux, negro en claro; los ladrillos son oscuros en el tema oscuro y claros en el claro.
- En ambos temas, con el contenido inicial, la sección coincide con Figma ±2 px a 390 px (dos columnas por fila) y a 1440 px (cuatro por fila), salvo los ladrillos, que tienen sus cinco tonos por tema, alternan en zigzag, miden todos lo mismo y pueden llevar icono, y el número de columnas y ladrillos, que es mayor que en Figma.
- Cambiar los datos (añadir un ladrillo o una columna, dejar una columna sin nombre, cambiar un tono o poner o quitar un icono) cambia la sección sin tocar el diseño, y los ladrillos siguen alternando y alineados; un ladrillo sin icono se ve como antes.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni hay desplazamiento horizontal.
- En el árbol de accesibilidad de Chrome hay una sección con el titular como nombre, una lista por columna, con nombre si la columna lo tiene, cuyos elementos se leen solo con su texto, sin los iconos; AXE o Lighthouse no dan violaciones en ningún tema y la sección no añade paradas de foco; VoiceOver lo prueba el usuario.
- El texto y los iconos se ven sin JavaScript y la sección no carga nada de terceros.

## Preguntas abiertas

Ninguna.
