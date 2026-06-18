# Sprout Preschool — Design System

> A warm, play-based preschool brand. Bright crayon colors, rounded everything,
> chunky friendly type, and copy that talks to parents like a trusted neighbor.

**This is an original brand created from a brief** — *"a landing page for a preschool website using colorful colors."* No existing codebase, Figma, or brand assets were provided. Everything here (name, palette, voice, logo) was designed from scratch. If you have real brand materials, see **Caveats** at the bottom.

---

## What this system contains

- **Tokens** (`tokens/`) — color, typography, spacing, and effects as CSS custom properties, all `@import`ed from the root `styles.css`.
- **Components** (`components/`) — reusable React primitives: Button, IconButton, Badge, Card, Avatar (`core/`) and Input (`forms/`).
- **Website UI kit** (`ui_kits/website/`) — a full, interactive landing page composed from the primitives.
- **Foundation cards** (`guidelines/`) — specimen swatches for the Design System tab.
- **Assets** (`assets/`) — the Sprout logo mark.

---

## CONTENT FUNDAMENTALS — how Sprout writes

The voice is **warm, plainspoken, and a little playful** — a favorite teacher, not a corporation. We talk to parents as equals who are trusting us with the most precious thing they have.

- **Person:** Mostly **"we"** (the school) talking to **"you / your child"** (the parent). Never institutional third-person ("the facility provides…").
- **Tone:** Reassuring + joyful. We acknowledge real parent feelings ("Leaving our 18-month-old was so hard") and answer them with warmth.
- **Casing:** Sentence case everywhere — headings, buttons, labels. Only eyebrow labels are UPPERCASE (with wide letter-spacing). Never Title Case Marketing Speak.
- **Sentence length:** Short and human. Fragments are welcome for rhythm ("Rain or shine, we bundle up and head out.").
- **Punctuation:** Friendly. Em-dashes and ampersands ("grow, play & wonder"). Occasional ellipses for warmth. Exclamation points are allowed but rationed — one big one, not five.
- **Numbers as proof, not slop:** Specific, meaningful stats only (6:1 child–teacher ratio, ages 18mo–5). No invented vanity metrics.
- **Emoji:** **None.** Personality comes from color, illustration, and the rounded logo — not emoji. (See Iconography.)
- **Vocabulary:** Concrete, sensory, childhood words — "paint-stained hands," "mud kitchens," "block city," "snuggles." Avoid edu-jargon ("pedagogical framework," "learning outcomes").

**Specimen copy:**
- Hero: *"Where little ones grow, play & wonder."*
- Sub: *"A warm, play-based preschool in the heart of the neighborhood — where curiosity leads and every child is known by name."*
- Eyebrow: *"OUR ROOMS"* · *"WHY SPROUT"* · *"A DAY AT SPROUT"*
- Program names are nature metaphors by age: **Seedlings → Sproutlings → Saplings.**
- CTA: *"Enroll your child"*, *"Book a tour"*, *"Come see us in action."*

---

## VISUAL FOUNDATIONS

**Vibe:** Sunny, tactile, joyful — like a well-loved classroom. Bright but never garish; colors sit on warm cream, not stark white.

**Color** — a *rotating* eight-hue crayon palette (sun, tangerine, coral, bubblegum, grape, sky, mint, grass). Sky blue is the signature/primary; sunshine yellow + coral are the recurring accents. Each hue ships three values: **base** (bold fills), **soft** (pale tint for backgrounds/chips), **deep** (text/icons on a soft tint). Color is used liberally and playfully — program cards, schedule tiles, and avatars each cycle through the palette. Neutrals are **warm**: cream page (`#FFF7EC`), white cards, sand insets, and a warm plum-black ink (`#36303A`) — never pure `#000`/`#fff` greys.

**Type** — two rounded families:
- **Fredoka** (display) — chunky, rounded, friendly. Headings, buttons, badges, eyebrows, stats, logo wordmark.
- **Nunito** (body) — rounded humanist sans. Body copy and UI. Weights 400/600/700/800.
Headings are bold (700), tight line-height (~1.05), slightly negative tracking. Body is relaxed (1.6–1.7). *(Both substituted from Google Fonts — see Caveats.)*

**Spacing** — 4px base grid; generous and airy. Sections breathe with ~72px vertical padding; content maxes at 1180px.

**Corners** — everything is **round**. Cards `--r-lg` (26px), big panels `--r-xl`/`--r-2xl` (36–48px), all buttons/badges/avatars are full pills (`--r-pill`). Nothing sharp.

**Backgrounds** — warm cream base, alternating with **sand** (`--surface-inset`) bands to separate sections. Decorative soft-color **circle blobs** float behind the hero and CTA. No photographic full-bleeds in the current build (placeholders stand in — see Caveats). Brand color panels (e.g. the sky-blue CTA) carry translucent white circle accents.

**Imagery** — currently **colorful placeholder panels** (solid brand color or a 2-stop brand gradient) with a centered Lucide icon + caption, standing in for real photography. Intended final imagery: warm, candid, naturally-lit photos of children playing. The placeholder-as-illustration approach is itself on-brand and can stay where photos aren't available.

**Shadows** — soft and **warm** (low-alpha plum, never black): `--shadow-sm`→`--shadow-xl`. Plus **colored drop shadows** (`--shadow-brand`, `--shadow-sun`, `--shadow-coral`) glowing under primary buttons and feature panels. No hard or inset shadows.

**Borders** — hairline, warm sand (`--n-line`). Cards use a 1px sand border *with* a soft shadow. Inputs get a 2px border that turns sky-blue on focus.

**Cards** — white surface, big rounded corners, 1px warm border + soft shadow. Optional **thick color accent bar** across the top (used to color-code program rooms). Interactive cards **lift 4px** on hover with a bigger shadow.

**Motion** — quick and **bouncy** (kids!). Hover = lift up 2–4px; press = squish to 0.95. Easing `--ease-bounce` (overshoot cubic-bezier) for transforms, `--ease-soft` for color/shadow. Durations 140/240/420ms. Modals fade + pop-scale in. No infinite/looping decorative animation.

**Hover/press states** — buttons & icon buttons lift on hover, squish on press; nav links get a sand pill background on hover; cards lift. Color doesn't darken on hover — elevation does the work.

**Transparency & blur** — used sparingly: the sticky header gets a `blur(10px)` frosted cream once scrolled; the enroll modal overlay is a `blur(3px)` plum scrim. Brand panels use translucent-white circle accents.

---

## ICONOGRAPHY

- **Library:** **[Lucide](https://lucide.dev)** (rounded, even-stroke, friendly) loaded from CDN — `https://unpkg.com/lucide@latest/dist/umd/lucide.min.js`. Used via `<i data-lucide="name"></i>` then `lucide.createIcons()`.
  - *This is a substitution.* No icon set was provided with the brief; Lucide was chosen because its soft, rounded 2px stroke matches Sprout's friendly, rounded character. Swap freely if you adopt a house set.
- **Usage:** icons live inside soft-tinted rounded squares (feature/program tiles), inside pill icon-buttons, and as small inline accents (checks, stars, arrows). Stroke icons in `--c-*-deep` on `--c-*-soft` backgrounds, or white on solid color.
- **No emoji**, no unicode-glyph icons. Personality comes from color + the logo, not emoji.
- **Logo:** `assets/logo-mark.svg` — a two-leaf sprout with a yellow seed/sun dot. Pairs with the **Fredoka** wordmark "spr**o**ut" (the **o** is grass-green). Reverses to white (`filter: brightness(0) invert(1)`) on color/dark backgrounds. This is the one bespoke SVG in the system.

---

## Index / manifest

**Root**
- `styles.css` — global entry; `@import`s the four token files + the Google Fonts CSS. *Consumers link this one file.*
- `readme.md` — this guide.
- `SKILL.md` — Agent Skills wrapper.

**`tokens/`** — `colors.css` · `typography.css` · `spacing.css` · `effects.css`

**`components/`**
- `core/` — `Button`, `IconButton`, `Badge`, `Card`, `Avatar` (each `.jsx` + `.d.ts` + `.prompt.md`); `core.card.html` specimen.
- `forms/` — `Input` (+ `.d.ts`, `.prompt.md`); `forms.card.html` specimen.

**`ui_kits/website/`** — `index.html` (interactive landing page; also a Starting Point) + section components: `Header`, `Hero`, `Programs`, `Approach`, `Gallery`, `Testimonials`, `EnrollSection`, `Footer`, `EnrollModal`, `App`. See its own `README.md`.

**`guidelines/`** — foundation specimen cards: colors (brights / tints / neutrals), type (display / body / scale), spacing (scale / radii / shadows), brand (logo).

**`assets/`** — `logo-mark.svg`.

Mount components in card/kit HTML via `const { Button } = window.SproutPreschoolDesignSystem_805853` after loading `_ds_bundle.js` (auto-generated).

---

## CAVEATS — please help me make this perfect

1. **Brand invented from scratch.** Name ("Sprout"), palette, voice, and logo are all my proposals. **If you have a real preschool name, colors, or logo, send them and I'll rebrand the whole system.**
2. **Fonts are Google Fonts substitutions** — **Fredoka** (display) + **Nunito** (body), chosen for their rounded, friendly feel. If you own/license specific fonts, share the files and I'll swap them in + add `@font-face` rules.
3. **Icons are Lucide via CDN** (substitution — no set was provided). Easy to change.
4. **All imagery is placeholder panels.** Real photography of children playing would transform the feel — **send photos** (or approve the colorful-panel look as the intended style) and I'll wire them in.
5. Content (programs, stats, testimonials, address) is **illustrative sample copy** — replace with real details.
