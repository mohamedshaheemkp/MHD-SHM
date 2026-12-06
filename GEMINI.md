# MHD SHM — Framer-First & Code-Sync Workflow

This workspace mirrors the Framer project **MHD SHM** (`icjx0dbCtKSoX38iH76p`, https://framer.com/projects/MHD-SHM--icjx0dbCtKSoX38iH76p-hEB1n) in a **Next.js 15 (App Router, static export) + TypeScript + Tailwind CSS v4 + Motion (`motion/react`)** codebase.

## 1. Core Workflow (Always Follow)

1. **Inspect Live Framer State First**
   - The user also edits the project manually in the Framer UI between turns.
   - Before proposing or applying changes, always open/read the live Framer project via the **Framer MCP tools** (`open_project`, `read_docs`, `exec`) to inspect current pages, layout templates, components, styles/tokens, fonts, and CMS collections.
   - Never assume earlier conversation state or local code files match the latest Framer canvas.

2. **Build / Update in Framer First**
   - When the user shares inspirations, data, copy, or design/feature requests, implement and visually verify them in **Framer first** using the Framer MCP tools.
   - Follow the Framer MCP README, guides, and visual screenshot verification before moving to code.
   - Never run `@framer/agent` CLI or load local `framer` / `framer-code-components` skills when Framer MCP tools are available; when Framer MCP tools are unavailable in the session, use `npx.cmd -y @framer/agent@latest` without modifying Windows execution policy.

3. **Mirror Changes into Code Immediately**
   - Once the Framer update is complete (or whenever the user asks to sync manual Framer edits), recreate the changes in this Next.js codebase:
     - **Routes & Pages**: Mirror Framer `WebPageNode` routes under `src/app/` (and shared `LayoutTemplateNode` chrome as shared layouts/components).
     - **Components**: Mirror Framer `ComponentNode` definitions and variants as typed React components under `src/components/` using `motion/react` for Framer transitions/interactions.
     - **Design Tokens & Typography**: Mirror Framer colors, typography styles, spacing, radii, and shadows in `src/app/globals.css` (`@theme` / CSS variables) and `src/app/layout.tsx` using free fonts via `next/font/google` (do not use `Operetta 8` or `Helvetica Neue` in code).
     - **Content & Structured Data**: Keep all portfolio copy and links in `src/data/content.ts` generated strictly from `portfolio-content.md` (`null` for missing links; never invent content or use stock imagery).
   - Update `framer-sync.json` at the repo root to track the mapping between Framer node/page/component IDs and local code files.

4. **Handle Manual Framer Edits Cleanly**
   - When the user says they edited Framer manually (or asks to "sync"), diff the live Framer state against `framer-sync.json` and the current codebase, then update only the affected code files while preserving clean TypeScript types and existing project structure.

## 2. Codebase Conventions

- **Framework**: Next.js 15 (App Router, `output: "export"` static export), TypeScript (`strict: true`), Tailwind CSS v4 (`@tailwindcss/postcss`), `motion` (`motion/react`), `next/font/google`.
- **Structure**:
  - `src/app/` — App Router pages, `layout.tsx`, `globals.css`
  - `src/components/` — Reusable UI and Framer-mirrored components (inline one-off UI)
  - `src/data/content.ts` — Single source of truth generated from `portfolio-content.md`
  - `framer-sync.json` — Mapping manifest between Framer IDs and local files
- **Verification**: Run `npm.cmd run typecheck` and `npm.cmd run build` after code updates and report exact command results.
