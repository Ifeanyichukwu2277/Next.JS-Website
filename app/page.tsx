import Link from "next/link";
import { personal, stats, skills, projects } from "@/data/content";
import Image from "next/image";
const marqueeSkills = [...skills, ...skills, ...skills];
const featured = projects.filter(p => p.featured).slice(0, 3);

export default function Home() {
  return (
    <>
    {/* ── HERO ─────────────────────────────────────── */}
<section
  style={{
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "4rem",
    padding: "8rem 2rem 4rem",
    maxWidth: "1200px",
    margin: "0 auto",
  }}
>
  {/* Left Side */}
  <div style={{ flex: 1 }}>
    {personal.available && (
      <div className="animate-fade-up d1" style={{ marginBottom: "2rem" }}>
        <span className="badge badge-green">
          <span className="live-dot" style={{ width: 6, height: 6 }} />
          Available for hire
        </span>
      </div>
    )}

    <div className="animate-fade-up d2">
      <h1
        className="font-display"
        style={{
          fontSize: "clamp(3.5rem,9vw,8rem)",
          fontWeight: 800,
          lineHeight: 0.95,
          letterSpacing: "-0.03em",
          marginBottom: "1.5rem",
        }}
      >
        <span style={{ color: "var(--text)", display: "block" }}>
          {personal.firstName}
        </span>
        <span className="text-gradient" style={{ display: "block" }}>
          {personal.lastName}
        </span>
      </h1>
    </div>

    <div
      className="animate-fade-up d3"
      style={{ maxWidth: "560px", marginBottom: "3rem" }}
    >
      <p
        className="font-mono"
        style={{
          color: "var(--cyan)",
          fontSize: "0.85rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}
      >
        {personal.role}
      </p>

      <p
        style={{
          color: "var(--muted)",
          fontSize: "1.05rem",
          lineHeight: 1.75,
        }}
      >
        {personal.tagline}
      </p>
    </div>

    <div
      className="animate-fade-up d4"
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        marginBottom: "5rem",
      }}
    >
      <Link href="/projects" className="btn-primary">
        <span>View My Work</span>
        <span>→</span>
      </Link>

      <Link href="/contact" className="btn-outline">
        Let&apos;s Talk
      </Link>
    </div>

    <div
      className="animate-fade-up d5"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "1px",
        maxWidth: "560px",
      }}
    >
      {stats.map((s, i) => (
        <div
          key={s.label}
          style={{
            padding: "1.5rem",
            background:
              i === 0
                ? "rgba(34,211,238,0.05)"
                : i === 1
                ? "rgba(167,139,250,0.05)"
                : "rgba(244,114,182,0.05)",
            border: "1px solid var(--border)",
            borderRadius:
              i === 0 ? "12px 0 0 12px" : i === 2 ? "0 12px 12px 0" : "0",
            textAlign: "center",
          }}
        >
          <div className="number-gradient" style={{ fontSize: "2.2rem" }}>
            {s.number}
          </div>

          <div
            className="font-mono"
            style={{
              color: "var(--muted)",
              fontSize: "0.65rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginTop: "0.25rem",
            }}
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Right Side Photo */}
  <div
    style={{
      width: "380px",
      height: "460px",
      overflow: "hidden",
      borderRadius: "24px",
      border: "1px solid var(--border)",
      flexShrink: 0,
    }}
  >
    <Image
      src="/photo.jpg"
      alt={`${personal.firstName} ${personal.lastName}`}
      width={380}
      height={460}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>
</section>

      {/* ── MARQUEE ───────────────────────────────────── */}
      <div style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "1.25rem 0", overflow: "hidden", background: "rgba(34,211,238,0.02)" }}>
        <div className="marquee-track">
          {marqueeSkills.map((s, i) => (
            <span key={i} className="font-mono" style={{
              padding: "0 2.5rem", fontSize: "0.78rem", letterSpacing: "0.12em",
              textTransform: "uppercase", whiteSpace: "nowrap",
              color: i % 3 === 0 ? "var(--cyan)" : i % 3 === 1 ? "var(--violet)" : "var(--muted)",
            }}>
              {s} <span style={{ marginLeft: "2.5rem", opacity: 0.3 }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURED PROJECTS ─────────────────────────── */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "7rem 2rem" }}>
        <div style={{ marginBottom: "3.5rem" }}>
          <p className="section-label">Selected Work</p>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "1rem" }}>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <Link href="/projects" className="btn-outline" style={{ padding: "0.6rem 1.25rem", fontSize: "0.8rem", whiteSpace: "nowrap" }}>
              All Projects →
            </Link>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "1.5rem" }}>
          {featured.map((p, idx) => (
            <div key={p.id} className="glass-card" style={{ padding: "2rem" }}>
              <div className="card-accent" style={{ background: idx === 0 ? "linear-gradient(90deg,var(--cyan),var(--violet))" : idx === 1 ? "linear-gradient(90deg,var(--violet),var(--pink))" : "linear-gradient(90deg,var(--pink),var(--orange))" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1.5rem", marginTop: "0.5rem" }}>
                <span className={`badge ${["badge-cyan","badge-violet","badge-pink"][idx]}`}>{p.category}</span>
                <span className="font-mono" style={{ color: "var(--muted)", fontSize: "0.7rem" }}>{p.year}</span>
              </div>
              <h3 className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>{p.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {p.tags.slice(0, 4).map(t => (
                  <span key={t} className="badge badge-cyan" style={{ fontSize: "0.63rem" }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section style={{ background: "linear-gradient(135deg,rgba(34,211,238,0.06),rgba(167,139,250,0.06),rgba(244,114,182,0.06))", border: "1px solid var(--border)", margin: "0 2rem 7rem", borderRadius: "24px", padding: "5rem 3rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-60px", left: "10%", width: "300px", height: "300px", background: "rgba(34,211,238,0.06)", borderRadius: "50%", filter: "blur(60px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-60px", right: "10%", width: "300px", height: "300px", background: "rgba(167,139,250,0.06)", borderRadius: "50%", filter: "blur(60px)", pointerEvents: "none" }} />
        <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>Open to Opportunities</p>
        <h2 className="font-display" style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "1.25rem", position: "relative" }}>
          Ready to build something<br /><span className="text-gradient">extraordinary?</span>
        </h2>
        <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.7, position: "relative" }}>
          Whether it&apos;s a startup, a product, or a wild idea — I&apos;m here for it.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
          <Link href="/contact" className="btn-primary"><span>Start a Project</span><span>🚀</span></Link>
          <Link href="/about"   className="btn-outline">Learn About Me</Link>
        </div>
      </section>
    </>
  );
}