"use client";

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "clamp(80px, 10vw, 140px) 60px",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* Top rule with // */}
      <div
        className="reveal"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          maxWidth: "760px",
          margin: "0 auto 64px",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "var(--text-xs)",
            color: "var(--text-tertiary)",
          }}
        >
          {"//"}
        </span>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      <div className="reveal" style={{ maxWidth: "480px", margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "var(--text-4xl)",
            fontWeight: 300,
            fontStyle: "italic",
            color: "var(--text-primary)",
            lineHeight: 1.1,
            marginBottom: "24px",
          }}
        >
          Let&apos;s work together.
        </h2>

        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: "var(--text-base)",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            marginBottom: "48px",
          }}
        >
          Available for consulting engagements, fractional roles, and senior
          positions in Growth, Pricing, and AI.
        </p>

        <div
          style={{
            display: "flex",
            gap: "40px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="mailto:hello@rachelmfeldman.com"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
              fontSize: "var(--text-base)",
              color: "var(--text-primary)",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--text-primary)")
            }
          >
            hello@rachelmfeldman.com
          </a>
          <a
            href="https://www.linkedin.com/in/rachelmfeldman/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
              fontSize: "var(--text-base)",
              color: "var(--text-secondary)",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--text-secondary)")
            }
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact { padding: 80px 24px !important; }
        }
      `}</style>
    </section>
  );
}
