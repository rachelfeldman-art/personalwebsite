"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const fadeUp = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(16px)",
    transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
  });

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 60px 0 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative // background */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-5vw",
          right: "-2vw",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "20vw",
          color: "var(--text-primary)",
          opacity: 0.03,
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        //
      </div>

      <div style={{ maxWidth: "600px" }}>
        {/* Tag line */}
        <div
          style={{
            ...fadeUp(300),
            fontFamily: "'DM Mono', monospace",
            fontSize: "var(--text-xs)",
            color: "var(--text-secondary)",
            letterSpacing: "0.15em",
            textTransform: "lowercase",
            marginBottom: "24px",
          }}
        >
          growth · ai · pricing &amp; monetisation
        </div>

        {/* Name */}
        <h1
          style={{
            ...fadeUp(500),
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(3rem, 7vw, var(--text-6xl))",
            fontWeight: 300,
            color: "var(--text-primary)",
            lineHeight: 1.05,
            marginBottom: "32px",
            letterSpacing: "-0.01em",
          }}
        >
          Rachel Feldman
        </h1>

        {/* Bio */}
        <p
          style={{
            ...fadeUp(700),
            fontFamily: "'Jost', sans-serif",
            fontSize: "var(--text-lg)",
            color: "var(--text-secondary)",
            fontWeight: 300,
            lineHeight: 1.65,
            maxWidth: "480px",
            marginBottom: "48px",
          }}
        >
          I help companies grow — through monetisation and AI strategies.
        </p>

        {/* CTA links */}
        <div
          style={{
            ...fadeUp(900),
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#projects"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
              fontSize: "var(--text-base)",
              color: "var(--text-primary)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--text-primary)")
            }
          >
            → View my work
          </a>
          <a
            href="#contact"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
              fontSize: "var(--text-base)",
              color: "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--text-secondary)")
            }
          >
            → Get in touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "48px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: scrolled ? 0 : 1,
          transition: "opacity 0.4s ease",
        }}
      >
        <div className="scroll-indicator" />
      </div>

      <style>{`
        @media (max-width: 768px) {
          #hero { padding: 120px 24px 80px !important; }
        }
      `}</style>
    </section>
  );
}
