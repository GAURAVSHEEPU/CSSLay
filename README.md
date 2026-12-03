# CSSlay — Interactive 3D Visual CSS Layout Studio

**Build layouts visually. Understand CSS practically. Generate clean code automatically.**

CSSlay is an interactive visual CSS playground built with Next.js, React, Three.js, Zustand, and Tailwind CSS. It combines a 3D-animated studio landing page with a live Flexbox, CSS Grid, and 3D CSS Transform visual editor that generates clean, responsive HTML and CSS in real time.

---

## Features

### 1. 3D Studio Landing Page (`/`)
- **Interactive WebGL 3D Scenes:** Powered by `@react-three/fiber` and `@react-three/drei`, featuring a mouse-reactive energy-ribbon core, floating distorted glass/obsidian orbs, and a sculpted 3D torus.
- **3D Tilt & Specular Glare Cards:** Perspective-preserving feature and preset cards driven by `framer-motion`.
- **Direct Preset Links:** Jump straight from showcase cards into the editor with preloaded layouts (`/editor?preset=...`).

### 2. Visual CSS Layout Editor (`/editor`)
- **Element Tree & Layers:** Add, rename, duplicate, delete, and reorder elements using `@dnd-kit` drag-and-drop.
- **Flexbox Playground:** Controls for `display`, `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `flex-grow`, `flex-shrink`, and `order` with inline property guides.
- **CSS Grid Playground:** Controls for `grid-template-columns`, `grid-template-rows`, `grid-column`, `grid-row`, and `gap`.
- **3D Perspective & Transform Controls:** Adjust `perspective`, `rotateX`, `rotateY`, and `translateZ` directly on canvas elements.
- **Responsive Viewport & Sandboxed Preview:** Switch between Desktop (`1200px`), Tablet (`768px`), Mobile (`375px`), or custom widths, and toggle between the interactive canvas and an isolated sandboxed `<iframe>` preview.
- **Live Code Generation & Export:** Real-time `styles.css` (including `@media` rules) and `index.html` output via CodeMirror 6 with one-click copy and full HTML+CSS file export.
- **Undo / Redo & Autosave:** History stack and automatic `localStorage` persistence (`csslay-project-v1`).

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS, Lucide React
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion
- **State & Drag-and-Drop:** Zustand, `@dnd-kit/core`, `@dnd-kit/sortable`
- **Code Editor:** CodeMirror 6 (`@uiw/react-codemirror`, `@codemirror/lang-css`, `@codemirror/lang-html`)

---

## Project Structure

```text
csslay/
├── app/
│   ├── page.tsx                  # Phase 1: 3D Landing Page
│   ├── editor/page.tsx           # Phase 2: Visual CSS Editor
│   ├── layout.tsx                # Root layout & Google Fonts
│   └── globals.css               # Global theme & utility styles
├── components/
│   ├── landing/                  # Landing page client UI
│   ├── three/                    # WebGL 3D scenes & 3D tilt cards
│   ├── canvas/                   # Interactive dnd-kit layout canvas
│   ├── sidebar/                  # Layers tree & layout presets
│   ├── properties/               # Flexbox, Grid, 3D & Box controls
│   ├── code-editor/              # Live CodeMirror 6 HTML/CSS panel
│   ├── preview/                  # Sandboxed iframe responsive preview
│   └── toolbar/                  # Breakpoints, undo/redo, export
├── generators/
│   ├── css-generator.ts          # State-to-CSS & @media generator
│   └── html-generator.ts         # State-to-HTML generator
├── store/
│   ├── editor-store.ts           # Zustand store & history/storage
│   └── presets.ts                # Built-in Flexbox, Grid & 3D presets
└── types/
    ├── layout.ts                 # Element tree, styles & project types
    ├── theme.ts                  # Design tokens
    ├── animation3d.ts            # 3D scene & tilt config types
    └── index.ts                  # Barrel exports
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open in your browser:**
   - Landing Page: `http://localhost:3000`
   - Visual Editor: `http://localhost:3000/editor`

---

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build
- `npm run start` — Serve the production build
- `npm run lint` — Run Next.js ESLint checks
- `npm run typecheck` — Run TypeScript typechecking (`tsc --noEmit`)
