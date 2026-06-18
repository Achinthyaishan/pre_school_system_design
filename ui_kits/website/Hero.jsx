// Sprout website — hero
(function () {
  const { Button, Badge } = window.SproutPreschoolDesignSystem_805853;

  // colorful "photo" placeholder — stands in for real photography
  function Photo({ bg, icon, label, style }) {
    return (
      <div
        style={{
          background: bg,
          borderRadius: "var(--r-xl)",
          boxShadow: "var(--shadow-lg)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          color: "rgba(255,255,255,0.95)",
          ...style,
        }}
      >
        <i data-lucide={icon} style={{ width: 40, height: 40 }}></i>
        <span style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 13, opacity: 0.92 }}>{label}</span>
      </div>
    );
  }

  function Hero({ onEnroll }) {
    return (
      <section id="top" style={{ position: "relative", overflow: "hidden" }}>
        {/* decorative blobs */}
        <span style={{ position: "absolute", top: -60, right: "30%", width: 220, height: 220, borderRadius: "50%", background: "var(--c-sun-soft)", filter: "blur(4px)", zIndex: 0 }}></span>
        <span style={{ position: "absolute", bottom: -80, left: -60, width: 260, height: 260, borderRadius: "50%", background: "var(--c-bubblegum-soft)", zIndex: 0 }}></span>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "var(--container)",
            margin: "0 auto",
            padding: "48px var(--gutter) 72px",
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: "48px",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          <div>
            <Badge color="grass" iconLeft={<i data-lucide="sparkles" style={{ width: 14, height: 14 }}></i>}>
              Now enrolling · Fall 2026
            </Badge>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "var(--fs-display)",
                lineHeight: 1.04,
                letterSpacing: "-0.01em",
                color: "var(--n-ink)",
                margin: "18px 0 0",
              }}
            >
              Where little ones<br />
              <span style={{ color: "var(--c-coral)" }}>grow</span>,{" "}
              <span style={{ color: "var(--c-sky)" }}>play</span> &amp;{" "}
              <span style={{ color: "var(--c-grape)" }}>wonder</span>.
            </h1>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--fs-lg)",
                lineHeight: 1.6,
                color: "var(--text-muted)",
                margin: "20px 0 0",
                maxWidth: 460,
              }}
            >
              A warm, play-based preschool in the heart of the neighborhood — where curiosity leads
              and every child is known by name.
            </p>
            <div style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap" }}>
              <Button color="coral" size="lg" onClick={onEnroll}>Enroll your child</Button>
              <Button color="brand" variant="soft" size="lg" iconLeft={<i data-lucide="calendar-heart" style={{ width: 18, height: 18 }}></i>}>
                Book a tour
              </Button>
            </div>
            <div style={{ display: "flex", gap: 28, marginTop: 36 }}>
              {[["12+", "years caring"], ["6:1", "child–teacher"], ["100%", "play-based"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 30, color: "var(--n-ink)" }}>{n}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--text-muted)", fontWeight: 600 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* photo collage */}
          <div style={{ position: "relative", height: 460 }}>
            <Photo bg="var(--c-sky)" icon="palette" label="Art corner" style={{ position: "absolute", top: 0, left: 0, width: 220, height: 270, transform: "rotate(-4deg)" }} />
            <Photo bg="var(--c-sun)" icon="blocks" label="Block city" style={{ position: "absolute", top: 60, right: 0, width: 200, height: 200, transform: "rotate(5deg)", color: "var(--n-ink)" }} />
            <Photo bg="var(--c-grass)" icon="sprout" label="Garden days" style={{ position: "absolute", bottom: 0, left: 40, width: 210, height: 190, transform: "rotate(3deg)" }} />
            <div style={{ position: "absolute", bottom: 24, right: 4, background: "var(--n-white)", borderRadius: "var(--r-lg)", boxShadow: "var(--shadow-lg)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, transform: "rotate(-3deg)" }}>
              <i data-lucide="smile" style={{ width: 26, height: 26, color: "var(--c-tangerine)" }}></i>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--n-ink)" }}>Happy kids</div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-muted)" }}>every single day</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  window.Hero = Hero;
})();
