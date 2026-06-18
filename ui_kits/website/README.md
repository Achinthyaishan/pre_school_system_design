# Sprout Preschool — Website UI kit

An interactive, high-fidelity recreation of the Sprout marketing site, built entirely
from the system's component primitives (`window.SproutPreschoolDesignSystem_805853`).

## Run
Open `index.html`. It loads React + Babel + Lucide + the compiled `_ds_bundle.js` (two
levels up), then mounts the section files in order.

## What's interactive
- **Sticky header** frosts (blur + cream) once you scroll; nav links smooth-scroll to sections.
- **Enroll** buttons (header, hero, CTA band) open the **enrollment modal** — fill it in and
  submit to see the success state.
- Program cards, schedule tiles, and testimonial cards **lift on hover**.

## Files
| File | Section |
|---|---|
| `Header.jsx` | Sticky nav + logo + Enroll CTA |
| `Hero.jsx` | Headline, stats, photo collage |
| `Programs.jsx` | Three age rooms as accent `Card`s |
| `Approach.jsx` | "Why Sprout" feature band (sand bg) |
| `Gallery.jsx` | "A day at Sprout" colorful schedule grid |
| `Testimonials.jsx` | Parent quotes with `Avatar`s |
| `EnrollSection.jsx` | Sky-blue closing CTA band |
| `Footer.jsx` | Dark footer with link columns |
| `EnrollModal.jsx` | Enrollment form dialog (uses `Input`) |
| `App.jsx` | Composes everything; owns modal state |

## Notes
- Imagery is colorful placeholder panels (brand color/gradient + Lucide icon). Swap for real photos.
- Each section file wraps an IIFE that reads DS components from the global namespace and assigns
  its component to `window` so sibling Babel scripts can compose it.
