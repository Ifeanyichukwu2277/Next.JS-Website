import { personal, projects } from "@/data/content";

export const metadata = { title: `Projects — ${personal.firstName} ${personal.lastName}` };

const accentGrads = [
  "linear-gradient(90deg,var(--cyan),var(--violet))",
  "linear-gradient(90deg,var(--violet),var(--pink))",
  "linear-gradient(90deg,var(--pink),var(--orange))",
  "linear-gradient(90deg,var(--orange),var(--cyan))",
  "linear-gradient(90deg,var(--green),var(--cyan))",
  "linear-gradient(90deg,var(--violet),var(--green))",
];

const statusColor: Record<string, string> = {
  "Live":        "badge-green",
  "Case Study":  "badge-violet",
  "Open Source": "badge-cyan",
  "In Progress": "badge-orange",
};

export default function Projects() {
  return (
    <div style={{ minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "4rem 2rem 7rem" }}>

        <div style={{ marginBottom: "5rem" }}>
          <p className="section-label">Portfolio</p>
          <h1 className="font-display" style={{ fontSize: "clamp(3rem,8vw,6.5rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.9, marginBottom: "1.5rem" }}>
            All<br /><span className="text-gradient">Projects</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: "520px", lineHeight: 1.75 }}>
            A full collection of my work — from production SaaS products to open source experiments.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: "1.5rem" }}>
          {projects.map((p, idx) => (
            <div key={p.id} className="glass-card" style={{ padding: "2rem" }}>
              <div className="card-accent" style={{ background: accentGrads[idx % accentGrads.length] }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", marginTop: "0.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span className="badge badge-violet">{p.category}</span>
                  <span className={`badge ${statusColor[p.status] ?? "badge-cyan"}`}>
                    {p.status === "Live" && <span className="live-dot" style={{ width: 6, height: 6 }} />}
                    {p.status}
                  </span>
                </div>
                <span className="font-mono" style={{ color: "var(--muted)", fontSize: "0.7rem" }}>{p.year}</span>
              </div>

              <h2 className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.01em", marginBottom: "0.75rem" }}>{p.title}</h2>
              <p style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>{p.desc}</p>

              <div style={{ marginBottom: "1.5rem" }}>
                {p.highlights.map(h => (
                  <div key={h} style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.4rem" }}>
                    <span style={{ color: "var(--cyan)", fontSize: "0.55rem" }}>▶</span>
                    <span className="font-mono" style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{h}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: p.url && p.url !== "#" ? "1.25rem" : "0" }}>
                {p.tags.map(t => <span key={t} className="badge badge-cyan" style={{ fontSize: "0.63rem" }}>{t}</span>)}
              </div>

              {p.url && p.url !== "#" && (
                <a href={p.url} target="_blank" rel="noopener noreferrer"
                  className="font-mono"
                  style={{ color: "var(--cyan)", fontSize: "0.75rem", letterSpacing: "0.08em", textDecoration: "none" }}>
                  View Project ↗
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}