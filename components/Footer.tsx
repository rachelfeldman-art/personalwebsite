export default function Footer() {
  return (
    <footer
      style={{
        padding: "40px 60px",
        borderTop: "1px solid var(--border)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px",
      }}
    >
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "var(--text-xs)",
          color: "var(--text-tertiary)",
          letterSpacing: "0.08em",
        }}
      >
        {"// 2026 · Rachel Feldman"}
      </span>
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "var(--text-xs)",
          color: "var(--text-tertiary)",
          letterSpacing: "0.08em",
        }}
      >
        Built with intent.
      </span>

      <style>{`
        @media (max-width: 768px) {
          footer { padding: 32px 24px !important; }
        }
      `}</style>
    </footer>
  );
}
