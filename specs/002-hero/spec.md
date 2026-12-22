# Spec 002 — Hero

Status: implemented

## Contexto y objetivo

El Hero es la segunda pieza de la portada y va justo bajo el encabezado. En pocos segundos dice quién es el autor, a qué se dedica y que está disponible, y lleva a sus proyectos, a su blog y a sus redes. La spec incluye también la fila de redes al pie del menú móvil del encabezado, que se dejó fuera en el encabezado. Las dos ubicaciones muestran la misma lista de redes. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio a 1440 px y móvil a 390 px, en ambos temas).

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.

## Historias de usuario

- Como posible cliente, quiero saber nada más entrar quién es el autor, qué hace y si está disponible para decidir si sigo leyendo.
- Como visitante, quiero ir desde la portada a los proyectos o al blog con un solo clic.
- Como reclutador o colaborador, quiero encontrar sus perfiles de GitHub y LinkedIn en la portada y en el menú móvil.
- Como usuario de teclado o lector de pantalla, quiero recorrer y entender el Hero sin ratón y saber qué enlaces me sacan del sitio.

## Definiciones

- Fila de redes: los enlaces de texto subrayados "GitHub" (https://github.com/brickstodev) y "LinkedIn" (https://www.linkedin.com/in/alex-brito-de-las-cuevas/), en ese orden.
- Terminal: el recuadro con una barra de tres puntos, el título "~/bricksto" y una salida de comandos fija.

## Requisitos funcionales

- EL SISTEMA muestra el Hero al inicio de la portada, bajo el encabezado, con la etiqueta fija "Disponible para proyectos" y un punto verde, el titular, la intro, los botones "Ver proyectos →" (primario) y "Leer el blog" (secundario), la fila de redes y la terminal.
- EL SISTEMA muestra el titular, único título principal de la portada, en dos líneas desde 1024 px de ancho: "Construyo software," y "ladrillo a ladrillo." en el azul de acento.
- EL SISTEMA muestra la intro "Soy Alex Brito de las Cuevas, full-stack developer. Diseño y construyo apps web y móviles completas, del servidor al último píxel, y cuento cómo lo hago en mi blog." con el nombre en negrita.
- CUANDO el visitante pulsa "Ver proyectos →" o "Leer el blog", EL SISTEMA navega a `/projects` o a `/blog` sin recargar.
- CUANDO el visitante pulsa una red, en el Hero o en el menú móvil, EL SISTEMA abre su URL en una pestaña nueva sin enviarle la página de origen.
- MIENTRAS la ventana mide 1024 px o más, EL SISTEMA muestra el texto a la izquierda y la terminal a la derecha.
- MIENTRAS la ventana mide menos de 1024 px, EL SISTEMA muestra todo en una columna: los botones uno encima del otro y a todo el ancho de la columna de contenido, después la fila de redes y debajo la terminal.
- MIENTRAS el menú móvil está abierto, EL SISTEMA muestra la fila de redes a su pie, con los mismos enlaces y en el mismo orden que en el Hero.
- CUANDO el visitante pulsa una red con un clic normal y el menú móvil abierto, EL SISTEMA cierra el menú; el clic con la rueda, con Ctrl, Cmd, Mayús o Alt y el menú contextual no lo cierran.
- EL SISTEMA muestra la terminal entera desde la primera carga y sin ninguna animación, con estas líneas: `$ whoami`, `Alex Brito de las Cuevas`, `$ cat role.txt`, `full-stack developer`, `$ ls obras/`, `bricks-to-dev/  smooth-ui/  pellizco/` y, en todos los anchos, una última línea `$ ` con un cursor fijo.

## Requisitos no funcionales

- WCAG 2.2 AA: todo se usa con teclado y foco visible; objetivos de al menos 24 px de alto; los dos botones se anuncian como enlaces y la flecha de "Ver proyectos →" no se lee; las redes se anuncian como "GitHub (abre en una pestaña nueva)" y "LinkedIn (abre en una pestaña nueva)"; de la terminal solo se lee la lista de obras; la disponibilidad no se comunica solo con el color del punto.
- A 390 y 1440 px, en ambos temas, el Hero y el menú móvil coinciden con Figma con ±2 px y los colores y tipografías de los tokens, con los botones de 51 y 53 px de alto, como en Figma (el secundario lleva borde de 1 px). Las filas de redes del Hero y del menú, y "Hablemos", se alinean desde la izquierda como en Figma, y el hueco de los enlaces que no van queda vacío. Entre 320 y 1439 px, y con zoom al 200 %, nada se corta ni hay desplazamiento horizontal.
- El texto del Hero se ve completo antes de que cargue el JavaScript, sin saltos de diseño al cargarlo.
- Los enlaces a redes no cargan nada de terceros (ni iconos, ni widgets, ni seguimiento) y no se envía ningún dato del visitante.

## Casos límite

- MIENTRAS no existan, `/projects` y `/blog` muestran "no encontrada".
- SI la ventana mide menos de 1024 px o hay zoom, ENTONCES el titular puede partirse por palabras, pero "ladrillo a ladrillo." empieza siempre en una línea nueva.
- SI la línea de obras no cabe a lo ancho, ENTONCES pasa a la línea siguiente dentro de la terminal, sin cortar ninguna obra.
- MIENTRAS el menú móvil está abierto, la fila de redes entra en el recorrido del foco del menú y, si el menú no cabe, se llega a ella desplazando el menú.
- Con la fila de redes en el menú, el pie con "Hablemos" y las redes sigue pegado al fondo del menú, como en Figma, y el hueco de la fila "Tema" queda por encima de "Hablemos".

## Fuera de alcance

- Las páginas Proyectos y Blog y el resto de secciones de la portada: cada una tendrá su spec.
- Los enlaces a X e Instagram y el texto "@brickstodev".
- Del diseño del menú móvil, el enlace "Contacto" y el interruptor "Tema oscuro", como en el encabezado.
- Cualquier animación de la terminal o de la etiqueta, y cambiar la etiqueta según el estado.
- Hacer enlaces de las obras que lista la terminal.

## Criterios de finalización

- A 390 y 1440 px, en ambos temas, el Hero y el menú móvil coinciden con Figma ±2 px; entre 320 y 1439 px nada se corta ni hay desplazamiento horizontal.
- "Ver proyectos →" y "Leer el blog" llevan a `/projects` y `/blog` sin recargar, y el lector de pantalla los anuncia como enlaces, sin la flecha.
- En el Hero y en el menú móvil, GitHub y LinkedIn abren sus URL en una pestaña nueva, en ese orden, sin enviar la página de origen y con su aviso de pestaña nueva en el nombre accesible.
- La portada tiene un solo título principal y "ladrillo a ladrillo." empieza siempre en una línea nueva.
- La terminal se ve entera al cargar, sin animación y con el cursor fijo en todos los anchos, y el lector de pantalla solo lee la lista de obras.
- Con teclado se recorre todo el Hero y las redes del menú; un clic normal en una red cierra el menú y un clic con la rueda, Ctrl, Cmd, Mayús o Alt, o el menú contextual, no.

## Preguntas abiertas

Ninguna.
