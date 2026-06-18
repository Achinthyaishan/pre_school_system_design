Labeled text field used in enrollment and tour-booking forms.

```jsx
<Input label="Parent name" placeholder="Jamie Rivera" required />
<Input label="Email" type="email" error="Please enter a valid email" />
```

- Rounded (`--r-md`), 2px border that turns sky on focus with a soft ring; coral on `error`.
- `helper` shows muted hint text; `error` overrides it in coral. Pass `label` + `required` for the asterisk.
