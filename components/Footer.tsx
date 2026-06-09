import Link from "next/link";
import { personal, socials } from "@/data/content";

export default function Footer() {
  return (
    <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "4rem 0 2rem", position: "relative", zIndex: 2 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>

          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>
              {personal.initials}<span style={{ color: "var(--cyan)" }}>.</span>
            </div>
            <p style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.7, maxWidth: "240px" }}>
              {personal.role} crafting digital experiences that matter.
            </p>
          </div>

          <div>
            <p className="font-mono" style={{ color: "var(--cyan)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Navigation
            </p>
            {[
              { href: "/",         label: "Home"     },
              { href: "/about",    label: "About"    },
              { href: "/projects", label: "Projects" },
              { href: "/contact",  label: "Contact"  },
            ].map(l => (
              <div key={l.href} style={{ marginBottom: "0.5rem" }}>
                <Link href={l.href} className="footer-link">{l.label}</Link>
              </div>
            ))}
          </div>

          <div>
            <p className="font-mono" style={{ color: "var(--cyan)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Connect
            </p>
            {socials.map(s => (
              <div key={s.label} style={{ marginBottom: "0.5rem" }}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="footer-link">
                  {s.label} — {s.handle}
                </a>
              </div>
            ))}
            <div style={{ marginTop: "0.5rem" }}>
              <a href={`mailto:${personal.email}`} className="footer-link">{personal.email}</a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p className="font-mono" style={{ color: "var(--muted)", fontSize: "0.75rem" }}>
            © {new Date().getFullYear()} {personal.firstName} {personal.lastName}. All rights reserved.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span className="live-dot" />
            <span className="font-mono" style={{ color: "var(--muted)", fontSize: "0.72rem" }}>Available for work</span>
          </div>
        </div>
      </div>
    </footer>
  );
}