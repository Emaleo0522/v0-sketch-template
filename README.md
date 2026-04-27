# Sketch Template — v0 Starter

Hand-drawn / pencil-on-paper aesthetic starter para v0 de Vercel. Pensado como template base para landing pages con look "cuaderno de bocetos".

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript
- shadcn/ui conventions (CSS variables, OKLCH theme tokens)
- Fuentes: **Caveat** (handwritten) + **Inter** (body) via `next/font/google`
- `lucide-react` para iconos (con `strokeWidth={1.5}` para look más sketch)

## Estética

- Paleta sketchpad: papel crema + grafito 2B + marcador amarillo + tinta roja boli
- Bordes punteados (`border-2 border-dashed`)
- Sombras desplazadas tipo post-it (`shadow-sketch`, `shadow-sketch-sm`, `shadow-sketch-lg`)
- Rotaciones sutiles (`-rotate-1`, `rotate-1`)
- Subrayado tipo marcador (`.marker-underline`)
- Headings con `font-handwritten` (Caveat)
- Dark mode incluido (cuaderno nocturno charcoal)

## Componentes incluidos

- `<SketchCard>` con `SketchCardHeader`, `SketchCardTitle`, `SketchCardContent` — soporta `rotate="left" | "right" | "none"`
- `<SketchInput>` con borde punteado y sombra ligera
- `<SketchButton>` con variantes `default | accent | outline | ghost` y tamaños `sm | default | lg`

## Cómo usar en v0

1. Subí este repo a tu cuenta de GitHub (ya hecho si lo clonaste de aquí)
2. En v0, **Templates → Mine → Import from Git** y pegá la URL del repo
3. Pedile a v0 que itere sobre la landing: agregar secciones, cambiar copy, sumar features
4. v0 va a respetar el theme y los componentes ya definidos como "vocabulario visual"

## Prompt sugerido para v0

> Iterá sobre esta landing manteniendo la estética sketch (border-dashed, shadow desplazado, font-handwritten en headings, rotaciones sutiles). Usá `<SketchCard>`, `<SketchInput>` y `<SketchButton>` cuando puedas en lugar de los componentes shadcn estándar. Headings importantes con `marker-underline` en palabras clave. Iconos con `strokeWidth={1.5}`.

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # smoke test de producción
```

## Estructura

```
app/
  layout.tsx       # fonts (Caveat + Inter) + metadata
  page.tsx         # hero + 3 cards + footer (esqueleto)
  globals.css      # theme sketch + utilities (shadow-sketch, marker-underline)
components/
  ui/
    sketch-button.tsx
    sketch-card.tsx
    sketch-input.tsx
lib/
  utils.ts         # cn() helper
```

## Sweet spot

Este template es deliberadamente **mínimo** — solo theme + fuentes + 3 componentes base + un hero esqueleto. Suficiente para que v0 tenga "vocabulario visual" cargado pero con espacio para iterar sin pelearse con código preexistente.

---

Hecho con lápiz 2B + papel crema 🎨
