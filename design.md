# MHD SHM — Design Spec

Source of truth: [Framer `icjx0dbCtKSoX38iH76p`](https://framer.com/projects/MHD-SHM--icjx0dbCtKSoX38iH76p-hEB1n) → mirrored to Next.js App Router, TypeScript, Tailwind CSS v4, and `motion/react` ([framer-sync.json](./framer-sync.json)).

---

## 1. Current Live State

- **Page**: `/` (`augiA20Il`, `Home`) — blank canvas
- **Breakpoint**: `Desktop` (`WQLkyLRf1`, primary, `1200×1000`, `fill: white`, `layout: null`)
- **Fonts**: `Operetta 8`, `Helvetica Neue`
- **Systems**: `0` Layout Templates · `0` Components · `0` CMS Collections · `0` Color/Text Tokens

---

## 2. Typography

| Role | Font | Token | Usage | Line Height |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `Operetta 8` | `--font-display` | Hero, section headlines, statements | `1.0`–`1.1` |
| **Body / UI** | `Helvetica Neue` | `--font-sans` | Paragraphs, nav, buttons, metadata | `1.4`–`1.6` |

- **Framer Presets (`TextStylePresetNode`)**: `Display`, `H1`, `H2`, `Body`, `Caption`
- **Rules**: Smart quotes (`“ ”`, `’`); tabular figures (`tnum`) on dates/indices; align prose width to headline container edges; scale via `rootFontSize` per breakpoint.

---

## 3. Color Tokens

Define as Framer `ColorStyleTokenNode`s first, then mirror to `:root` / `@theme` in [globals.css](./src/app/globals.css):

| Token | Role | Status |
| :--- | :--- | :--- |
| `bg-primary` | Page canvas background | Pending (light or dark) |
| `bg-surface` | Cards / secondary containers | Pending |
| `border-hairline` | Dividers, grid lines, card strokes | Pending |
| `text-primary` | Headings & primary copy | Pending |
| `text-secondary` | Captions, metadata, muted labels | Pending |
| `accent` | Primary CTA & active indicator only | Pending |

---

## 4. Layout, Spacing & Motion

- **Breakpoints**: `Desktop` `1200px` (primary, `layout="stack"`, `stackDirection="vertical"`, `height="auto"`) → `Tablet` `810px` → `Phone` `390px`
- **Shared Chrome**: One `LayoutTemplateNode` (`Header` → `PlaceholderNode` → `Footer`); active nav via `link.current.*` or template/component controls.
- **Spacing Scale**: `4 / 8 / 16 / 24 / 48 / 96px` — fixed container max-width across all sections; consistent vertical section padding.
- **Radii**: Concentric scale (`0px` sharp editorial, or `8px` outer / `4px` inner).
- **Motion**: `spring-physics 500 60 1 0s` baseline; restrained entrance reveals and hover/pressed gesture variants mirrored with `motion/react`.

---

## 5. Framer → Code Sync Map

| Framer | Codebase |
| :--- | :--- |
| `WebPageNode` | `src/app/**/page.tsx` |
| `LayoutTemplateNode` | `src/app/layout.tsx` |
| `ComponentNode` | `src/components/*.tsx` |
| `CollectionNode` | `src/data/*.ts` |
| Tokens | `src/app/globals.css` |

---

## 6. Inputs Needed to Start Building

1. **Identity & Copy**: What is MHD SHM, and what is the hero headline / tagline?
2. **Theme**: Light or dark base, plus one accent color?
3. **Routes**: Single page (`/`) or additional pages (`/work`, `/about`, `/contact`)?
4. **Content / References**: Any CMS collections (projects, notes) or visual references to match?






https://samortega.framer.website/