Round avatar for teachers and parent testimonials.

```jsx
<Avatar name="Ms. Tilly" ring="coral" size={56} />
<Avatar src="/assets/teacher.jpg" name="Ms. Tilly" />
```

- Without `src`, shows up to 2 initials on a brand color picked deterministically from `name`.
- `ring` adds a colored halo (white gap + colored ring). `size` is pixel diameter.
