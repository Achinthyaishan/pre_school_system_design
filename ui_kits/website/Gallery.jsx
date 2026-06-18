// Sprout website — a day at Sprout (gallery / schedule)
(function () {
  const TILES = [
    { t: "8:00", l: "Arrival & free play", bg: "var(--c-sky)", icon: "sunrise", span: 2 },
    { t: "9:30", l: "Circle time", bg: "var(--c-sun)", icon: "users", ink: true },
    { t: "10:15", l: "Outside adventures", bg: "var(--c-grass)", icon: "trees", span: 2 },
    { t: "12:00", l: "Lunch together", bg: "var(--c-coral)", icon: "utensils" },
    { t: "1:00", l: "Rest & stories", bg: "var(--c-grape)", icon: "moon" },
    { t: "3:00", l: "Art & discovery", bg: "var(--c-bubblegum)", icon: "palette", span: 2 },
  ];

  function Gallery() {
    return (
      <section id="gallery" style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "72px var(--gutter)" }}>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 44px" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--c-grass-deep)" }}>A day at Sprout</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-h1)", color: "var(--n-ink)", margin: "8px 0 0" }}>
            Predictable rhythm, endless wonder
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridAutoRows: 150, gap: 18 }} className="gallery-grid">
          {TILES.map((tile) => (
            <div
              key={tile.l}
              style={{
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
                overflow: "hidden",
              }}
            >
              <i data-lucide={tile.icon} style={{ width: 34, height: 34, opacity: 0.95 }}></i>
              <div>
                <div style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 13, opacity: 0.85 }}>{tile.t}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 21, marginTop: 2 }}>{tile.l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  window.Gallery = Gallery;
})();
