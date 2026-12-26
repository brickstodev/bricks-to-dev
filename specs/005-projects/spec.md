# Spec 005 — Proyectos

Status: implemented

## Contexto y objetivo

Proyectos es la sección «02 · Proyectos» de la portada y va justo debajo del Stack. Enseña los trabajos terminados del autor: uno destacado a todo el ancho, con captura, etiquetas, descripción y puntos clave, y el resto como tarjetas más sencillas. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio a 1440 px y móvil a 390 px, solo en tema claro), del que se toman la estructura y las medidas. Los proyectos, su orden, cuál es el destacado y sus capturas los decide el autor solo en los datos. El contenido inicial son marcadores: el destacado «[Proyecto 1]», con la etiqueta «Stack tecnológico», el texto de captura «Capturas del proyecto 1», la descripción «[Una frase sobre el problema que resuelve y para quién.]» y tres puntos, y dos tarjetas normales, «[Proyecto 2]» y «[Proyecto 3]», con los textos de captura «Captura del proyecto 2» y «Captura del proyecto 3», la línea de datos «[STACK] · [AÑO]» y la misma descripción; el autor los rellenará después.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.
- El autor, que mantiene la lista de proyectos.

## Historias de usuario

- Como posible cliente, quiero ver el proyecto más representativo con su problema, su reto y su resultado para juzgar cómo trabaja el autor.
- Como usuario de lector de pantalla o de teclado, quiero recorrer los proyectos por sus encabezados y llegar al enlace de todos los proyectos para no perderme nada.
- Como autor, quiero añadir, quitar, reordenar o destacar proyectos, y ponerles captura, editando solo los datos.

## Definiciones

- Destacado: el primer proyecto que los datos marcan como tal; hay uno como máximo y se muestra en una tarjeta grande a todo el ancho.
- Captura: imagen del proyecto servida desde el propio dominio; si no la hay, en su lugar va un recuadro gris con el texto de captura (por ejemplo «Capturas del proyecto 1»).
- Marcador: texto entre corchetes, como «[QUÉ RESUELVE]», que el autor sustituirá; se ve como cualquier otro texto.
- Dirección: enlace a una página del propio sitio o a una externa http(s); si está vacía o tiene solo espacios, cuenta como si no existiera.

## Requisitos funcionales

- EL SISTEMA muestra la sección justo debajo del Stack, con el ancla «#proyectos», sobre el fondo de la página sin banda propia, con 96 px de relleno vertical desde 1024 px y 56 px por debajo, y el ancho y los márgenes laterales del Hero.
- EL SISTEMA muestra la etiqueta monoespaciada «02 · Proyectos», en mayúsculas solo visualmente, y el titular «Obras terminadas» como encabezado de nivel 2 que da nombre a la sección, con el mismo estilo que en el Stack.
- SI los datos traen la dirección de «Ver todos los proyectos →», ENTONCES EL SISTEMA muestra ese enlace junto al titular, a la derecha y alineado abajo, desde 1024 px, y al final de la sección por debajo; si no la traen, no lo muestra. Con el contenido inicial no se muestra.
- EL SISTEMA muestra todos los proyectos de los datos, en su orden, sin límite: el destacado primero y a todo el ancho, y el resto en tarjetas normales en dos columnas iguales desde 1024 px y una por fila por debajo, con 24 px entre columnas y entre filas en todos los anchos.
- MIENTRAS la ventana mide 1024 px o más, EL SISTEMA muestra el destacado en fila, con la captura a la izquierda y el contenido a la derecha en la proporción de Figma (527 y 607 de 1136, unos 46/54); por debajo, en columna, con la captura arriba.
- EL SISTEMA muestra en el destacado, y solo en él, la etiqueta «Destacado» en estilo suave, siempre y la primera, seguida de sus etiquetas de datos con contorno (como «Stack tecnológico»), su nombre como encabezado de nivel 3, su descripción y su lista de puntos con el mismo texto en todos los anchos («• Problema: [QUÉ RESUELVE]», «• Reto técnico: [TECNOLOGÍAS, MODO DE IMPLEMENTACIÓN]» y «• Resultado: [MÉTRICA O ENLACE A LA TIENDA]»), sin botones ni enlaces propios.
- EL SISTEMA muestra en cada tarjeta normal su captura, una línea de datos monoespaciada (como «[STACK] · [AÑO]»), su título como encabezado de nivel 3 y una descripción de una frase, e ignora las etiquetas y los puntos que traiga.
- SI un proyecto trae captura, ENTONCES EL SISTEMA la muestra recortada para llenar su recuadro sin deformarse, con su texto de captura como texto alternativo o como imagen decorativa si no lo tiene; si no, muestra el recuadro gris con su texto centrado, que el lector de pantalla no anuncia, o vacío y con el mismo alto si tampoco hay texto.
- EL SISTEMA exige en los datos que cada proyecto tenga un nombre que no esté vacío ni sea solo espacios y que la dirección de todos los proyectos sea interna o externa http(s); si un dato no cumple, falla un test.

## Requisitos no funcionales

- WCAG 2.2 AA en ambos temas: contraste de textos, etiquetas y enlaces, con los tokens del tema en oscuro; foco visible en los enlaces y área de pulsación de al menos 24 × 24 px.
- Coincidencia con Figma ±2 px solo en tema claro, a 390 px y a 1440 px, en estructura y medidas, no en textos ni en los altos que dependen de ellos (desde 1024 px / por debajo): captura del destacado 436/220 px de alto y de la tarjeta 324/190; relleno del contenido del destacado 40/22 px y de la tarjeta 24 × 28 / 18 × 20 px; nombre del destacado 36/28 px.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni hay desplazamiento horizontal; todo se ve antes de que cargue el JavaScript y las capturas no provocan saltos de diseño.
- La sección no carga nada de terceros: las capturas se sirven desde el propio dominio.

## Casos límite

- SI los datos no traen ningún proyecto, ENTONCES EL SISTEMA no muestra la sección, tampoco su encabezado.
- SI ningún proyecto está marcado como destacado, ENTONCES EL SISTEMA muestra todos como tarjetas normales; SI hay varios marcados, ENTONCES EL SISTEMA destaca solo el primero y muestra los demás como tarjetas normales en su orden; y SI las tarjetas normales son una o un número impar, ENTONCES EL SISTEMA alinea la última a la izquierda desde 1024 px y deja vacía la otra columna.
- SI un texto no cabe en una línea, ENTONCES EL SISTEMA lo pasa a la siguiente entre palabras, hace crecer la tarjeta e iguala el alto de las tarjetas de una misma fila.
- SI al destacado le faltan etiquetas de datos, descripción o puntos, o no hay más proyectos tras él, ENTONCES EL SISTEMA omite esa parte sin dejar hueco y termina la sección tras el último bloque visible.
- SI la captura no se puede cargar, ENTONCES EL SISTEMA muestra en su lugar el recuadro gris con su texto y el mismo alto; antes de que cargue el JavaScript se acepta el icono de imagen rota del navegador.

## Fuera de alcance

- La página de todos los proyectos y las páginas de caso de estudio.
- Rellenar los marcadores con contenido real: lo hace el autor en los datos.
- Filtros, paginación, carruseles o animaciones.
- Enlaces por proyecto (caso de estudio, demo) y tarjetas enteras que se puedan pulsar: los únicos enlaces de la sección son los de todos los proyectos.
- Cambios en el resto de secciones de la portada, incluido el enlace «Ver proyectos →» del Hero.

## Criterios de finalización

- La portada muestra, bajo el Stack y en «#proyectos», la etiqueta, el titular, el destacado y las tarjetas de los datos en su orden, sin botones y sin «Ver todos los proyectos» mientras los datos no traigan su dirección.
- En tema claro, la estructura y las medidas de la sección coinciden con Figma ±2 px a 390 px y a 1440 px, sin comparar los textos ni los altos que dependen de ellos; en oscuro cumple el contraste AA con los tokens del tema.
- Añadir o quitar un proyecto, cambiar el destacado, poner una captura o la dirección de todos los proyectos cambia la sección sin tocar el diseño.
- Entre 320 y 1439 px, y con zoom al 200 % sobre 640 px, nada se corta ni hay desplazamiento horizontal.
- En el árbol de accesibilidad hay una sección con el titular como nombre y un encabezado de nivel 3 por proyecto; AXE o Lighthouse no dan violaciones en ningún tema.
- El contenido se ve sin JavaScript y la sección no carga nada de terceros.

## Preguntas abiertas

Ninguna.
