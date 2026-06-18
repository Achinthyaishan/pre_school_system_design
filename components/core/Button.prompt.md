Chunky pill-shaped button for primary and secondary actions — the workhorse CTA across Sprout.

```jsx
<Button color="coral" size="lg" onClick={enroll}>Enroll today</Button>
<Button variant="soft" color="grass">Book a tour</Button>
<Button variant="outline" iconLeft={<Icon name="play" />}>Watch video</Button>
```

- `variant`: `primary` (filled + colored drop-shadow), `soft` (tinted bg), `outline`, `ghost`.
- `color`: `brand` (sky), `sun`, `coral`, `grass`, `grape`. On `sun`, label text auto-switches to ink for contrast.
- `size`: `sm` / `md` / `lg`. Hover lifts 2px; press squishes to 0.95 (bouncy easing).
- Always pill-shaped (`--r-pill`). Use `full` for full-width mobile CTAs.
