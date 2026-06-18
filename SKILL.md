---
name: sprout-design
description: Use this skill to generate well-branded interfaces and assets for Sprout Preschool, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference
- **Brand:** Sprout — a warm, play-based preschool. Voice: warm, plainspoken, joyful; "we" to "you/your child"; sentence case; no emoji.
- **Tokens:** link `styles.css` (root). Eight crayon hues (sun, tangerine, coral, bubblegum, grape, sky, mint, grass), each with `-soft` and `-deep` variants, over warm cream/sand neutrals + plum-black ink (`--n-ink`). Sky is primary.
- **Type:** Fredoka (display) + Nunito (body) — Google Fonts substitutions.
- **Shape:** everything rounded; pills for buttons/badges/avatars; soft warm shadows + colored drop shadows; bouncy hover-lift / press-squish motion.
- **Icons:** Lucide via CDN (`<i data-lucide="name"></i>` + `lucide.createIcons()`).
- **Components:** `window.SproutPreschoolDesignSystem_805853` after loading `_ds_bundle.js` — Button, IconButton, Badge, Card, Avatar, Input.
- **Logo:** `assets/logo-mark.svg`.

See `readme.md` for full CONTENT FUNDAMENTALS, VISUAL FOUNDATIONS, and ICONOGRAPHY, and `ui_kits/website/` for a full landing-page recreation.
