# Project memory

## Product intent & audience

- Personal portfolio for Ayaulym Oishy (Ойшы Аяулым), 3rd-year Information Systems student at KBTU, AI Engineer Intern (Home Credit Bank).
- Audience: recruiters, hiring managers, and tech community; goals are professional credibility and contact conversion.
- Site structure: hero, education & experience, projects, 5-year journey/goals, hobbies & languages, contact & privacy.
- Content is trilingual — Kazakh (KZ), Russian (RU), English (EN) via a header switcher; browser-language auto-detect plus persisted choice.

## Brand personality & voice

- Sleek, premium, minimalist developer-portfolio aesthetic (Karpathy / Mihail Eric inspired) with a creative, vibrant AI-engineer identity — now elevated with a "magical" animated background layer in both themes.
- Professional first-person tone; polished, modern, production-quality feel.

## Visual design & UX direction

- Accent palette: vibrant violet→pink/fuchsia gradient identity (#8B5CF6 → #EC4899). Gradient text on headings/stats, gradient icon-badge tints, gradient buttons with soft hover glow.
- Ambient glows: large soft violet glow plus subtle cyan glow behind the hero name; soft glow behind the projects grid.
- Animated background layer (fixed, pointer-events-none, behind all content):
  - Dark mode: lightweight canvas starfield (~220 twinkling/drifting stars, DPR-capped) + occasional shooting stars with soft violet glow trails over the obsidian/violet backdrop.
  - Light mode: soft white→lavender→sky gradient with three pastel orbs (pink, lavender, sky blue) floating/breathing on 22–30s CSS-only cycles.
  - Respects `prefers-reduced-motion` with static versions; capped star count and CSS-only orbs keep it smooth and readable.
- Project tech-stack badges: colorful pill rotation (violet, pink, sky, emerald) with neon glow on hover.
- 5-year timeline uses a violet-to-fuchsia fading line with gradient dots.
- Dark/light mode toggle with persisted preference, no flash on load; Lucide React icons throughout.
- Smooth scroll-in animations, active-section nav highlighting, mobile menu; fully responsive and accessible.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react only (per `.bolt/prompt`); `@/` path alias for imports.
- Animated background implemented as a dedicated fixed background component integrated into the app shell; canvas for stars (JS), pure CSS for light-mode orbs to avoid overhead.
- Translations in a dedicated translations module with a language context provider; theme handled via a context provider (background reacts to theme).
- Contact form persists messages to a database (Supabase-backed) with success/error feedback, not just mailto.
- Real links wired in: GitHub (OishyAyaulym), LinkedIn profile, email aaulymojsy@gmail.com.
- Shared CSS utilities (gradient text, ambient glows) keep sections consistent; recoloring done without touching functionality, translations, links, or layout.

## Open questions & assumptions

- Awaiting actual repository and live-demo URLs for the three projects (Outline Agent, Aiauly AI Mood Diary, NER App); currently placeholders to GitHub profile.
- Assumed visitor language auto-detection (KZ/RU) is desirable; confirm if Kazakh should be the default instead.
- Privacy statement content kept short/generic — may need user-approved legal wording.
- Background effect tuning (star density, shooting-star frequency, orb hues/speeds) not yet user-reviewed; may need adjustment after feedback.