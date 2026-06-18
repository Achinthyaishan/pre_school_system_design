import React from "react";

/**
 * Rounded text input with label + optional helper/error text.
 * Generous padding, pill-ish corners, sky focus ring.
 */
export function Input({
  label,
  id,
  type = "text",
  placeholder = "",
  value,
  defaultValue,
  onChange,
  helper = "",
  error = "",
  required = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`;
  const showError = !!error;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontFamily: "var(--font-body)", ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontWeight: "var(--fw-bold)", fontSize: "var(--fs-sm)", color: "var(--text-body)" }}>
          {label}{required && <span style={{ color: "var(--c-coral)" }}> *</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        disabled={disabled}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "var(--fs-body)",
          color: "var(--text-body)",
          background: disabled ? "var(--surface-inset)" : "var(--surface-card)",
          padding: "12px 18px",
          borderRadius: "var(--r-md)",
          border: `2px solid ${showError ? "var(--c-coral)" : focused ? "var(--c-sky)" : "var(--border-strong)"}`,
          boxShadow: focused ? "var(--ring)" : "none",
          outline: "none",
          transition: "border-color var(--dur-fast) var(--ease-soft), box-shadow var(--dur-fast) var(--ease-soft)",
        }}
        {...rest}
      />
      {(helper || showError) && (
        <span style={{ fontSize: "var(--fs-xs)", color: showError ? "var(--c-coral-deep)" : "var(--text-muted)" }}>
          {showError ? error : helper}
        </span>
      )}
    </div>
  );
}
