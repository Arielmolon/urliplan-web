# Reglas del proyecto
Estás creando la web corporativa de URLIPLAN, empresa de artes gráficas, señalética y gestión CAPEX para hoteles, residencias y edificios. Usa SIEMPRE el contenido de CONTENIDO.md; no inventes datos, cifras, clientes ni testimonios.

## Tecnología
HTML5 semántico, CSS puro (sin frameworks) en css/styles.css y JavaScript puro en js/main.js. Todo en español de España. Sin dependencias, solo fuentes de Google Fonts.

## Diseño (nivel agencia profesional)
- Paleta: azul marino #17222F, azul #2354A0, cian #63C8DB, dorado #BF9249 (solo acentos y botones principales), fondo claro #F4F6F8, texto #1D2733.
- Tipografías: Bricolage Grotesque (títulos) y Figtree (texto).
- Sistema de espaciado en múltiplos de 8px, rejilla de 12 columnas, ancho máximo 1200px, mucho espacio en blanco, secciones con padding vertical amplio.
- Escala tipográfica con clamp() para que se adapte a cualquier pantalla. Líneas de texto de máximo 70 caracteres.
- Variables CSS en :root para colores, espaciados, radios y sombras. Nada de colores o tamaños sueltos.
- Alterna secciones claras y oscuras para dar ritmo. No repitas el mismo bloque de tarjetas iguales en todas las secciones: varía los layouts (rejillas, listas, pestañas, líneas de tiempo).
- Sombras suaves, bordes redondeados coherentes, transiciones de 200-300ms. Animaciones sutiles solo al aparecer en pantalla y al pasar el ratón. Respeta prefers-reduced-motion.
- El motivo gráfico de la marca son dos cuadrados redondeados superpuestos (azul y cian) con una U blanca encima. Úsalo con criterio como elemento decorativo.

## Calidad
Mobile-first y responsive, accesible (contraste AA, foco visible, alt en imágenes, etiquetas en formularios, navegable con teclado), rendimiento alto (imágenes con loading="lazy" y width/height), SEO (title, meta description, Open Graph, datos estructurados LocalBusiness). Código limpio y comentado en español.