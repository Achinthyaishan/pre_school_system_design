import React from "react";

/**
 * Sprout primary action button. Rounded, chunky, bouncy.
 * Variants map to the brand palette; everything is pill-shaped.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  color = "brand",
  iconLeft = null,
  iconRight = null,
  full = false,
  disabled = false,
  type = "button",
  onClick,
  style = {},
  ...rest
}) {
  const palette = {
    brand: { solid: "var(--c-sky)", deep: "var(--c-sky-deep)", soft: "var(--c-sky-soft)", shadow: "var(--shadow-brand)" },
    sun: { solid: "var(--c-sun)", deep: "var(--c-sun-deep)", soft: "var(--c-sun-soft)", shadow: "var(--shadow-sun)" },
    coral: { solid: "var(--c-coral)", deep: "var(--c-coral-deep)", soft: "var(--c-coral-soft)", shadow: "var(--shadow-coral)" },
    grass: { solid: "var(--c-grass)", deep: "var(--c-grass-deep)", soft: "var(--c-grass-soft)", shadow: "var(--shadow-md)" },
    grape: { solid: "var(--c-grape)", deep: "var(--c-grape-deep)", soft: "var(--c-grape-soft)", shadow: "var(--shadow-md)" },
  }[color] || {};

  const sizes = {
    sm: { padding: "8px 16px", font: "var(--fs-sm)", gap: "6px" },
    md: { padding: "12px 24px", font: "var(--fs-body)", gap: "8px" },
    lg: { padding: "16px 32px", font: "var(--fs-lg)", gap: "10px" },
  }[size];

  // On the sunshine yellow, white text fails contrast — use deep ink instead.
  const solidText = color === "sun" ? "var(--n-ink)" : "var(--text-on-brand)";

  const base = {
    fontFamily: "var(--font-display)",
    fontWeight: "var(--fw-semibold)",
    fontSize: sizes.font,
    lineHeight: 1,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: sizes.gap,
    width: full ? "100%" : "auto",
    padding: sizes.padding,
    borderRadius: "var(--r-pill)",
    border: "2px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "transform var(--dur-fast) var(--ease-bounce), box-shadow var(--dur-med) var(--ease-soft), background var(--dur-fast) var(--ease-soft)",
    WebkitTapHighlightColor: "transparent",
    ...style,
  };

  const byVariant = {
    primary: { background: palette.solid, color: solidText, boxShadow: palette.shadow },
    soft: { background: palette.soft, color: palette.deep },
    outline: { background: "transparent", color: palette.deep, borderColor: "currentColor" },
    ghost: { background: "transparent", color: palette.deep },
  }[variant];

  const onDown = (e) => { if (!disabled) e.currentTarget.style.transform = "scale(0.95)"; };
  const onUp = (e) => { if (!disabled) e.currentTarget.style.transform = ""; };
  const onEnter = (e) => { if (!disabled) e.currentTarget.style.transform = "translateY(-2px)"; };
  const onLeave = (e) => { e.currentTarget.style.transform = ""; };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{ ...base, ...byVariant }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseDown={onDown}
      onMouseUp={onUp}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
