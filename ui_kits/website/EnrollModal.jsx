// Sprout website — enrollment dialog
(function () {
  const { Input, Button, Badge } = window.SproutPreschoolDesignSystem_805853;

  function EnrollModal({ open, onClose }) {
    const [done, setDone] = React.useState(false);
    React.useEffect(() => { if (open) setDone(false); }, [open]);
    if (!open) return null;

    return (
      <div
        onClick={onClose}
        style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(54,48,58,0.45)", backdropFilter: "blur(3px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, animation: "sproutFade 200ms ease" }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{ width: "100%", maxWidth: 480, background: "var(--surface-card)", borderRadius: "var(--r-xl)", boxShadow: "var(--shadow-xl)", overflow: "hidden", animation: "sproutPop 280ms cubic-bezier(0.34,1.56,0.64,1)" }}
        >
          <div style={{ background: "var(--c-sky)", padding: "22px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src="../../assets/logo-mark.svg" alt="" style={{ width: 30, height: 30, filter: "brightness(0) invert(1)" }} />
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "#fff" }}>
                {done ? "All set!" : "Start enrollment"}
              </span>
            </div>
            <button onClick={onClose} aria-label="Close" style={{ width: 36, height: 36, borderRadius: "var(--r-pill)", border: "none", background: "rgba(255,255,255,0.18)", color: "#fff", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <i data-lucide="x" style={{ width: 18, height: 18 }}></i>
            </button>
          </div>

          {done ? (
            <div style={{ padding: "40px 28px", textAlign: "center" }}>
              <span style={{ width: 72, height: 72, borderRadius: "var(--r-pill)", background: "var(--c-grass-soft)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <i data-lucide="party-popper" style={{ width: 36, height: 36, color: "var(--c-grass-deep)" }}></i>
              </span>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, color: "var(--n-ink)", margin: "18px 0 8px" }}>Thanks — we're thrilled!</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-body)", color: "var(--text-muted)", margin: "0 0 24px" }}>
                Our enrollment team will email you within one business day to schedule a visit.
              </p>
              <Button color="brand" full onClick={onClose}>Back to site</Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setDone(true); setTimeout(() => window.lucide && window.lucide.createIcons(), 30); }}
              style={{ padding: "26px 28px 30px", display: "flex", flexDirection: "column", gap: 16 }}
            >
              <Badge color="grass" style={{ alignSelf: "flex-start" }}>Fall 2026 · spots open</Badge>
              <Input label="Child's first name" placeholder="Nia" required />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <Input label="Child's age" placeholder="3 years" required />
                <Input label="Start date" placeholder="Sept 2026" />
              </div>
              <Input label="Your name" placeholder="Jamie Rivera" required />
              <Input label="Email" type="email" placeholder="jamie@email.com" required />
              <Button color="coral" size="lg" full type="submit" iconRight={<i data-lucide="arrow-right" style={{ width: 18, height: 18 }}></i>}>
                Request a spot
              </Button>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-subtle)", textAlign: "center", margin: 0 }}>
                No commitment — this just starts the conversation.
              </p>
            </form>
          )}
        </div>
      </div>
    );
  }

  window.EnrollModal = EnrollModal;
})();
