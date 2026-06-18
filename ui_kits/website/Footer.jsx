// Sprout website — footer
(function () {
  const COLS = [
    { h: "Programs", items: ["Seedlings (18mo–2)", "Sproutlings (2–3)", "Saplings (4–5)", "Summer camp"] },
    { h: "Sprout", items: ["Our approach", "Meet the teachers", "Tuition & aid", "Careers"] },
    { h: "Visit", items: ["Book a tour", "Enroll now", "FAQs", "Parent handbook"] },
  ];

  function Footer() {
    return (
      <footer style={{ background: "var(--n-ink)", color: "#fff" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "56px var(--gutter) 40px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 40 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src="../../assets/logo-mark.svg" alt="" style={{ width: 36, height: 36 }} />
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, color: "#fff" }}>
                spr<span style={{ color: "var(--c-grass)" }}>o</span>ut
              </span>
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", lineHeight: 1.6, color: "rgba(255,255,255,0.7)", margin: "16px 0 18px", maxWidth: 280 }}>
              A warm, play-based preschool where curiosity leads and every child is known by name.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {["instagram", "facebook", "youtube"].map((s) => (
                <a key={s} href="#" aria-label={s} style={{ width: 40, height: 40, borderRadius: "var(--r-pill)", background: "rgba(255,255,255,0.1)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                  <i data-lucide={s} style={{ width: 18, height: 18 }}></i>
                </a>
              ))}
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.h}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, color: "#fff", marginBottom: 14 }}>{c.h}</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {c.items.map((it) => (
                  <li key={it}>
                    <a href="#" style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", color: "rgba(255,255,255,0.72)", textDecoration: "none" }}>{it}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "20px var(--gutter)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
            <span>© 2026 Sprout Preschool · 14 Maple Lane, Brookside</span>
            <span style={{ display: "flex", gap: 20 }}>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy</a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Licensing</a>
            </span>
          </div>
        </div>
      </footer>
    );
  }

  window.Footer = Footer;
})();
