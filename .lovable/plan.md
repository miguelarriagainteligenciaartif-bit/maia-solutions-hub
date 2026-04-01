

# Plan: Reposicionamiento B2B de MAIA

## Resumen
Transformar la landing page de "catálogo de bots" a "consultora estratégica B2B de IA". Solo cambios de contenido, estructura de secciones y SEO. Sin tocar diseño base, paleta, tipografía ni rutas.

## Archivos a modificar

### 1. `index.html` — SEO y Schema
- Cambiar `<title>` a "MAIA | Consultoría e Implementación de Agentes de IA para Empresas"
- Cambiar `<meta description>` al nuevo texto corporativo
- Inyectar bloque JSON-LD Schema Markup de Organization

### 2. `src/translations/es.ts` — Todos los textos en español
- **Hero**: nuevo H1, subtítulo, 4 bullets (en vez de 5), CTA "Audita tu operativa gratis"
- **Agents section** → renombrar a "Automatizamos los pilares clave de tu negocio" con nuevo subtítulo. Reemplazar Clara/Diego/Marta por 4 casos de uso B2B (Ventas, Atención, Soporte Interno, BI) con estructura Problema/Solución/KPIs
- **Integrations**: cambiar título a "Integración nativa con tu stack tecnológico actual"
- **Testimonials**: reescribir quotes con tono corporativo orientado a KPIs
- **FAQ**: reescribir respuestas reflejando consultora que audita procesos y asume KPIs
- **Header CTA**: cambiar a "Audita tu operativa gratis"

### 3. `src/translations/en.ts` — Equivalente en inglés
- Mismos cambios traducidos al inglés

### 4. `src/pages/Index.tsx` — Estructura de secciones
- **Agents section**: cambiar de 3 tarjetas (con imagen) a 4 tarjetas B2B sin imagen, con 3 bloques internos: "El Problema" (texto rojo), "La Solución" (texto gris), "KPIs que mejoramos" (badges/chips). Usar `grid md:grid-cols-2` en vez de `md:grid-cols-3`. Eliminar quiz embebido en tarjetas.
- **Nueva sección "Modelos IA"**: insertar entre Hero y Benefits. Franja gris claro (`bg-gray-50`) con título pequeño y logos en escala de grises (OpenAI, Anthropic, Meta AI, Google Gemini, xAI) usando texto/SVG placeholder ya que no tenemos los assets.
- **Nueva sección "Cómo Trabajamos"**: insertar antes de Integraciones. Timeline de 4 pasos con iconos numerados, estilo horizontal en desktop / vertical en móvil. Pasos: Diagnóstico, Diseño, Despliegue, Operación.
- **Hero CTA**: cambiar el botón para que haga scroll a la sección de contacto o navegue a `/contacto`, texto "Audita tu operativa gratis".
- **Eliminar quiz section** (ya no aplica al modelo B2B de 4 tarjetas de casos de uso).

### 5. Logos de modelos IA
- No tenemos assets de OpenAI, Anthropic, etc. Usaremos texto estilizado en escala de grises como placeholder (nombre de cada empresa en fuente bold, color gris, similar a secciones "trusted by" estándar). Esto evita problemas de copyright y se ve profesional.

## Lo que NO se toca
- Paleta de azules, tipografía, animaciones floating balls
- Secciones Blog, Footer, Privacy Policy
- Rutas existentes en App.tsx
- Diseño responsive base
- Componentes UI (Button, Card, Accordion, etc.)

## Orden de implementación
1. `index.html` (SEO)
2. `src/translations/es.ts` y `src/translations/en.ts` (contenido)
3. `src/pages/Index.tsx` (nueva sección modelos, tarjetas B2B, sección "Cómo Trabajamos", eliminar quiz)

