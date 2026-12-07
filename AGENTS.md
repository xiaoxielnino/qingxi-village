<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Village Dashboard Clone

## What This Is
A pixel-faithful recreation of the VTJ.PRO 青溪村 Digital Village Governance Dashboard, built with Next.js 16 + React 19 + TypeScript + Tailwind CSS v4.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Base UI primitives, Tailwind CSS v4, `cn()` utility)
- **Charts:** Recharts (for bar charts)
- **Motion:** framer-motion (for animations)
- **Icons:** Material Symbols Rounded (via inline SVG or font)
- **Styling:** Tailwind CSS v4 with oklch design tokens

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utilities with scoped CSS; use CSS custom properties for theme values
- 2-space indentation
- Responsive: designed for 1920x1080 desktop, with mobile-first responsive layout

## Design Principles
- **Pixel-perfect emulation** — match the target's spacing, colors, typography exactly
- **Real content** — use actual text and data from the source (simulated data as of 2026-09-20)
- **Working interactions** — panel row selections, hover states, navigation

## Project Structure
```
src/
  app/              # Next.js routes
    page.tsx        # Main dashboard page
    layout.tsx      # Root layout
    globals.css     # Tailwind + theme variables
  components/       # React components
    ui/             # shadcn/ui primitives
    sites/village/  # Village-specific components
      Header.tsx
      TopMetrics.tsx
      PopulationPanel.tsx
      IndustryPanel.tsx
      ServicePanel.tsx
      EnvironmentPanel.tsx
      VillageScene.tsx
      SceneControls.tsx
      BottomNav.tsx
  lib/
    utils.ts        # cn() utility
  types/            # TypeScript interfaces
public/
  sites/village/    # Source-specific assets
docs/
  research/village/ # Page brief, source HTML, inspection data
  design-references/ # Screenshots
```

## Color Theme (CSS Variables)
```css
--surface: #f7fcfc
--text: #123c4a
--muted: #3b5359
--accent: #087d79
--chart-accent: #159f9b
--border: #c8dddd
--data-hover: #eef7f5
--data-selected: #e1f2ef
--data-active: #c8e5df
```

## Fonts
- Primary: "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif
- Icons: Material Symbols Rounded
