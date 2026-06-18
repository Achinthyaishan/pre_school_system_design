// Sprout website — our approach (feature band)
(function () {
  const FEATURES = [
    { icon: "heart-handshake", color: "coral", title: "Known by name", body: "Low ratios mean teachers truly know your child — their quirks, their comfort objects, their proud moments." },
    { icon: "leaf", color: "grass", title: "Learning through play", body: "We follow curiosity, not worksheets. Big questions, messy projects, and time to wonder out loud." },
    { icon: "sun", color: "sun", title: "Outside every day", body: "Mud kitchens, garden beds, and a big bright yard. Rain or shine, we bundle up and head out." },
    { icon: "messages-square", color: "sky", title: "Families in the loop", body: "Daily photos, notes, and an open-door policy. You'll never wonder how the day went." },
  ];

  function Approach() {
    return (
      <section id="approach" style={{ background: "var(--surface-inset)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "72px var(--gutter)", display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 56, alignItems: "center" }} className="approach-grid">
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--c-coral-deep)" }}>Why Sprout</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-h1)", color: "var(--n-ink)", margin: "8px 0 16px" }}>
              Big hearts, little humans
            </h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-lg)", lineHeight: 1.6, color: "var(--text-muted)", margin: 0 }}>
              We believe childhood is not a race. Our job is to keep the wonder alive while gently building
              the skills your child carries for life.
            </p>
            {/* photo placeholder */}
            <div style={{ marginTop: 28, height: 200, borderRadius: "var(--r-xl)", background: "linear-gradient(135deg, var(--c-grape), var(--c-bubblegum))", boxShadow: "var(--shadow-lg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, color: "#fff" }}>
              <i data-lucide="camera" style={{ width: 36, height: 36 }}></i>
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 13, opacity: 0.92 }}>Classroom photo</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="features-grid">
            {FEATURES.map((f) => (
              <div key={f.title} style={{ background: "var(--surface-card)", borderRadius: "var(--r-lg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)", padding: "26px 24px" }}>
                <span style={{ width: 52, height: 52, borderRadius: "var(--r-md)", background: `var(--c-${f.color}-soft)`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <i data-lucide={f.icon} style={{ width: 26, height: 26, color: `var(--c-${f.color}-deep)` }}></i>
                </span>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-h4)", color: "var(--n-ink)", margin: "16px 0 8px" }}>{f.title}</h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-sm)", lineHeight: 1.6, color: "var(--text-muted)", margin: 0 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  window.Approach = Approach;
})();
