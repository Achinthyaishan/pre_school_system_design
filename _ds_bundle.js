/* @ds-bundle: {"format":3,"namespace":"SproutPreschoolDesignSystem_805853","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"1f5b894cee8a","components/core/Badge.jsx":"8617b6eb9a43","components/core/Button.jsx":"e63fa71f848a","components/core/Card.jsx":"cff19ae48bac","components/core/IconButton.jsx":"7bb6a60372bc","components/forms/Input.jsx":"5b8f5617fe06","ui_kits/website/App.jsx":"f85f33de1958","ui_kits/website/Approach.jsx":"f0ca96e97d7c","ui_kits/website/EnrollModal.jsx":"c5dbed00b719","ui_kits/website/EnrollSection.jsx":"1cd0b7bf7047","ui_kits/website/Footer.jsx":"d31a7ea075bf","ui_kits/website/Gallery.jsx":"c67ba502f906","ui_kits/website/Header.jsx":"7c7c40c98545","ui_kits/website/Hero.jsx":"7ac6db09b8c2","ui_kits/website/Programs.jsx":"b761984121c6","ui_kits/website/Testimonials.jsx":"20c2c199a659"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SproutPreschoolDesignSystem_805853 = window.SproutPreschoolDesignSystem_805853 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Round avatar. Falls back to initials on a rotating brand color
 * when no image is given. Optional colored ring.
 */
function Avatar({
  src = "",
  name = "",
  size = 48,
  ring = null,
  style = {},
  ...rest
}) {
  const initials = name.split(" ").map(w => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();

  // deterministic color from name
  const colors = ["--c-sun", "--c-coral", "--c-grape", "--c-sky", "--c-mint", "--c-grass", "--c-bubblegum", "--c-tangerine"];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h + name.charCodeAt(i)) % colors.length;
  const bg = `var(${colors[h]})`;
  const ringColor = ring ? {
    sun: "var(--c-sun)",
    coral: "var(--c-coral)",
    grape: "var(--c-grape)",
    sky: "var(--c-sky)",
    mint: "var(--c-mint)",
    grass: "var(--c-grass)"
  }[ring] || ring : null;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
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
      ...style
    }
  }, rest), !src && initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small rounded label — category chips, "ages 3–4", "now enrolling".
 */
function Badge({
  children,
  color = "sky",
  solid = false,
  iconLeft = null,
  style = {},
  ...rest
}) {
  const c = {
    sun: {
      soft: "var(--c-sun-soft)",
      deep: "var(--c-sun-deep)",
      solid: "var(--c-sun)",
      on: "var(--n-ink)"
    },
    tangerine: {
      soft: "var(--c-tangerine-soft)",
      deep: "var(--c-tangerine-deep)",
      solid: "var(--c-tangerine)",
      on: "#fff"
    },
    coral: {
      soft: "var(--c-coral-soft)",
      deep: "var(--c-coral-deep)",
      solid: "var(--c-coral)",
      on: "#fff"
    },
    bubblegum: {
      soft: "var(--c-bubblegum-soft)",
      deep: "var(--c-bubblegum-deep)",
      solid: "var(--c-bubblegum)",
      on: "#fff"
    },
    grape: {
      soft: "var(--c-grape-soft)",
      deep: "var(--c-grape-deep)",
      solid: "var(--c-grape)",
      on: "#fff"
    },
    sky: {
      soft: "var(--c-sky-soft)",
      deep: "var(--c-sky-deep)",
      solid: "var(--c-sky)",
      on: "#fff"
    },
    mint: {
      soft: "var(--c-mint-soft)",
      deep: "var(--c-mint-deep)",
      solid: "var(--c-mint)",
      on: "#fff"
    },
    grass: {
      soft: "var(--c-grass-soft)",
      deep: "var(--c-grass-deep)",
      solid: "var(--c-grass)",
      on: "#fff"
    }
  }[color] || {};
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), iconLeft, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Sprout primary action button. Rounded, chunky, bouncy.
 * Variants map to the brand palette; everything is pill-shaped.
 */
function Button({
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
    brand: {
      solid: "var(--c-sky)",
      deep: "var(--c-sky-deep)",
      soft: "var(--c-sky-soft)",
      shadow: "var(--shadow-brand)"
    },
    sun: {
      solid: "var(--c-sun)",
      deep: "var(--c-sun-deep)",
      soft: "var(--c-sun-soft)",
      shadow: "var(--shadow-sun)"
    },
    coral: {
      solid: "var(--c-coral)",
      deep: "var(--c-coral-deep)",
      soft: "var(--c-coral-soft)",
      shadow: "var(--shadow-coral)"
    },
    grass: {
      solid: "var(--c-grass)",
      deep: "var(--c-grass-deep)",
      soft: "var(--c-grass-soft)",
      shadow: "var(--shadow-md)"
    },
    grape: {
      solid: "var(--c-grape)",
      deep: "var(--c-grape-deep)",
      soft: "var(--c-grape-soft)",
      shadow: "var(--shadow-md)"
    }
  }[color] || {};
  const sizes = {
    sm: {
      padding: "8px 16px",
      font: "var(--fs-sm)",
      gap: "6px"
    },
    md: {
      padding: "12px 24px",
      font: "var(--fs-body)",
      gap: "8px"
    },
    lg: {
      padding: "16px 32px",
      font: "var(--fs-lg)",
      gap: "10px"
    }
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
    ...style
  };
  const byVariant = {
    primary: {
      background: palette.solid,
      color: solidText,
      boxShadow: palette.shadow
    },
    soft: {
      background: palette.soft,
      color: palette.deep
    },
    outline: {
      background: "transparent",
      color: palette.deep,
      borderColor: "currentColor"
    },
    ghost: {
      background: "transparent",
      color: palette.deep
    }
  }[variant];
  const onDown = e => {
    if (!disabled) e.currentTarget.style.transform = "scale(0.95)";
  };
  const onUp = e => {
    if (!disabled) e.currentTarget.style.transform = "";
  };
  const onEnter = e => {
    if (!disabled) e.currentTarget.style.transform = "translateY(-2px)";
  };
  const onLeave = e => {
    e.currentTarget.style.transform = "";
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    style: {
      ...base,
      ...byVariant
    },
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    onMouseDown: onDown,
    onMouseUp: onUp
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Soft white card with big rounded corners and a puffy warm shadow.
 * Optional colored top accent bar. Lifts on hover when `interactive`.
 */
function Card({
  children,
  accent = null,
  // a brand color name -> draws a thick top bar
  pad = "lg",
  interactive = false,
  style = {},
  ...rest
}) {
  const accentColor = accent ? {
    sun: "var(--c-sun)",
    tangerine: "var(--c-tangerine)",
    coral: "var(--c-coral)",
    bubblegum: "var(--c-bubblegum)",
    grape: "var(--c-grape)",
    sky: "var(--c-sky)",
    mint: "var(--c-mint)",
    grass: "var(--c-grass)"
  }[accent] || accent : null;
  const padding = {
    none: 0,
    sm: "var(--sp-4)",
    md: "var(--sp-6)",
    lg: "var(--sp-8)"
  }[pad];
  const [hov, setHov] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: interactive ? () => setHov(true) : undefined,
    onMouseLeave: interactive ? () => setHov(false) : undefined,
    style: {
      position: "relative",
      background: "var(--surface-card)",
      border: "1px solid var(--border)",
      borderRadius: "var(--r-lg)",
      boxShadow: hov ? "var(--shadow-lg)" : "var(--shadow-sm)",
      padding,
      overflow: "hidden",
      transform: hov ? "translateY(-4px)" : "none",
      transition: "transform var(--dur-med) var(--ease-bounce), box-shadow var(--dur-med) var(--ease-soft)",
      ...style
    }
  }, rest), accentColor && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "8px",
      background: accentColor
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Round icon-only button. Pass an icon (e.g. a Lucide <i data-lucide>
 * or SVG) as children. Bouncy hover lift, press squish.
 */
function IconButton({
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
    brand: {
      solid: "var(--c-sky)",
      deep: "var(--c-sky-deep)",
      soft: "var(--c-sky-soft)"
    },
    sun: {
      solid: "var(--c-sun)",
      deep: "var(--c-sun-deep)",
      soft: "var(--c-sun-soft)"
    },
    coral: {
      solid: "var(--c-coral)",
      deep: "var(--c-coral-deep)",
      soft: "var(--c-coral-soft)"
    },
    grass: {
      solid: "var(--c-grass)",
      deep: "var(--c-grass-deep)",
      soft: "var(--c-grass-soft)"
    },
    grape: {
      solid: "var(--c-grape)",
      deep: "var(--c-grape-deep)",
      soft: "var(--c-grape-soft)"
    },
    neutral: {
      solid: "var(--n-ink)",
      deep: "var(--n-ink)",
      soft: "var(--surface-inset)"
    }
  }[color] || {};
  const dim = {
    sm: 36,
    md: 44,
    lg: 52
  }[size];
  const byVariant = {
    solid: {
      background: palette.solid,
      color: color === "sun" ? "var(--n-ink)" : "#fff"
    },
    soft: {
      background: palette.soft,
      color: palette.deep
    },
    ghost: {
      background: "transparent",
      color: palette.deep
    }
  }[variant];
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.transform = "translateY(-2px)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "";
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(0.92)";
    },
    onMouseUp: e => {
      if (!disabled) e.currentTarget.style.transform = "translateY(-2px)";
    },
    style: {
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
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Rounded text input with label + optional helper/error text.
 * Generous padding, pill-ish corners, sky focus ring.
 */
function Input({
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      fontFamily: "var(--font-body)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-sm)",
      color: "var(--text-body)"
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--c-coral)"
    }
  }, " *")), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    placeholder: placeholder,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    disabled: disabled,
    required: required,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-body)",
      color: "var(--text-body)",
      background: disabled ? "var(--surface-inset)" : "var(--surface-card)",
      padding: "12px 18px",
      borderRadius: "var(--r-md)",
      border: `2px solid ${showError ? "var(--c-coral)" : focused ? "var(--c-sky)" : "var(--border-strong)"}`,
      boxShadow: focused ? "var(--ring)" : "none",
      outline: "none",
      transition: "border-color var(--dur-fast) var(--ease-soft), box-shadow var(--dur-fast) var(--ease-soft)"
    }
  }, rest)), (helper || showError) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-xs)",
      color: showError ? "var(--c-coral-deep)" : "var(--text-muted)"
    }
  }, showError ? error : helper));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
// Sprout website — app shell
(function () {
  const {
    Header,
    Hero,
    Programs,
    Approach,
    Gallery,
    Testimonials,
    EnrollSection,
    Footer,
    EnrollModal
  } = window;
  function App() {
    const [enroll, setEnroll] = React.useState(false);
    const open = () => setEnroll(true);
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
      onEnroll: open
    }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
      onEnroll: open
    }), /*#__PURE__*/React.createElement(Programs, null), /*#__PURE__*/React.createElement(Approach, null), /*#__PURE__*/React.createElement(Gallery, null), /*#__PURE__*/React.createElement(Testimonials, null), /*#__PURE__*/React.createElement(EnrollSection, {
      onEnroll: open
    })), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(EnrollModal, {
      open: enroll,
      onClose: () => setEnroll(false)
    }));
  }
  window.App = App;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Approach.jsx
try { (() => {
// Sprout website — our approach (feature band)
(function () {
  const FEATURES = [{
    icon: "heart-handshake",
    color: "coral",
    title: "Known by name",
    body: "Low ratios mean teachers truly know your child — their quirks, their comfort objects, their proud moments."
  }, {
    icon: "leaf",
    color: "grass",
    title: "Learning through play",
    body: "We follow curiosity, not worksheets. Big questions, messy projects, and time to wonder out loud."
  }, {
    icon: "sun",
    color: "sun",
    title: "Outside every day",
    body: "Mud kitchens, garden beds, and a big bright yard. Rain or shine, we bundle up and head out."
  }, {
    icon: "messages-square",
    color: "sky",
    title: "Families in the loop",
    body: "Daily photos, notes, and an open-door policy. You'll never wonder how the day went."
  }];
  function Approach() {
    return /*#__PURE__*/React.createElement("section", {
      id: "approach",
      style: {
        background: "var(--surface-inset)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "72px var(--gutter)",
        display: "grid",
        gridTemplateColumns: "0.85fr 1.15fr",
        gap: 56,
        alignItems: "center"
      },
      className: "approach-grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 14,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        color: "var(--c-coral-deep)"
      }
    }, "Why Sprout"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-h1)",
        color: "var(--n-ink)",
        margin: "8px 0 16px"
      }
    }, "Big hearts, little humans"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-lg)",
        lineHeight: 1.6,
        color: "var(--text-muted)",
        margin: 0
      }
    }, "We believe childhood is not a race. Our job is to keep the wonder alive while gently building the skills your child carries for life."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 28,
        height: 200,
        borderRadius: "var(--r-xl)",
        background: "linear-gradient(135deg, var(--c-grape), var(--c-bubblegum))",
        boxShadow: "var(--shadow-lg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        color: "#fff"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "camera",
      style: {
        width: 36,
        height: 36
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-body)",
        fontWeight: 800,
        fontSize: 13,
        opacity: 0.92
      }
    }, "Classroom photo"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 20
      },
      className: "features-grid"
    }, FEATURES.map(f => /*#__PURE__*/React.createElement("div", {
      key: f.title,
      style: {
        background: "var(--surface-card)",
        borderRadius: "var(--r-lg)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-sm)",
        padding: "26px 24px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 52,
        height: 52,
        borderRadius: "var(--r-md)",
        background: `var(--c-${f.color}-soft)`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": f.icon,
      style: {
        width: 26,
        height: 26,
        color: `var(--c-${f.color}-deep)`
      }
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-h4)",
        color: "var(--n-ink)",
        margin: "16px 0 8px"
      }
    }, f.title), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-sm)",
        lineHeight: 1.6,
        color: "var(--text-muted)",
        margin: 0
      }
    }, f.body))))));
  }
  window.Approach = Approach;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Approach.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/EnrollModal.jsx
try { (() => {
// Sprout website — enrollment dialog
(function () {
  const {
    Input,
    Button,
    Badge
  } = window.SproutPreschoolDesignSystem_805853;
  function EnrollModal({
    open,
    onClose
  }) {
    const [done, setDone] = React.useState(false);
    React.useEffect(() => {
      if (open) setDone(false);
    }, [open]);
    if (!open) return null;
    return /*#__PURE__*/React.createElement("div", {
      onClick: onClose,
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(54,48,58,0.45)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        animation: "sproutFade 200ms ease"
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: e => e.stopPropagation(),
      style: {
        width: "100%",
        maxWidth: 480,
        background: "var(--surface-card)",
        borderRadius: "var(--r-xl)",
        boxShadow: "var(--shadow-xl)",
        overflow: "hidden",
        animation: "sproutPop 280ms cubic-bezier(0.34,1.56,0.64,1)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--c-sky)",
        padding: "22px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-mark.svg",
      alt: "",
      style: {
        width: 30,
        height: 30,
        filter: "brightness(0) invert(1)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 20,
        color: "#fff"
      }
    }, done ? "All set!" : "Start enrollment")), /*#__PURE__*/React.createElement("button", {
      onClick: onClose,
      "aria-label": "Close",
      style: {
        width: 36,
        height: 36,
        borderRadius: "var(--r-pill)",
        border: "none",
        background: "rgba(255,255,255,0.18)",
        color: "#fff",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "x",
      style: {
        width: 18,
        height: 18
      }
    }))), done ? /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "40px 28px",
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 72,
        height: 72,
        borderRadius: "var(--r-pill)",
        background: "var(--c-grass-soft)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "party-popper",
      style: {
        width: 36,
        height: 36,
        color: "var(--c-grass-deep)"
      }
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 24,
        color: "var(--n-ink)",
        margin: "18px 0 8px"
      }
    }, "Thanks \u2014 we're thrilled!"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-body)",
        color: "var(--text-muted)",
        margin: "0 0 24px"
      }
    }, "Our enrollment team will email you within one business day to schedule a visit."), /*#__PURE__*/React.createElement(Button, {
      color: "brand",
      full: true,
      onClick: onClose
    }, "Back to site")) : /*#__PURE__*/React.createElement("form", {
      onSubmit: e => {
        e.preventDefault();
        setDone(true);
        setTimeout(() => window.lucide && window.lucide.createIcons(), 30);
      },
      style: {
        padding: "26px 28px 30px",
        display: "flex",
        flexDirection: "column",
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      color: "grass",
      style: {
        alignSelf: "flex-start"
      }
    }, "Fall 2026 \xB7 spots open"), /*#__PURE__*/React.createElement(Input, {
      label: "Child's first name",
      placeholder: "Nia",
      required: true
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Child's age",
      placeholder: "3 years",
      required: true
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Start date",
      placeholder: "Sept 2026"
    })), /*#__PURE__*/React.createElement(Input, {
      label: "Your name",
      placeholder: "Jamie Rivera",
      required: true
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Email",
      type: "email",
      placeholder: "jamie@email.com",
      required: true
    }), /*#__PURE__*/React.createElement(Button, {
      color: "coral",
      size: "lg",
      full: true,
      type: "submit",
      iconRight: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "arrow-right",
        style: {
          width: 18,
          height: 18
        }
      })
    }, "Request a spot"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 12,
        color: "var(--text-subtle)",
        textAlign: "center",
        margin: 0
      }
    }, "No commitment \u2014 this just starts the conversation."))));
  }
  window.EnrollModal = EnrollModal;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/EnrollModal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/EnrollSection.jsx
try { (() => {
// Sprout website — closing CTA band
(function () {
  const {
    Button
  } = window.SproutPreschoolDesignSystem_805853;
  function EnrollSection({
    onEnroll
  }) {
    return /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "40px var(--gutter) 80px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        overflow: "hidden",
        background: "var(--c-sky)",
        borderRadius: "var(--r-2xl)",
        padding: "60px 48px",
        textAlign: "center",
        boxShadow: "var(--shadow-brand)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        top: -40,
        left: -20,
        width: 160,
        height: 160,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.12)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        bottom: -50,
        right: 30,
        width: 180,
        height: 180,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.12)"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        zIndex: 1
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-h1)",
        color: "#fff",
        margin: 0
      }
    }, "Come see us in action"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-lg)",
        color: "rgba(255,255,255,0.92)",
        margin: "14px auto 30px",
        maxWidth: 480
      }
    }, "Spots for Fall 2026 are filling fast. Book a tour or start your enrollment in two minutes."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 14,
        justifyContent: "center",
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      color: "sun",
      size: "lg",
      onClick: onEnroll
    }, "Start enrollment"), /*#__PURE__*/React.createElement(Button, {
      color: "brand",
      variant: "outline",
      size: "lg",
      style: {
        color: "#fff",
        borderColor: "rgba(255,255,255,0.7)"
      },
      iconLeft: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "phone",
        style: {
          width: 18,
          height: 18
        }
      })
    }, "(555) 100-2010")))));
  }
  window.EnrollSection = EnrollSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/EnrollSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
// Sprout website — footer
(function () {
  const COLS = [{
    h: "Programs",
    items: ["Seedlings (18mo–2)", "Sproutlings (2–3)", "Saplings (4–5)", "Summer camp"]
  }, {
    h: "Sprout",
    items: ["Our approach", "Meet the teachers", "Tuition & aid", "Careers"]
  }, {
    h: "Visit",
    items: ["Book a tour", "Enroll now", "FAQs", "Parent handbook"]
  }];
  function Footer() {
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        background: "var(--n-ink)",
        color: "#fff"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "56px var(--gutter) 40px",
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
        gap: 40
      },
      className: "footer-grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-mark.svg",
      alt: "",
      style: {
        width: 36,
        height: 36
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 26,
        color: "#fff"
      }
    }, "spr", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--c-grass)"
      }
    }, "o"), "ut")), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-sm)",
        lineHeight: 1.6,
        color: "rgba(255,255,255,0.7)",
        margin: "16px 0 18px",
        maxWidth: 280
      }
    }, "A warm, play-based preschool where curiosity leads and every child is known by name."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10
      }
    }, ["instagram", "facebook", "youtube"].map(s => /*#__PURE__*/React.createElement("a", {
      key: s,
      href: "#",
      "aria-label": s,
      style: {
        width: 40,
        height: 40,
        borderRadius: "var(--r-pill)",
        background: "rgba(255,255,255,0.1)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": s,
      style: {
        width: 18,
        height: 18
      }
    }))))), COLS.map(c => /*#__PURE__*/React.createElement("div", {
      key: c.h
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 15,
        color: "#fff",
        marginBottom: 14
      }
    }, c.h), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: "none",
        padding: 0,
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: 10
      }
    }, c.items.map(it => /*#__PURE__*/React.createElement("li", {
      key: it
    }, /*#__PURE__*/React.createElement("a", {
      href: "#",
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-sm)",
        color: "rgba(255,255,255,0.72)",
        textDecoration: "none"
      }
    }, it))))))), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: "1px solid rgba(255,255,255,0.12)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "20px var(--gutter)",
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12,
        fontFamily: "var(--font-body)",
        fontSize: 13,
        color: "rgba(255,255,255,0.6)"
      }
    }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Sprout Preschool \xB7 14 Maple Lane, Brookside"), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "flex",
        gap: 20
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#",
      style: {
        color: "inherit",
        textDecoration: "none"
      }
    }, "Privacy"), /*#__PURE__*/React.createElement("a", {
      href: "#",
      style: {
        color: "inherit",
        textDecoration: "none"
      }
    }, "Licensing")))));
  }
  window.Footer = Footer;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Gallery.jsx
try { (() => {
// Sprout website — a day at Sprout (gallery / schedule)
(function () {
  const TILES = [{
    t: "8:00",
    l: "Arrival & free play",
    bg: "var(--c-sky)",
    icon: "sunrise",
    span: 2
  }, {
    t: "9:30",
    l: "Circle time",
    bg: "var(--c-sun)",
    icon: "users",
    ink: true
  }, {
    t: "10:15",
    l: "Outside adventures",
    bg: "var(--c-grass)",
    icon: "trees",
    span: 2
  }, {
    t: "12:00",
    l: "Lunch together",
    bg: "var(--c-coral)",
    icon: "utensils"
  }, {
    t: "1:00",
    l: "Rest & stories",
    bg: "var(--c-grape)",
    icon: "moon"
  }, {
    t: "3:00",
    l: "Art & discovery",
    bg: "var(--c-bubblegum)",
    icon: "palette",
    span: 2
  }];
  function Gallery() {
    return /*#__PURE__*/React.createElement("section", {
      id: "gallery",
      style: {
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "72px var(--gutter)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        maxWidth: 620,
        margin: "0 auto 44px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 14,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        color: "var(--c-grass-deep)"
      }
    }, "A day at Sprout"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-h1)",
        color: "var(--n-ink)",
        margin: "8px 0 0"
      }
    }, "Predictable rhythm, endless wonder")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gridAutoRows: 150,
        gap: 18
      },
      className: "gallery-grid"
    }, TILES.map(tile => /*#__PURE__*/React.createElement("div", {
      key: tile.l,
      style: {
        gridColumn: tile.span ? `span ${tile.span}` : "span 1",
        background: tile.bg,
        borderRadius: "var(--r-xl)",
        boxShadow: "var(--shadow-md)",
        padding: "22px 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: tile.ink ? "var(--n-ink)" : "#fff",
        position: "relative",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": tile.icon,
      style: {
        width: 34,
        height: 34,
        opacity: 0.95
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-body)",
        fontWeight: 800,
        fontSize: 13,
        opacity: 0.85
      }
    }, tile.t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 21,
        marginTop: 2
      }
    }, tile.l))))));
  }
  window.Gallery = Gallery;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Gallery.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
// Sprout website — top navigation header
(function () {
  const {
    Button
  } = window.SproutPreschoolDesignSystem_805853;
  function Header({
    onEnroll
  }) {
    const [scrolled, setScrolled] = React.useState(false);
    React.useEffect(() => {
      const el = document.querySelector("[data-scroll]") || window;
      const onScroll = () => {
        const y = el === window ? window.scrollY : el.scrollTop;
        setScrolled(y > 12);
      };
      el.addEventListener("scroll", onScroll);
      return () => el.removeEventListener("scroll", onScroll);
    }, []);
    const links = [["Programs", "#programs"], ["Our approach", "#approach"], ["A day at Sprout", "#gallery"], ["Families", "#families"]];
    return /*#__PURE__*/React.createElement("header", {
      style: {
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "rgba(255,247,236,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "background var(--dur-med) var(--ease-soft), border-color var(--dur-med) var(--ease-soft)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "16px var(--gutter)",
        display: "flex",
        alignItems: "center",
        gap: "24px"
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#top",
      style: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        textDecoration: "none"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-mark.svg",
      alt: "",
      style: {
        width: 38,
        height: 38
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 26,
        color: "var(--n-ink)"
      }
    }, "spr", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--c-grass)"
      }
    }, "o"), "ut")), /*#__PURE__*/React.createElement("nav", {
      style: {
        display: "flex",
        gap: "4px",
        marginLeft: "auto"
      },
      className: "sprout-nav"
    }, links.map(([label, href]) => /*#__PURE__*/React.createElement("a", {
      key: href,
      href: href,
      style: {
        fontFamily: "var(--font-body)",
        fontWeight: 700,
        fontSize: "var(--fs-sm)",
        color: "var(--text-body)",
        textDecoration: "none",
        padding: "8px 14px",
        borderRadius: "var(--r-pill)",
        transition: "background var(--dur-fast) var(--ease-soft)"
      },
      onMouseEnter: e => e.currentTarget.style.background = "var(--surface-inset)",
      onMouseLeave: e => e.currentTarget.style.background = "transparent"
    }, label))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: "10px",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      color: "brand"
    }, "Log in"), /*#__PURE__*/React.createElement(Button, {
      color: "coral",
      size: "sm",
      onClick: onEnroll,
      iconRight: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "arrow-right",
        style: {
          width: 16,
          height: 16
        }
      })
    }, "Enroll"))));
  }
  window.Header = Header;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
// Sprout website — hero
(function () {
  const {
    Button,
    Badge
  } = window.SproutPreschoolDesignSystem_805853;

  // colorful "photo" placeholder — stands in for real photography
  function Photo({
    bg,
    icon,
    label,
    style
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: bg,
        borderRadius: "var(--r-xl)",
        boxShadow: "var(--shadow-lg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        color: "rgba(255,255,255,0.95)",
        ...style
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": icon,
      style: {
        width: 40,
        height: 40
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-body)",
        fontWeight: 800,
        fontSize: 13,
        opacity: 0.92
      }
    }, label));
  }
  function Hero({
    onEnroll
  }) {
    return /*#__PURE__*/React.createElement("section", {
      id: "top",
      style: {
        position: "relative",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        top: -60,
        right: "30%",
        width: 220,
        height: 220,
        borderRadius: "50%",
        background: "var(--c-sun-soft)",
        filter: "blur(4px)",
        zIndex: 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        bottom: -80,
        left: -60,
        width: 260,
        height: 260,
        borderRadius: "50%",
        background: "var(--c-bubblegum-soft)",
        zIndex: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        zIndex: 1,
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "48px var(--gutter) 72px",
        display: "grid",
        gridTemplateColumns: "1.05fr 0.95fr",
        gap: "48px",
        alignItems: "center"
      },
      className: "hero-grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Badge, {
      color: "grass",
      iconLeft: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "sparkles",
        style: {
          width: 14,
          height: 14
        }
      })
    }, "Now enrolling \xB7 Fall 2026"), /*#__PURE__*/React.createElement("h1", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-display)",
        lineHeight: 1.04,
        letterSpacing: "-0.01em",
        color: "var(--n-ink)",
        margin: "18px 0 0"
      }
    }, "Where little ones", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--c-coral)"
      }
    }, "grow"), ",", " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--c-sky)"
      }
    }, "play"), " &", " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--c-grape)"
      }
    }, "wonder"), "."), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-lg)",
        lineHeight: 1.6,
        color: "var(--text-muted)",
        margin: "20px 0 0",
        maxWidth: 460
      }
    }, "A warm, play-based preschool in the heart of the neighborhood \u2014 where curiosity leads and every child is known by name."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 14,
        marginTop: 30,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      color: "coral",
      size: "lg",
      onClick: onEnroll
    }, "Enroll your child"), /*#__PURE__*/React.createElement(Button, {
      color: "brand",
      variant: "soft",
      size: "lg",
      iconLeft: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "calendar-heart",
        style: {
          width: 18,
          height: 18
        }
      })
    }, "Book a tour")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 28,
        marginTop: 36
      }
    }, [["12+", "years caring"], ["6:1", "child–teacher"], ["100%", "play-based"]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
      key: l
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 30,
        color: "var(--n-ink)"
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 13,
        color: "var(--text-muted)",
        fontWeight: 600
      }
    }, l))))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        height: 460
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      bg: "var(--c-sky)",
      icon: "palette",
      label: "Art corner",
      style: {
        position: "absolute",
        top: 0,
        left: 0,
        width: 220,
        height: 270,
        transform: "rotate(-4deg)"
      }
    }), /*#__PURE__*/React.createElement(Photo, {
      bg: "var(--c-sun)",
      icon: "blocks",
      label: "Block city",
      style: {
        position: "absolute",
        top: 60,
        right: 0,
        width: 200,
        height: 200,
        transform: "rotate(5deg)",
        color: "var(--n-ink)"
      }
    }), /*#__PURE__*/React.createElement(Photo, {
      bg: "var(--c-grass)",
      icon: "sprout",
      label: "Garden days",
      style: {
        position: "absolute",
        bottom: 0,
        left: 40,
        width: 210,
        height: 190,
        transform: "rotate(3deg)"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        bottom: 24,
        right: 4,
        background: "var(--n-white)",
        borderRadius: "var(--r-lg)",
        boxShadow: "var(--shadow-lg)",
        padding: "12px 16px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        transform: "rotate(-3deg)"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "smile",
      style: {
        width: 26,
        height: 26,
        color: "var(--c-tangerine)"
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 16,
        color: "var(--n-ink)"
      }
    }, "Happy kids"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 12,
        color: "var(--text-muted)"
      }
    }, "every single day"))))));
  }
  window.Hero = Hero;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Programs.jsx
try { (() => {
// Sprout website — programs by age
(function () {
  const {
    Card,
    Badge,
    Button
  } = window.SproutPreschoolDesignSystem_805853;
  const PROGRAMS = [{
    name: "Seedlings",
    accent: "sun",
    age: "18 mo – 2 yrs",
    icon: "baby",
    blurb: "Gentle first steps away from home — snuggles, sensory play, and lots of naps.",
    points: ["Primary caregiver", "Diapering & feeding", "Half day"]
  }, {
    name: "Sproutlings",
    accent: "coral",
    age: "2 – 3 yrs",
    icon: "blocks",
    blurb: "Busy little hands explore art, music, and the magic of making friends.",
    points: ["Potty learning", "Music & movement", "Half / full day"]
  }, {
    name: "Saplings",
    accent: "grass",
    age: "4 – 5 yrs",
    icon: "graduation-cap",
    blurb: "Kindergarten-ready confidence through early literacy, numbers, and big projects.",
    points: ["Pre-K readiness", "Early literacy", "Full day"]
  }];
  function Programs() {
    return /*#__PURE__*/React.createElement("section", {
      id: "programs",
      style: {
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "72px var(--gutter)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        maxWidth: 620,
        margin: "0 auto 44px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 14,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        color: "var(--c-sky-deep)"
      }
    }, "Our rooms"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-h1)",
        color: "var(--n-ink)",
        margin: "8px 0 0"
      }
    }, "A room for every age & stage"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-lg)",
        color: "var(--text-muted)",
        margin: "14px 0 0"
      }
    }, "Small groups, familiar faces, and a rhythm that grows with your child.")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 24
      },
      className: "programs-grid"
    }, PROGRAMS.map(p => /*#__PURE__*/React.createElement(Card, {
      key: p.name,
      accent: p.accent,
      interactive: true,
      pad: "none"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "28px 26px 24px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 56,
        height: 56,
        borderRadius: "var(--r-lg)",
        background: `var(--c-${p.accent}-soft)`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": p.icon,
      style: {
        width: 28,
        height: 28,
        color: `var(--c-${p.accent}-deep)`
      }
    })), /*#__PURE__*/React.createElement(Badge, {
      color: p.accent,
      solid: p.accent === "sun"
    }, p.age)), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-h3)",
        color: "var(--n-ink)",
        margin: "18px 0 8px"
      }
    }, p.name), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-body)",
        lineHeight: 1.6,
        color: "var(--text-muted)",
        margin: 0
      }
    }, p.blurb), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: "none",
        padding: 0,
        margin: "18px 0 0",
        display: "flex",
        flexDirection: "column",
        gap: 9
      }
    }, p.points.map(pt => /*#__PURE__*/React.createElement("li", {
      key: pt,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-sm)",
        fontWeight: 600,
        color: "var(--text-body)"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "check",
      style: {
        width: 16,
        height: 16,
        color: `var(--c-${p.accent}-deep)`
      }
    }), pt))))))));
  }
  window.Programs = Programs;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Programs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Testimonials.jsx
try { (() => {
// Sprout website — families / testimonials
(function () {
  const {
    Card,
    Avatar
  } = window.SproutPreschoolDesignSystem_805853;
  const QUOTES = [{
    name: "Priya & Sam",
    role: "Sproutlings parents",
    ring: "coral",
    text: "Our daughter literally runs to the door each morning. The teachers feel like family — we get a photo of her giggling every single day."
  }, {
    name: "Marcus T.",
    role: "Saplings dad",
    ring: "sky",
    text: "We were nervous about kindergarten readiness. By spring, she was writing her name and asking a hundred questions. Sprout did that."
  }, {
    name: "The Okafors",
    role: "Seedlings family",
    ring: "grape",
    text: "Leaving our 18-month-old was so hard. Sprout made it gentle — a primary caregiver who knew exactly how he likes to be held."
  }];
  function Testimonials() {
    return /*#__PURE__*/React.createElement("section", {
      id: "families",
      style: {
        background: "var(--surface-inset)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: "var(--container)",
        margin: "0 auto",
        padding: "72px var(--gutter)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        maxWidth: 620,
        margin: "0 auto 44px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 14,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        color: "var(--c-grape-deep)"
      }
    }, "Loved by families"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-h1)",
        color: "var(--n-ink)",
        margin: "8px 0 0"
      }
    }, "Words from our grown-ups")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 24
      },
      className: "quotes-grid"
    }, QUOTES.map(q => /*#__PURE__*/React.createElement(Card, {
      key: q.name,
      pad: "lg"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 4,
        marginBottom: 14
      }
    }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("i", {
      key: i,
      "data-lucide": "star",
      style: {
        width: 18,
        height: 18,
        color: "var(--c-sun)",
        fill: "var(--c-sun)"
      }
    }))), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: "var(--fs-body)",
        lineHeight: 1.65,
        color: "var(--text-body)",
        margin: "0 0 20px"
      }
    }, "\"", q.text, "\""), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: q.name,
      ring: q.ring,
      size: 46
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 16,
        color: "var(--n-ink)"
      }
    }, q.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 13,
        color: "var(--text-muted)",
        fontWeight: 600
      }
    }, q.role))))))));
  }
  window.Testimonials = Testimonials;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Testimonials.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

})();
