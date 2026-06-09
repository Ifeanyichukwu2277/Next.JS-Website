"use client";
import { personal, socials } from "@/data/content";

export default function ContactClient() {
  return (
    <div style={{ minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "4rem 2rem 7rem" }}>

        <div style={{ marginBottom: "5rem" }}>
          <p className="section-label">Contact</p>
          <h1 className="font-display" style={{ fontSize: "clamp(3rem,8vw,6.5rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.9, marginBottom: "1.5rem" }}>
            Let&apos;s<br /><span className="text-gradient">Talk</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: "480px", lineHeight: 1.75 }}>
            Have a project in mind? Want to collaborate? Or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "3rem", alignItems: "start" }}>

          {/* Info column */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "3rem" }}>
              {[
                { label: "Email",    value: personal.email,        href: `mailto:${personal.email}`, icon: "✉" },
                { label: "Location", value: personal.location,     href: "#",                        icon: "📍" },
                { label: "Status",   value: personal.locationNote, href: "#",                        icon: "🌐" },
              ].map(c => (
                <a key={c.label} href={c.href} className="glass-card"
                  style={{ padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", gap: "1rem", textDecoration: "none" }}>
                  <div style={{ width: 40, height: 40, background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.15)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>
                    {c.icon}
                  </div>
                  <div>
                    <p className="font-mono" style={{ color: "var(--muted)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.2rem" }}>{c.label}</p>
                    <p style={{ color: "var(--text)", fontSize: "0.9rem", fontWeight: 500 }}>{c.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <p className="font-mono" style={{ color: "var(--muted)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              Find me on
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {socials.map((s, i) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 1.25rem", background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "10px", textDecoration: "none", transition: "all 0.25s" }}>
                  <div>
                    <p className="font-mono" style={{ color: ["var(--cyan)","var(--violet)","var(--pink)"][i % 3], fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.15rem" }}>{s.label}</p>
                    <p style={{ color: "var(--text)", fontSize: "0.88rem", fontWeight: 500 }}>{s.handle}</p>
                  </div>
                  <span style={{ color: "var(--muted)" }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Form column */}
          <div className="glass-card" style={{ padding: "2.5rem" }}>
            <div className="card-accent" style={{ background: "linear-gradient(90deg,var(--cyan),var(--violet),var(--pink))" }} />
            <h2 className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.5rem", marginTop: "0.5rem" }}>Send a Message</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "2rem" }}>I usually reply within 24 hours.</p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {[
                  { label: "First Name", name: "fname", placeholder: "Jane"  },
                  { label: "Last Name",  name: "lname", placeholder: "Smith" },
                ].map(f => (
                  <div key={f.name}>
                    <label className="font-mono" style={{ display: "block", color: "var(--muted)", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{f.label}</label>
                    <input className="input-field" type="text" name={f.name} placeholder={f.placeholder} />
                  </div>
                ))}
              </div>

              {[
                { label: "Email Address", name: "email",   type: "email", placeholder: "jane@example.com" },
                { label: "Subject",       name: "subject", type: "text",  placeholder: "Project Inquiry"  },
              ].map(f => (
                <div key={f.name}>
                  <label className="font-mono" style={{ display: "block", color: "var(--muted)", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{f.label}</label>
                  <input className="input-field" type={f.type} name={f.name} placeholder={f.placeholder} />
                </div>
              ))}

              <div>
                <label className="font-mono" style={{ display: "block", color: "var(--muted)", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Message</label>
                <textarea className="input-field" name="message" rows={5}
                  placeholder="Tell me about your project, timeline, and budget..."
                  style={{ resize: "vertical" }} />
              </div>

              <button type="button" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                <span>Send Message</span><span>🚀</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}