// Sprout website — families / testimonials
(function () {
  const { Card, Avatar } = window.SproutPreschoolDesignSystem_805853;

  const QUOTES = [
    { name: "Priya & Sam", role: "Sproutlings parents", ring: "coral", text: "Our daughter literally runs to the door each morning. The teachers feel like family — we get a photo of her giggling every single day." },
    { name: "Marcus T.", role: "Saplings dad", ring: "sky", text: "We were nervous about kindergarten readiness. By spring, she was writing her name and asking a hundred questions. Sprout did that." },
    { name: "The Okafors", role: "Seedlings family", ring: "grape", text: "Leaving our 18-month-old was so hard. Sprout made it gentle — a primary caregiver who knew exactly how he likes to be held." },
  ];

  function Testimonials() {
    return (
      <section id="families" style={{ background: "var(--surface-inset)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "72px var(--gutter)" }}>
          <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 44px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--c-grape-deep)" }}>Loved by families</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-h1)", color: "var(--n-ink)", margin: "8px 0 0" }}>
              Words from our grown-ups
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="quotes-grid">
            {QUOTES.map((q) => (
              <Card key={q.name} pad="lg">
                <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <i key={i} data-lucide="star" style={{ width: 18, height: 18, color: "var(--c-sun)", fill: "var(--c-sun)" }}></i>
                  ))}
                </div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", lineHeight: 1.65, color: "var(--text-body)", margin: "0 0 20px" }}>
                  "{q.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Avatar name={q.name} ring={q.ring} size={46} />
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--n-ink)" }}>{q.name}</div>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--text-muted)", fontWeight: 600 }}>{q.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  window.Testimonials = Testimonials;
})();
