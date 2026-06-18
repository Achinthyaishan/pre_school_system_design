Round icon-only button for nav arrows, social links, and toolbar actions.

```jsx
<IconButton color="coral" label="Next" variant="solid">
  <i data-lucide="arrow-right"></i>
</IconButton>
```

- Pass a Lucide icon (`<i data-lucide>`) or inline SVG as children. Always set `label` for a11y/tooltip.
- `variant`: `solid` / `soft` (default) / `ghost`. Same bouncy lift + squish as Button. Sizes 36/44/52px.
