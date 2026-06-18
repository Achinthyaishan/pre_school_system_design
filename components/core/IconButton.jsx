import React from "react";

/**
 * Round icon-only button. Pass an icon (e.g. a Lucide <i data-lucide>
 * or SVG) as children. Bouncy hover lift, press squish.
 */
export function IconButton({
  children,
  color = "brand",
  variant = "soft",
  size = "md",
  label,
  disabled = false,
  onClick,
  style = {},
  ...rest
}) {
  const palette = {
    brand: { solid: "var(--c-sky)", deep: "var(--c-sky-deep)", soft: "var(--c-sky-soft)" },
    sun: { solid: "var(--c-sun)", deep: "var(--c-sun-deep)", soft: "var(--c-sun-soft)" },
    coral: { solid: "var(--c-coral)", deep: "var(--c-coral-deep)", soft: "var(--c-coral-soft)" },
    grass: { solid: "var(--c-grass)", deep: "var(--c-grass-deep)", soft: "var(--c-grass-soft)" },
    grape: { solid: "var(--c-grape)", deep: "var(--c-grape-deep)", soft: "var(--c-grape-soft)" },
    neutral: { solid: "var(--n-ink)", deep: "var(--n-ink)", soft: "var(--surface-inset)" },
  }[color] || {};

  const dim = { sm: 36, md: 44, lg: 52 }[size];

  const byVariant = {
    solid: { background: palette.solid, color: color === "sun" ? "var(--n-ink)" : "#fff" },
    soft: { background: palette.soft, color: palette.deep },
    ghost: { background: "transparent", color: palette.deep },
  }[variant];

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = "scale(0.92)"; }}
      onMouseUp={(e) => { if (!disabled) e.currentTarget.style.transform = "translateY(-2px)"; }}
      style={{
        width: dim,
        height: dim,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "var(--r-pill)",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "transform var(--dur-fast) var(--ease-bounce), background var(--dur-fast) var(--ease-soft)",
        ...byVariant,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
