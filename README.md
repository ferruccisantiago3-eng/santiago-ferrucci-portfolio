# Santiago Ferrucci — Creative Portfolio

Portfolio web interactivo de **Santiago Ferrucci** (Graphic Designer · Branding · Art Direction · Digital Design).

Incluye cinco capítulos cromáticos con dirección de arte independiente:
1. **REVO** — Identidad deportiva / Pádel
2. **ZORZAL** — Cafetería / Café de especialidad
3. **SUNDAE** — Agua de glaciar
4. **FORM** — Dirección visual y estética contemporánea
5. **ATLAS** — Arquitectura y diseño editorial

## Stack tecnológico

- **React 19** + **TypeScript 7**
- **Vite 8**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Three.js** (fondo WebGL con gradientes orgánicos reactivos al scroll y al cursor)
- **GSAP + ScrollTrigger** (animaciones vinculadas al scroll y revelado de firma)
- **Framer Motion** (microinteracciones, transiciones e inspector de piezas)
- **Lenis** (scroll suave)
- **Lucide React** (iconografía UI)

## Estructura principal

```text
public/assets/       # Imágenes optimizadas (WebP/PNG) y firma original
  ├── atlas/         # 7 archivos
  ├── form/          # 7 archivos
  ├── revo/          # 18 archivos
  ├── signature/     # 2 archivos (firma blanca y negra)
  ├── sundae/        # 10 archivos
  ├── zorzal/        # 9 archivos
  └── manifest.json  # Índice de dimensiones y rutas
src/
  ├── components/    # Secciones, shader, firma animada, navegación e inspector
  └── data/          # Datos editoriales, paletas oficiales y referencias a assets
```

## Scripts

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor de desarrollo local
npm run build    # Verificación TypeScript + build de producción en dist/
npm run preview  # Vista previa local de dist/
npm run lint     # Revisión estática con oxlint
```

## Despliegue recomendado (Vercel / Netlify)

- **Framework preset**: Vite
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Node version**: 20 o superior (desarrollado con Node 24)
