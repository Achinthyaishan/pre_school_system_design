// Sprout website — top navigation header
(function () {
  const { Button } = window.SproutPreschoolDesignSystem_805853;

  function Header({ onEnroll }) {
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

    const links = [
      ["Programs", "#programs"],
      ["Our approach", "#approach"],
      ["A day at Sprout", "#gallery"],
      ["Families", "#families"],
    ];

    return (
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: scrolled ? "rgba(255,247,236,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          transition: "background var(--dur-med) var(--ease-soft), border-color var(--dur-med) var(--ease-soft)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container)",
            margin: "0 auto",
            padding: "16px var(--gutter)",
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <img src="../../assets/logo-mark.svg" alt="" style={{ width: 38, height: 38 }} />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, color: "var(--n-ink)" }}>
              spr<span style={{ color: "var(--c-grass)" }}>o</span>ut
            </span>
          </a>

          <nav style={{ display: "flex", gap: "4px", marginLeft: "auto" }} className="sprout-nav">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 700,
                  fontSize: "var(--fs-sm)",
                  color: "var(--text-body)",
                  textDecoration: "none",
                  padding: "8px 14px",
                  borderRadius: "var(--r-pill)",
                  transition: "background var(--dur-fast) var(--ease-soft)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-inset)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Button variant="ghost" size="sm" color="brand">Log in</Button>
            <Button color="coral" size="sm" onClick={onEnroll} iconRight={<i data-lucide="arrow-right" style={{ width: 16, height: 16 }}></i>}>
              Enroll
            </Button>
          </div>
        </div>
      </header>
    );
  }

  window.Header = Header;
})();
