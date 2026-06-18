import React from "react";

/**
 * Small rounded label — category chips, "ages 3–4", "now enrolling".
 */
export function Badge({ children, color = "sky", solid = false, iconLeft = null, style = {}, ...rest }) {
  const c = {
    sun: { soft: "var(--c-sun-soft)", deep: "var(--c-sun-deep)", solid: "var(--c-sun)", on: "var(--n-ink)" },
    tangerine: { soft: "var(--c-tangerine-soft)", deep: "var(--c-tangerine-deep)", solid: "var(--c-tangerine)", on: "#fff" },
    coral: { soft: "var(--c-coral-soft)", deep: "var(--c-coral-deep)", solid: "var(--c-coral)", on: "#fff" },
    bubblegum: { soft: "var(--c-bubblegum-soft)", deep: "var(--c-bubblegum-deep)", solid: "var(--c-bubblegum)", on: "#fff" },
    grape: { soft: "var(--c-grape-soft)", deep: "var(--c-grape-deep)", solid: "var(--c-grape)", on: "#fff" },
    sky: { soft: "var(--c-sky-soft)", deep: "var(--c-sky-deep)", solid: "var(--c-sky)", on: "#fff" },
    mint: { soft: "var(--c-mint-soft)", deep: "var(--c-mint-deep)", solid: "var(--c-mint)", on: "#fff" },
    grass: { soft: "var(--c-grass-soft)", deep: "var(--c-grass-deep)", solid: "var(--c-grass)", on: "#fff" },
  }[color] || {};

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        fontFamily: "var(--font-body)",
        fontWeight: "var(--fw-bold)",
        fontSize: "var(--fs-xs)",
        lineHeight: 1,
        letterSpacing: "0.01em",
        padding: "6px 12px",
        borderRadius: "var(--r-pill)",
        background: solid ? c.solid : c.soft,
        color: solid ? c.on : c.deep,
        ...style,
      }}
      {...rest}
    >
      {iconLeft}
      {children}
    </span>
  );
}
