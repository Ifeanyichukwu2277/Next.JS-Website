import { personal, about } from "@/data/content";
import Image from "next/image";


export const metadata = { title: `About — ${personal.firstName} ${personal.lastName}` };

export default function About() {
  return (
    <div style={{ minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "4rem 2rem 7rem" }}>

        <div style={{ marginBottom: "5rem" }}>
          <p className="section-label">Who I Am</p>
          <h1 className="font-display" style={{ fontSize: "clamp(3rem,8vw,6.5rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.9, marginBottom: "2rem" }}>
            About<br /><span className="text-gradient">Me</span>
          </h1>
          <div style={{ width: "60px", height: "3px", background: "linear-gradient(90deg,var(--cyan),var(--violet))", borderRadius: "2px" }} />
        </div>

        {/* Bio + photo */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "5rem", marginBottom: "6rem", alignItems: "start" }}>
          <div>
            {about.bio.map((para, i) => (
              <p key={i} style={{ color: i === 0 ? "var(--text)" : "var(--muted)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "1.5rem" }}>
                {para}
              </p>
            ))}
            <div style={{ display: "flex", gap: "1rem", marginTop: "2.5rem", flexWrap: "wrap" }}>
              <a href={`mailto:${personal.email}`} className="btn-primary">
                <span>Email Me</span><span>✉</span>
              </a>
              <a href="#" className="btn-outline">Download CV</a>
            </div>
          </div>

          <div className="glass-card" style={{ padding: "2rem", textAlign: "center" }}>
            <div style={{ width: "100%", aspectRatio: "1", background: "linear-gradient(135deg,rgba(34,211,238,0.1),rgba(167,139,250,0.1))", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", border: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 30%,rgba(34,211,238,0.15),transparent 60%)" }} />
                              
                <Image
                  src="/photo.jpg"
                  alt={`${personal.firstName} ${personal.lastName}`}
                  width={400}
                  height={400}
                  style={{ objectFit: "cover", width: "100%", height: "100%", borderRadius: "12px" }}
                />
              
            </div>
            <h3 className="font-display" style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.25rem" }}>
              {personal.firstName} {personal.lastName}
            </h3>
            <p className="font-mono" style={{ color: "var(--cyan)", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>
              {personal.role}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
              <span className="live-dot" />
              <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>{personal.location}</span>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div style={{ marginBottom: "6rem" }}>
          <p className="section-label">Skills & Stack</p>
          <h2 className="font-display" style={{ fontSize: "2.5rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "2.5rem" }}>
            What I <span className="text-gradient">Work With</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.25rem" }}>
            {Object.entries(about.techStack).map(([cat, items], idx) => (
              <div key={cat} className="glass-card" style={{ padding: "2rem" }}>
                <div className="card-accent" style={{ background: idx === 0 ? "linear-gradient(90deg,var(--cyan),var(--violet))" : idx === 1 ? "linear-gradient(90deg,var(--violet),var(--pink))" : "linear-gradient(90deg,var(--pink),var(--orange))" }} />
                <p className="font-mono" style={{ color: ["var(--cyan)","var(--violet)","var(--pink)"][idx], fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.25rem", marginTop: "0.5rem" }}>
                  {cat}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {items.map(item => (
                    <span key={item} className={["badge-cyan","badge-violet","badge-pink"][idx] + " badge"}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <p className="section-label">Journey</p>
          <h2 className="font-display" style={{ fontSize: "2.5rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "3rem" }}>
            My <span className="text-gradient">Timeline</span>
          </h2>
          <div style={{ position: "relative", paddingLeft: "2.5rem" }}>
            <div className="timeline-line" />
            {about.timeline.map((item, i) => (
              <div key={i} style={{ position: "relative", marginBottom: "2rem" }}>
                <div className="timeline-dot" style={{ top: "1.25rem", background: i === 0 ? "var(--cyan)" : "var(--violet)", boxShadow: `0 0 12px ${i === 0 ? "var(--cyan)" : "var(--violet)"}` }} />
                <div className="glass-card" style={{ padding: "1.75rem", marginLeft: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div>
                      <h3 className="font-display" style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.2rem" }}>{item.role}</h3>
                      <p className="font-mono" style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{item.company}</p>
                    </div>
                    <span className="badge badge-cyan">{item.year}</span>
                  </div>
                  <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}