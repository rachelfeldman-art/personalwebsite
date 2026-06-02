"use client";

const projects = [
  {
    date: "2022–2025",
    category: "B2B SaaS",
    title: "Scaling subscription globally",
    stat: "450,000 subscribers",
    body: "Joined as the first pricing-focused operator on Udemy's subscription product. Built the growth and experimentation infrastructure from scratch — grew the subscriber base to 450k and subscription revenue from $0 to $15M ARR. Ran hundreds of A/B tests across pricing, packaging, and onboarding.",
    stats: [
      { value: "450k", label: "subscribers" },
      { value: "$15M", label: "ARR" },
      { value: "100+", label: "experiments" },
    ],
    tags: ["Pricing", "Subscription", "Experimentation", "B2B SaaS"],
    link: null,
  },
  {
    date: "2025–present",
    category: "Consumer",
    title: "halfbottle",
    stat: "Monthly 375ml wine subscription",
    body: "Built from scratch — concept, Shopify tech stack, brand, copy, and growth strategy. A 375ml wine subscription connected to an independent Cambridge wine shop. Designed the subscription architecture, pricing, and acquisition channels.",
    stats: null,
    tags: ["Consumer", "Subscription", "Shopify", "Brand"],
    link: { label: "halfbottle.co.uk ↗", href: "https://halfbottle.co.uk" },
  },
  {
    date: "2025–present",
    category: "Education · Free",
    title: "AI to Supercharge Your Job Search",
    stat: "500+ enrolled",
    body: "A free Udemy course on using AI tools practically in a job search — from CV optimisation to interview prep and outreach. Built from firsthand experience of navigating a senior job search with AI as a core part of the toolkit.",
    stats: null,
    tags: ["AI", "Course", "Career", "Free"],
    link: {
      label: "Take the course ↗",
      href: "https://www.udemy.com/course/ai-to-supercharge-your-job-search",
    },
  },
  {
    date: "2025–present",
    category: "AI / Consumer",
    title: "Wine Recommendation Bot",
    stat: "AI-powered wine discovery",
    body: "An AI wine assistant built for King Street Cellar, an independent Cambridge wine shop. Helps customers find bottles they'll love — by occasion, taste, or budget. A live example of practical AI deployed in a real independent retail context.",
    stats: null,
    tags: ["AI", "Wine", "Consumer", "Retail"],
    link: { label: "Try it ↗", href: "https://kingstreetcellar.co.uk" },
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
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
          {"// 01"}
        </div>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "var(--text-2xl)",
            fontWeight: 400,
            color: "var(--text-primary)",
          }}
        >
          Projects
        </h2>
      </div>

      {/* Project entries */}
      {projects.map((p, i) => (
        <div
          key={i}
          className="reveal"
          style={{
            padding: "40px 0",
            borderTop: "1px solid var(--border)",
          }}
        >
          <div className="project-grid">
            {/* Left col */}
            <div>
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "var(--text-xs)",
                  color: "var(--text-tertiary)",
                  marginBottom: "8px",
                }}
              >
                {p.date} · {p.category}
              </div>
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "var(--text-xl)",
                  fontWeight: 500,
                  color: "var(--text-primary)",
                  marginBottom: "8px",
                  lineHeight: 1.2,
                }}
              >
                {p.title}
              </div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "var(--text-4xl)",
                  color: "var(--accent)",
                  fontStyle: "italic",
                  lineHeight: 1.1,
                  marginBottom: p.stats ? "32px" : 0,
                }}
              >
                {p.stat}
              </div>

              {/* Stats callout */}
              {p.stats && (
                <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
                  {p.stats.map((s, j) => (
                    <div key={j}>
                      <div
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "var(--text-2xl)",
                          fontWeight: 400,
                          color: "var(--text-primary)",
                        }}
                      >
                        {s.value}
                      </div>
                      <div
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: "var(--text-xs)",
                          color: "var(--text-tertiary)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right col */}
            <div>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 300,
                  fontSize: "var(--text-base)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                {p.body}
              </p>

              {p.link && (
                <a
                  href={p.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 400,
                    fontSize: "var(--text-sm)",
                    color: "var(--accent)",
                    display: "inline-block",
                    marginBottom: "20px",
                    transition: "opacity 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.opacity = "0.7")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.opacity = "1")
                  }
                >
                  {p.link.label}
                </a>
              )}

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      <style>{`
        .project-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 768px) {
          #projects { padding: 80px 24px !important; }
          .project-grid { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>
    </section>
  );
}
