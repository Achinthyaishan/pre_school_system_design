import React from "react";

/**
 * Soft white card with big rounded corners and a puffy warm shadow.
 * Optional colored top accent bar. Lifts on hover when `interactive`.
 */
export function Card({
  children,
  accent = null,      // a brand color name -> draws a thick top bar
  pad = "lg",
  interactive = false,
  style = {},
  ...rest
}) {
  const accentColor = accent
    ? ({
        sun: "var(--c-sun)", tangerine: "var(--c-tangerine)", coral: "var(--c-coral)",
        bubblegum: "var(--c-bubblegum)", grape: "var(--c-grape)", sky: "var(--c-sky)",
        mint: "var(--c-mint)", grass: "var(--c-grass)",
      }[accent] || accent)
    : null;

  const padding = { none: 0, sm: "var(--sp-4)", md: "var(--sp-6)", lg: "var(--sp-8)" }[pad];

  const [hov, setHov] = React.useState(false);

  return (
    <div
      onMouseEnter={interactive ? () => setHov(true) : undefined}
      onMouseLeave={interactive ? () => setHov(false) : undefined}
      style={{
        position: "relative",
        background: "var(--surface-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-lg)",
        boxShadow: hov ? "var(--shadow-lg)" : "var(--shadow-sm)",
        padding,
        overflow: "hidden",
        transform: hov ? "translateY(-4px)" : "none",
        transition: "transform var(--dur-med) var(--ease-bounce), box-shadow var(--dur-med) var(--ease-soft)",
        ...style,
      }}
      {...rest}
    >
      {accentColor && (
        <span style={{ position: "absolute", top: 0, left: 0, right: 0, height: "8px", background: accentColor }} />
      )}
      {children}
    </div>
  );
}
