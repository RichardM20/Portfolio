# Contexto del portafolio

## Rediseño del 1 de diciembre de 2026

El portafolio de Richard Morales utiliza React, TypeScript y Vite. El rediseño se trabajó en la rama local `v3-design`. Netlify usa `npm run build` y publica el directorio `dist`. La vista local de esta sesión se levantó en `http://127.0.0.1:5174/`.

La portada presenta la especialidad en Flutter y full stack, seguida de accesos a proyectos, CV y correo. La sección de proyectos abre en los profesionales y permite cambiar a los personales. Ambos filtros consultan el catálogo existente de Firebase. Cada caso reúne la contribución, las tecnologías y los enlaces disponibles. La sección siguiente cubre el perfil y las herramientas.

La interfaz usa Instrument Sans variable alojada en el repositorio. El tema claro combina gris hielo, azul pizarra y cian profundo. El oscuro combina azul noche y cian suave. El retrato conserva la fotografía del perfil y emplea un recorte SVG. En móvil empieza junto al nombre, se convierte en un círculo al bajar y permanece junto al logo hasta volver a la portada. Con movimiento reducido cambia directamente entre ambas formas. En escritorio conserva su composición amplia. El encabezado tiene controles translúcidos y se eliminó el indicador de progreso.

El brillo cian de los contornos avanza desde el borde del retrato hacia afuera en ciclos de ocho segundos. La onda se pausa fuera de la vista y respeta la preferencia de movimiento reducido.

En móvil, el nombre se alinea con el texto de la portada cuando la foto se recoge en el encabezado. Al volver arriba recupera el espacio lateral del retrato.

El sitio conserva español e inglés. El botón de correo de la portada y el enlace de contacto usan `rlozano.developer@gmail.com`. Las descargas utilizan el CV publicado para cada idioma y disponen de una copia local de respaldo. Los dos casos de la selección tienen capturas optimizadas y contenido local para mostrarse mientras llega el catálogo.

Se verificaron la compilación de producción, la vista de escritorio, la navegación y el ancho en móvil, el cambio de tema e idioma, los filtros, el detalle de ambos casos y las descargas de los dos CV. En móvil se probó que el menú queda por encima del retrato en portada y durante el desplazamiento, y que el círculo se mantiene junto al logo al llegar a contacto. El alcance de esta entrega fue local.

## Auditoría del rediseño

El commit local `32bab62` guarda el rediseño anterior al ajuste de alineación del nombre. El usuario confirmó que los CV publicados en Firebase pueden conservar el correo anterior.

El catálogo se sirve con una función de Netlify que consulta los proyectos de Firebase. Vite usa el mismo código en desarrollo y en la vista previa. En la medición con 16 proyectos, el JSON sin comprimir pasó de 5.546.947 a 17.320 bytes. Las capturas se cargan por separado. Los dos destacados usan las copias WebP locales mientras coincidan con la imagen de origen. La caché del navegador dura un minuto y la de Netlify, cinco.

Una colección vacía devuelve una lista vacía. Los registros nulos o sin título se omiten individualmente, conservando las claves de los demás proyectos. Un fallo al consultar Firebase activa el reintento del catálogo.

La configuración de ESLint usa el parser y los plugins declarados en el proyecto. Se verificaron `npm run lint`, `npm test`, la compilación de producción, las seis tarjetas profesionales, las nueve personales y las imágenes de los detalles.

## Mantenimiento de dependencias

Se quitaron los comentarios redundantes del código y la configuración. La instalación con Node 24 utiliza el archivo de bloqueo de npm. El perfil, los proyectos y los CV siguen leyéndose por HTTP desde Firebase, por lo que se retiró el SDK que se inicializaba sin usarse. Netlify tiene configurada la compilación con Node 24.

El 1 de diciembre de 2026, la auditoría de npm pasó de 26 vulnerabilidades conocidas, tres críticas, a cero para el árbol completo y para las dependencias de producción. Pasaron ESLint, las comprobaciones de TypeScript, las cinco pruebas y la compilación. En la vista local se verificaron las descargas de ambos CV y los seis proyectos del filtro profesional.

La rama de entrega y de producción es `main` en `RichardM20/Portfolio`. El directorio `dist/` lo genera Netlify durante la compilación y Git lo ignora.

## Verificación en producción

Netlify publicó el commit `0e5516d` de `v3-design` el 1 de diciembre de 2026 a la 1:52 a. m. de Bogotá. El despliegue `6b0e6e7a682fa576f2bcc5b4` figura como `ready` en producción. La portada de [rick-personal-portfolio.netlify.app](https://rick-personal-portfolio.netlify.app/) respondió con HTTP 200. El JavaScript y el CSS publicados coincidieron byte por byte con la compilación local. La función devolvió 16 proyectos y sirvió la imagen de uno de ellos en formato WebP.

## Reorganización y diseño de Stitch del 30 de diciembre de 2026

Este apartado sustituye la descripción visual anterior. El diseño parte de la pantalla «Portafolio Desarrollador Full Stack» de Stitch, con los textos y enlaces de la v3. Usa Sora en títulos, Instrument Sans en texto y Space Mono en etiquetas, alojadas en `public/fonts`. Los colores viven como variables en `src/styles/base.css` y las piezas compartidas con el panel privado, en `src/styles/components.css`. El sitio abre siempre en claro, como la pantalla de Stitch, y guarda el tema solo cuando la persona lo cambia. La paleta oscura usa los tonos índigo y pizarra de esa pantalla.

El retrato es un círculo con las redes debajo. Se retiraron la silueta animada, el acople del retrato al encabezado en móvil y `framer-motion`. Los proyectos forman un mazo de cartas que se separan al pasar el cursor o enfocarlas; al abrir una, se expande hasta el detalle con la API View Transitions. En pantallas táctiles las cartas se apilan al deslizar. El detalle permite pasar de un caso a otro. Las herramientas usan el patrón de pasos de Stitch.

La experiencia por pasos usa los textos del CV publicado en Firebase, copiados en `src/lib/config/experience.ts`; al cambiar el CV hay que actualizar ese archivo.

La sección de pub.dev y el bloque de contacto del pie se retiraron. Los paquetes siguen en los proyectos personales y el correo está en el encabezado, el menú móvil y la portada. El formulario de contacto de Stitch quedó fuera porque no enviaba nada.

El perfil se obtiene en una sola consulta y tolera campos ausentes.
