# Contexto del portafolio

## Rediseño del 1 de diciembre de 2026

El portafolio de Richard Morales utiliza React, TypeScript y Vite. El rediseño se trabajó en la rama local `v3-design`. Netlify usa `npm run build` y publica el directorio `dist`. La vista local de esta sesión se levantó en `http://127.0.0.1:5174/`.

La portada presenta la especialidad en Flutter y full stack, seguida de accesos a proyectos, CV y correo. La selección inicial muestra SGS AZA y el portal de clientes de Betterfly. Los filtros profesionales y personales consultan el catálogo existente de Firebase. Cada caso reúne la contribución, las tecnologías y los enlaces disponibles. Las secciones siguientes cubren el perfil, las herramientas y el contacto.

La interfaz usa Instrument Sans variable alojada en el repositorio. El tema claro combina gris hielo, azul pizarra y cian profundo. El oscuro combina azul noche y cian suave. El retrato conserva la fotografía del perfil y emplea un recorte SVG. En móvil empieza junto al nombre, se convierte en un círculo al bajar y permanece junto al logo hasta volver a la portada. Con movimiento reducido cambia directamente entre ambas formas. En escritorio conserva su composición amplia. El encabezado tiene controles translúcidos y se eliminó el indicador de progreso.

El brillo cian de los contornos avanza desde el borde del retrato hacia afuera en ciclos de ocho segundos. La onda se pausa fuera de la vista y respeta la preferencia de movimiento reducido.

El sitio conserva español e inglés. El botón de correo de la portada y el enlace de contacto usan `rlozano.developer@gmail.com`. Las descargas utilizan el CV publicado para cada idioma y disponen de una copia local de respaldo. Los dos casos de la selección tienen capturas optimizadas y contenido local para mostrarse mientras llega el catálogo.

Se verificaron la compilación de producción, la vista de escritorio, la navegación y el ancho en móvil, el cambio de tema e idioma, los filtros, el detalle de ambos casos y las descargas de los dos CV. En móvil se probó que el menú queda por encima del retrato en portada y durante el desplazamiento, y que el círculo se mantiene junto al logo al llegar a contacto. El alcance de esta entrega fue local.
