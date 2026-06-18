// Sprout website — closing CTA band
(function () {
  const { Button } = window.SproutPreschoolDesignSystem_805853;

  function EnrollSection({ onEnroll }) {
    return (
      <section style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "40px var(--gutter) 80px" }}>
        <div style={{ position: "relative", overflow: "hidden", background: "var(--c-sky)", borderRadius: "var(--r-2xl)", padding: "60px 48px", textAlign: "center", boxShadow: "var(--shadow-brand)" }}>
          <span style={{ position: "absolute", top: -40, left: -20, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.12)" }}></span>
          <span style={{ position: "absolute", bottom: -50, right: 30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.12)" }}></span>
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-h1)", color: "#fff", margin: 0 }}>
              Come see us in action
            </h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-lg)", color: "rgba(255,255,255,0.92)", margin: "14px auto 30px", maxWidth: 480 }}>
              Spots for Fall 2026 are filling fast. Book a tour or start your enrollment in two minutes.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Button color="sun" size="lg" onClick={onEnroll}>Start enrollment</Button>
              <Button color="brand" variant="outline" size="lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }} iconLeft={<i data-lucide="phone" style={{ width: 18, height: 18 }}></i>}>
                (555) 100-2010
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  window.EnrollSection = EnrollSection;
})();
