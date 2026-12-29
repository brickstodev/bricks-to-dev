# Spec 008 — Contacto

Status: implemented

## Contexto y objetivo

Contacto es la última sección de la portada, justo debajo de Sobre mí, y es el destino del enlace «Hablemos» del encabezado (en escritorio y en el menú móvil), que apunta al ancla «#contacto». Invita a escribir al autor con un bloque oscuro que lleva un prompt, un titular, un texto breve y las acciones: el enlace «Escríbeme», con aspecto de botón, que abre el programa de correo, y el email visible. El único cambio fuera de la sección es que «Hablemos» lleve siempre a ella, también cuando la dirección ya es «/#contacto». La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio y móvil, solo en tema claro), sin la tarjeta de newsletter. Los textos iniciales son los de Figma tal cual, con su marcador «[24–48 h]», y el email inicial es el que ha confirmado el autor para publicarlo, así que la sección se publica con el botón y el email.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene los textos y su email de contacto.

## Historias de usuario

- Como posible cliente, quiero escribir al autor con un clic para contarle mi proyecto.
- Como visitante, quiero ver y copiar su email para escribirle desde otro programa o dispositivo.
- Como visitante que pulsa «Hablemos» en el encabezado, quiero llegar siempre a esta sección, aunque ya la haya visitado.
- Como usuario de lector de pantalla, quiero oír el titular como nombre de la sección y entender que «Escríbeme» es un enlace que abre el correo.
- Como autor, quiero poner o cambiar mi email y los textos editando solo los datos, sin que se muestre nada roto si el email falta o no es válido.

## Definiciones

- Email válido: tras recortarlo, tiene como máximo 254 caracteres, solo ASCII y exactamente una «@»; la parte local y el dominio no llevan espacios ni `? & # % ,`, ni puntos al principio, al final o seguidos, y el dominio tiene al menos un punto. Vacío o con solo espacios cuenta como ausente.
- Llevar la vista a la sección: la parte de arriba de la sección queda justo bajo el encabezado o, si la página no da para más, la sección se ve entera.

## Requisitos funcionales

- EL SISTEMA muestra la sección justo debajo de Sobre mí, con el ancla «#contacto», sin etiqueta numerada, sobre el fondo de la página, con el ancho y los márgenes laterales del Hero, sin relleno arriba y con relleno abajo.
- CUANDO el visitante activa «Hablemos» en el encabezado, en escritorio o desde el menú móvil, EL SISTEMA lleva la vista a esta sección, sin mover el foco.
- EL SISTEMA muestra el contenido dentro de un bloque oscuro con esquinas redondeadas, en este orden: el prompt monoespaciado «$ bricks build --idea tuya», que el lector de pantalla lee antes del titular, el titular «¿Tienes una idea? Pongamos la primera piedra.» como encabezado de nivel 2 que da nombre a la sección, el texto «Cuéntame qué quieres construir. Respondo en [24–48 h].» y las acciones.
- SI los datos traen un email válido, ENTONCES EL SISTEMA muestra «Escríbeme», un enlace con aspecto de botón que el lector de pantalla anuncia como enlace, que abre el programa de correo con ese email como destinatario, sin formulario ni envío desde el sitio, y cuyo nombre accesible es «Escríbeme por correo», que empieza por el texto visible.
- SI los datos traen un email válido, ENTONCES EL SISTEMA muestra junto al botón ese email en texto monoespaciado, seleccionable para copiarlo y sin enlace.
- SI los datos no traen un email válido, ENTONCES EL SISTEMA no muestra ni el botón ni el email, y el bloque termina en el texto sin dejar hueco.
- MIENTRAS el ancho es de 1024 px o más, EL SISTEMA muestra el bloque a todo el ancho del contenido y las acciones en una fila, alineadas a la izquierda y centradas en vertical, con el email a la derecha del botón; por debajo de 1024 px, el botón a todo el ancho del bloque y el email debajo.
- EL SISTEMA limita el párrafo a 70ch en todos los anchos; el titular y las acciones no tienen límite.
- EL SISTEMA usa en los dos temas `--color-bg-inverse` con borde `--color-border-inverse` para el bloque, `--color-code-prompt` para el prompt, `--color-text-on-inverse` para el titular y el email, `--color-text-on-inverse-muted` para el texto, y `--color-action-accent-bg` y `--color-action-accent-fg` para el botón, con `--color-action-accent-bg-hover` al pasar el puntero.
- EL SISTEMA exige en los datos un titular y un texto que no estén vacíos ni sean solo espacios, y que el email, si lo hay, sea válido.

## Requisitos no funcionales

- WCAG 2.2 AA en ambos temas: prompt, titular, texto, email y texto del botón con contraste de al menos 4,5:1 sobre su fondo; no se exige 3:1 entre el fondo del botón y el bloque ni entre el bloque y la página, que se distingue por su borde; foco visible, separado del botón por el fondo del bloque; área de pulsación del botón de al menos 24 × 24 px.
- Figma ±2 px solo en tema claro, a 390 y 1440 px, en estructura y medidas, no en textos ni en los altos que dependen de ellos: en escritorio, sección con relleno inferior 96, bloque con relleno 56 y radio 20, hueco 18 entre prompt, titular, texto y acciones, y 16 entre botón y email; en móvil, y también entre 640 y 1023 px, relleno inferior 56, bloque con relleno 28/22 y radio 18, y hueco 16 entre todos sus hijos; botón con relleno 16/24 y radio 10.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni la página se desplaza en horizontal.
- Todo se ve antes de que cargue el JavaScript y la sección no carga nada de terceros.

## Casos límite

- SI la dirección ya es «/#contacto», ENTONCES EL SISTEMA lleva igualmente la vista a la sección al pulsar «Hablemos», también por segunda vez.
- SI el email trae espacios alrededor, ENTONCES EL SISTEMA lo usa recortado en el botón y en el texto visible.
- SI el email no cabe junto al botón en escritorio, ENTONCES EL SISTEMA lo pasa debajo y, si tampoco cabe en una línea, lo parte sin guiones, de modo que lo copiado queda intacto; el titular pasa a la línea siguiente.
- SI el prompt no cabe en una línea, ENTONCES EL SISTEMA lo pasa a la siguiente sin partir «--idea».
- SI el visitante no tiene programa de correo configurado, ENTONCES EL SISTEMA no hace nada más: lo que pase lo decide el navegador y el email sigue visible para copiarlo.

## Fuera de alcance

- La newsletter «El parte de obra», su formulario y cualquier suscripción: no habrá newsletter.
- Un formulario de contacto, envío desde servidor, guardado de datos del visitante, asunto o cuerpo predefinidos en el correo y ofuscar el email frente a robots.
- Rellenar el marcador «[24–48 h]», que hace el autor en los datos, y que el correo llegue al buzón, que depende del dominio y no de esta web; las pruebas usan solo dominios reservados (example.com) y nunca fijan el email real ni el de Figma.
- Mover el foco a la sección al llegar: riesgo aceptado, como en el resto de anclas.
- El Footer, el resto de secciones de la portada y el resto del encabezado, que esta spec no cambia.

## Criterios de finalización

- La portada muestra, bajo Sobre mí y en «#contacto», el bloque oscuro con el prompt, el titular, el texto y las acciones del contenido inicial: el botón abre el correo hacia el email de los datos y ese email se ve y se puede copiar.
- Con un email vacío o inválido en los datos desaparecen el botón y el email sin dejar hueco, y un dato que no cumple la regla de datos hace fallar un test.
- «Hablemos» lleva a la sección desde el encabezado en escritorio y en el menú móvil, también al pulsarlo de nuevo con la dirección ya en «/#contacto».
- En tema claro, la estructura y las medidas coinciden con Figma ±2 px a 390 y 1440 px; en oscuro cumple el contraste AA y el bloque se distingue del fondo por su borde.
- En el árbol de accesibilidad hay una sección con el titular como nombre y un enlace «Escríbeme por correo»; AXE o Lighthouse no dan violaciones en ningún tema.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni hay desplazamiento horizontal; el contenido se ve sin JavaScript.

## Preguntas abiertas

Ninguna.
