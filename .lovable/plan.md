

# Plan: Blog con artículos actualizados y imagenes impactantes

## Contexto

Los 6 artículos actuales tienen titulos genericos y fechados ("ventas en 2025", "Del Excel al Agente MAIA"). El usuario quiere contenido alineado con noticias reales de IA en 2026 y que refuerce lo que MAIA ofrece como consultora.

## Nuevos 6 articulos propuestos

Basados en tendencias reales de abril 2026:

| # | Titulo (ES) | Angulo MAIA |
|---|---|---|
| 1 | **Gartner lo confirma: las empresas abandonaran la IA asistencial antes de 2028** | Referencia al informe Gartner del 2 abril 2026. Posiciona a MAIA como quien ya implementa agentes autonomos orientados a resultados. |
| 2 | **El 72% de las grandes empresas ya opera con agentes de IA en produccion** | Dato real de marzo 2026. Genera urgencia: si las grandes ya lo hacen, las medianas no pueden esperar. |
| 3 | **monday.com, Alibaba y el nuevo paradigma: agentes de IA como empleados digitales** | Noticias reales de marzo 2026. Muestra que la infraestructura ya existe y MAIA la implementa. |
| 4 | **ROI de la IA empresarial: lo que dicen los 7 informes clave de 2025-2026** | Sintesis de McKinsey, Deloitte, BCG, Google Cloud. Demuestra que la IA ya tiene retorno medible. |
| 5 | **De piloto a produccion: como escalar agentes de IA sin perder el control** | Tema operativo central de MAIA. Aborda la barrera principal de las empresas. |
| 6 | **El 82% de los CEOs son mas optimistas con la IA que hace un ano. Esto es lo que saben.** | Dato BCG abril 2026. Articulo dirigido a decision-makers. |

## Imagenes impactantes

Se generaran 6 imagenes con AI (modelo `google/gemini-3-pro-image-preview`) con estetica futurista, profesional y provocadora. Ejemplos de prompts:

- Sala de reuniones con hologramas de agentes IA trabajando junto a ejecutivos
- Dashboard futurista con metricas de ROI brillando en azul neon
- CEO mirando una ciudad digital desde un rascacielos con datos flotando

Las imagenes se guardaran como assets en `src/assets/` y reemplazaran las 6 imagenes de blog actuales.

## Archivos a crear/modificar

| Archivo | Accion |
|---|---|
| `src/assets/blog-*.jpg` (6 archivos) | Generar con IA y guardar |
| `src/data/blogData.ts` | Crear con los 6 articulos completos (3-4 parrafos cada uno, ES/EN), slugs, fechas de abril 2026 |
| `src/pages/Blog.tsx` | Crear pagina de listado |
| `src/pages/BlogPost.tsx` | Crear vista individual |
| `src/pages/Index.tsx` | Conectar links, mostrar 3 articulos en home |
| `src/App.tsx` | Añadir rutas `/blog` y `/blog/:slug` |
| `src/translations/es.ts` | Actualizar titulos y descripciones del blog |
| `src/translations/en.ts` | Actualizar titulos y descripciones del blog |

## Flujo de implementacion

1. Generar las 6 imagenes con IA y guardarlas como assets
2. Crear `blogData.ts` con contenido completo bilingue basado en datos reales de 2026
3. Actualizar traducciones con los nuevos titulos/descripciones
4. Crear `Blog.tsx` (listado grid) y `BlogPost.tsx` (vista lectura)
5. Conectar la home (3 articulos, links funcionales) y añadir rutas

