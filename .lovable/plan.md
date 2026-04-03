
# Plan: Blog Auto-Generado con IA cada 15 días

## Objetivo
Automatizar la creación de artículos del blog cada 15 días, usando IA para generar contenido relevante sobre IA empresarial dirigido al público objetivo de MAIA (CEOs, directores de operaciones, empresas medianas que buscan automatizar procesos).

## Arquitectura

### 1. Base de datos — Tabla `blog_articles`
Mover los artículos del archivo estático a una tabla en la base de datos con campos:
- `slug`, `image_url`, `date`, `author`
- `title_es`, `title_en`, `excerpt_es`, `excerpt_en`
- `content_es` (array de párrafos), `content_en` (array de párrafos)
- `published` (boolean), `created_at`

Migrar los 6 artículos actuales como datos iniciales.

### 2. Frontend — Leer del backend
Modificar `Blog.tsx`, `BlogPost.tsx` e `Index.tsx` para leer artículos desde la base de datos en vez del archivo estático `blogData.ts`.

### 3. Edge Function — `generate-blog-articles`
Función backend que:
1. Usa Lovable AI (Gemini) para generar 2-3 artículos nuevos bilingües
2. El prompt está orientado al target de MAIA: decisores empresariales, ROI, agentes autónomos, automatización de procesos
3. Genera imágenes con IA para cada artículo
4. Los guarda en la base de datos como publicados

### 4. Cron Job — Ejecución cada 15 días
Programar con `pg_cron` para que la función se ejecute automáticamente cada 15 días.

### 5. Opción manual
También se podrá invocar la función manualmente (pidiéndomelo a mí o desde un botón admin futuro).

## Flujo de ejecución automática
```
Cada 15 días → pg_cron dispara → Edge Function →
  1. Genera 2 artículos con IA (ES + EN)
  2. Genera imagen para cada uno
  3. Sube imágenes a storage
  4. Inserta artículos en la tabla
  → Blog actualizado automáticamente
```

## Archivos a crear/modificar
| Archivo | Acción |
|---|---|
| Tabla `blog_articles` | Crear con migración + insertar 6 artículos iniciales |
| Bucket `blog-images` | Crear para almacenar imágenes |
| `supabase/functions/generate-blog-articles/index.ts` | Crear edge function |
| `src/pages/Blog.tsx` | Modificar para leer de BD |
| `src/pages/BlogPost.tsx` | Modificar para leer de BD |
| `src/pages/Index.tsx` | Modificar sección blog para leer de BD |
| `src/data/blogData.ts` | Eliminar (ya no necesario) |
| pg_cron job | Programar cada 15 días |
