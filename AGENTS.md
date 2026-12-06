# AI Coding & Architecture Guidelines (AGENTS.md)

## Project Overview
This repository contains the source code for the trilingual personal portfolio of Ayaulym Oishy (KBTU Information Systems student).

## Technical Architecture Rules
1. **Localization State:** All UI text must be driven by the central typed dictionary in `src/data/translations.ts` to support English, Russian, and Kazakh without page reloads.
2. **Styling & Theme:** Tailwind CSS classes combined with custom CSS variables. Dark Mode utilizes a performance-optimized HTML5 Canvas starfield (`StarfieldBackground.tsx`), capped at ~220 particles with `devicePixelRatio` clamping and `prefers-reduced-motion` fallbacks.
3. **Component Structure:** Single-page application (SPA) modularized into functional components under `src/components/`.
4. **Environment Variables:** Runtime configuration for Supabase client requires `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in deployment environments (Vercel).
