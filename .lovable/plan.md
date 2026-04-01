

# Plan: 3 mejoras de diseño y conversión

## 1. Logos tecnológicos reales (AI Models Strip)

**Archivo:** `src/pages/Index.tsx` (líneas 127-141)

Reemplazar los textos planos ("OpenAI", "Anthropic", etc.) por SVGs inline de cada logo. Cada logo tendrá `grayscale` + `opacity-70` por defecto, y en hover recuperará color completo y opacidad 100%. Layout flex responsive que en móvil se distribuye en 2-3 columnas.

Los logos serán SVGs simplificados (wordmarks) directamente en el JSX, ya que no hay assets de estas marcas en el proyecto. Esto es limpio y no requiere archivos externos.

## 2. Verificar Hero 2 columnas (imagen a la derecha)

**Archivo:** `src/pages/Index.tsx` (líneas 81-125)

El layout actual YA tiene `grid lg:grid-cols-2` con texto a la izquierda e imagen (`aiAgentsImage`) a la derecha. Esto parece correcto en el código. Verificaré visualmente pero el código está bien estructurado. Solo me aseguraré de que la imagen no esté oculta por algún CSS y que el grid funcione correctamente en todas las resoluciones.

## 3. Nueva sección CTA FOMO (antes del FAQ)

**Archivos:** `src/pages/Index.tsx`, `src/translations/es.ts`, `src/translations/en.ts`

Insertar entre Testimonials y FAQ (línea 391) un bloque de ancho completo con:
- Fondo `bg-blue-950` (azul oscuro corporativo)
- Texto blanco
- H2: "Tu competencia ya está implementando IA." / "Your competitors are already implementing AI."
- Subtítulo: "¿Cuánto tiempo puedes permitirte esperar?" / "How long can you afford to wait?"
- Botón blanco (`bg-white text-blue-950`) con texto "Solicita tu auditoría gratuita" → enlaza a `/contacto`
- Texto sutil debajo: "O llámanos directamente: +1 (XXX) XXX-XXXX | WhatsApp disponible"

Añadir las traducciones en ambos archivos (`es.ts` y `en.ts`) bajo una nueva key `ctaFomo`.

## Resumen de archivos

| Archivo | Cambio |
|---|---|
| `src/pages/Index.tsx` | Logos SVG en AI strip, nueva sección CTA FOMO antes de FAQ |
| `src/translations/es.ts` | Añadir key `ctaFomo` |
| `src/translations/en.ts` | Añadir key `ctaFomo` |

No se toca: paleta, tipografía, rutas, componentes UI, responsive base.

