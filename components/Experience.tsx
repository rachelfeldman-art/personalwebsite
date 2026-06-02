export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        padding: "clamp(80px, 10vw, 140px) 60px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      {/* Section header */}
      <div className="reveal" style={{ marginBottom: "64px" }}>
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "var(--text-xs)",
            color: "var(--accent)",
            letterSpacing: "0.15em",
            marginBottom: "12px",
          }}
        >
          {"// 02"}
        </div>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "var(--text-2xl)",
            fontWeight: 400,
            color: "var(--text-primary)",
          }}
        >
          Experience
        </h2>
      </div>

      {/* Entry: Udemy */}
      <div
        className="reveal experience-row"
        style={{ borderTop: "1px solid var(--border)", padding: "40px 0" }}
      >
        <div className="experience-grid">
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "var(--text-xs)",
              color: "var(--text-secondary)",
              letterSpacing: "0.08em",
              paddingTop: "4px",
            }}
          >
            2022–2025
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                fontSize: "var(--text-base)",
                color: "var(--text-primary)",
                marginBottom: "4px",
              }}
            >
              Senior Pricing &amp; Operations Manager
            </div>
            <div
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: "var(--text-base)",
                color: "var(--accent)",
                marginBottom: "16px",
              }}
            >
              Udemy
            </div>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: "var(--text-base)",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                maxWidth: "560px",
              }}
            >
              Scaled subscription from $0 to $15M ARR. Led pricing
              experimentation program across consumer and B2B products. Built
              pricing infrastructure and ran hundreds of A/B tests.
            </p>
          </div>
        </div>
      </div>

      {/* Entry: Previously */}
      <div
        className="reveal"
        style={{ borderTop: "1px solid var(--border)", padding: "40px 0" }}
      >
        <div className="experience-grid">
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "var(--text-xs)",
              color: "var(--text-secondary)",
              letterSpacing: "0.08em",
              paddingTop: "4px",
            }}
          >
            Previously
          </div>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: "var(--text-base)",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              maxWidth: "560px",
            }}
          >
            8+ years across B2B SaaS, marketplaces, and consumer subscriptions.
            Background in arts management before pivoting to growth and pricing.
          </p>
        </div>
      </div>

      <style>{`
        .experience-grid {
          display: grid;
          grid-template-columns: 160px 1fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 768px) {
          #experience { padding: 80px 24px !important; }
          .experience-grid { grid-template-columns: 1fr; gap: 12px; }
        }
      `}</style>
    </section>
  );
}
