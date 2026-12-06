# Design Decisions Log

## 2026-12-06 — Phase 1 Token Selection

### LOCKED: Token Set A — "Obsidian Editorial"
- **Status**: **LOCKED** (active in Framer styles `Set A/*` and `src/app/globals.css` `:root`)
- **Typography** (free fonts via `next/font/google` + Framer):
  - Display: `Instrument Serif` (400 normal / italic)
  - Body / UI: `Inter` (400 / 500 / 600)
  - Technical / Meta: `JetBrains Mono` (400 / 500)
- **Color Palette & Verified WCAG 2.1 Contrast Ratios**:
  - `bg-primary`: `#0B0B0C`
  - `bg-surface`: `#131316`
  - `bg-elevated`: `#1A1A1F`
  - `border-subtle`: `#26262C` *(decorative hairlines/dividers only — `1.31:1` / `1.23:1` / `1.15:1`)*
  - `border-control`: `#6C6A64` *(interactive borders: **`3.64:1`** on bg, **`3.43:1`** on surface, **`3.21:1`** on elevated — all `>= 3.0:1`)*
  - `text-primary`: `#F2EFE9` *(**`17.14:1`** on bg, **`16.16:1`** on surface, **`15.10:1`** on elevated)*
  - `text-secondary`: `#ABA69E` *(**`8.13:1`** on bg, **`7.66:1`** on surface, **`7.16:1`** on elevated)*
  - `text-muted`: `#8F8B82` *(**`5.79:1`** on bg, **`5.46:1`** on surface, **`5.10:1`** on elevated — all `>= 4.5:1`)*
  - `accent`: `#FF5226` *(**`6.08:1`** on bg, **`5.73:1`** on surface, **`5.35:1`** on elevated)*
  - `accent-ink`: `#0B0B0C` *(dark text on `#FF5226` fills: **`6.08:1`** — never white on accent)*
- **Spacing, Radii & Motion**:
  - Container max-width: `1120px`; scale `4 / 8 / 16 / 24 / 32 / 48 / 72 / 112px`
  - Radii: `4px` cards, `2px` controls, `9999px` status pills
  - Motion: `550ms` enter / `220ms` hover / `140ms` press, `cubic-bezier(0.22, 1, 0.36, 1)` (respects `prefers-reduced-motion`)

---

### REJECTED (2026-12-06): Token Set B — "Graphite Systems"
- **Status**: **REJECTED (2026-12-06)**
- **Summary**: `Space Grotesk` + `DM Sans` + `IBM Plex Mono`, `#09090B` / `#111114` / `#FAFAFA` / `#6E9EFF` cobalt accent, `8px / 6px` radii, `380ms` spring ease.
- **Action Taken**:
  - Removed completely from live code tokens ([src/app/globals.css](../src/app/globals.css) and [src/app/layout.tsx](../src/app/layout.tsx)).
  - Archived (not deleted) in Framer under `Archived (2026-12-06)/Set B/*`.
