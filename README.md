# Guía de Bordado

Sitio de documentación en español sobre digitizado de bordado comercial con
Wilcom EmbroideryStudio, para producción en máquina de 4 cabezas / 15 agujas.

Construido con [Fumadocs](https://fumadocs.dev) + Next.js.

## Desarrollo

```bash
npm install
npm run dev
```

Abrir http://localhost:3000.

## Estructura

- `content/docs/*.mdx` — capítulos de la guía (orden en `content/docs/meta.json`)
- `components/figuras.tsx` — diagramas SVG como componentes React,
  registrados globalmente en `components/mdx.tsx`
- `lib/shared.ts` — nombre del sitio y configuración de GitHub

## Comandos

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción
- `npm run types:check` — verificación de tipos

## Deploy

Vercel conectado a la rama `main`. Dominio previsto: bordado.allient.xyz
