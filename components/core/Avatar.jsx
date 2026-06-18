import React from "react";

/**
 * Round avatar. Falls back to initials on a rotating brand color
 * when no image is given. Optional colored ring.
 */
export function Avatar({ src = "", name = "", size = 48, ring = null, style = {}, ...rest }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // deterministic color from name
  const colors = ["--c-sun", "--c-coral", "--c-grape", "--c-sky", "--c-mint", "--c-grass", "--c-bubblegum", "--c-tangerine"];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h + name.charCodeAt(i)) % colors.length;
  const bg = `var(${colors[h]})`;

  const ringColor = ring
    ? ({ sun: "var(--c-sun)", coral: "var(--c-coral)", grape: "var(--c-grape)", sky: "var(--c-sky)", mint: "var(--c-mint)", grass: "var(--c-grass)" }[ring] || ring)
    : null;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "var(--r-pill)",
        background: src ? `center/cover no-repeat url(${src})` : bg,
        color: "#fff",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-display)",
        fontWeight: "var(--fw-semibold)",
        fontSize: size * 0.38,
        flex: "none",
        boxShadow: ringColor ? `0 0 0 3px var(--surface-card), 0 0 0 6px ${ringColor}` : "none",
        ...style,
      }}
      {...rest}
    >
      {!src && initials}
    </div>
  );
}
