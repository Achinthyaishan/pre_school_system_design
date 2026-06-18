// Sprout website — programs by age
(function () {
  const { Card, Badge, Button } = window.SproutPreschoolDesignSystem_805853;

  const PROGRAMS = [
    { name: "Seedlings", accent: "sun", age: "18 mo – 2 yrs", icon: "baby", blurb: "Gentle first steps away from home — snuggles, sensory play, and lots of naps.", points: ["Primary caregiver", "Diapering & feeding", "Half day"] },
    { name: "Sproutlings", accent: "coral", age: "2 – 3 yrs", icon: "blocks", blurb: "Busy little hands explore art, music, and the magic of making friends.", points: ["Potty learning", "Music & movement", "Half / full day"] },
    { name: "Saplings", accent: "grass", age: "4 – 5 yrs", icon: "graduation-cap", blurb: "Kindergarten-ready confidence through early literacy, numbers, and big projects.", points: ["Pre-K readiness", "Early literacy", "Full day"] },
  ];

  function Programs() {
    return (
      <section id="programs" style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "72px var(--gutter)" }}>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 44px" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--c-sky-deep)" }}>Our rooms</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-h1)", color: "var(--n-ink)", margin: "8px 0 0" }}>
            A room for every age &amp; stage
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-lg)", color: "var(--text-muted)", margin: "14px 0 0" }}>
            Small groups, familiar faces, and a rhythm that grows with your child.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="programs-grid">
          {PROGRAMS.map((p) => (
            <Card key={p.name} accent={p.accent} interactive pad="none">
              <div style={{ padding: "28px 26px 24px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ width: 56, height: 56, borderRadius: "var(--r-lg)", background: `var(--c-${p.accent}-soft)`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <i data-lucide={p.icon} style={{ width: 28, height: 28, color: `var(--c-${p.accent}-deep)` }}></i>
                  </span>
                  <Badge color={p.accent} solid={p.accent === "sun"}>{p.age}</Badge>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-h3)", color: "var(--n-ink)", margin: "18px 0 8px" }}>{p.name}</h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", lineHeight: 1.6, color: "var(--text-muted)", margin: 0 }}>{p.blurb}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "18px 0 0", display: "flex", flexDirection: "column", gap: 9 }}>
                  {p.points.map((pt) => (
                    <li key={pt} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", fontWeight: 600, color: "var(--text-body)" }}>
                      <i data-lucide="check" style={{ width: 16, height: 16, color: `var(--c-${p.accent}-deep)` }}></i>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </section>
    );
  }

  window.Programs = Programs;
})();
