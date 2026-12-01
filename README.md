# Semillero · Jardín infantil (demo DILNIC Studio)

Landing conceptual de un jardín infantil en Bogotá, hecha para el portafolio de DILNIC y para contenido de TikTok. Referencia visual: Tinyloom (Webflow).

## Ejecutar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Dónde se cambia cada cosa

- **Imágenes:** `public/imagenes/`. Sobrescribe cada placeholder con el mismo nombre. Los prompts para generarlas están en `IMAGENES.md` y las rutas y los textos `alt`, en `src/datos/imagenes.ts`.
- **Textos y datos:** `src/datos/negocio.ts`. Dirección, teléfono, WhatsApp, horario y pensiones son **de ejemplo**.
- **Colores y fuentes:** `src/app/globals.css` (tokens) y `src/app/layout.tsx`. Las fuentes son Bricolage Grotesque y Figtree, locales en `src/fuentes/`.
- **Secciones:** `src/components/secciones/`.
- **Piezas base:** `src/components/base/` (Movimiento, Doodles y Piezas).

## Stack

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger + SplitText) y lucide-react.
