"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { personal } from "@/data/content";

const links = [
  { href: "/",         label: "Home"     },
  { href: "/about",    label: "About"    },
  { href: "/projects", label: "Projects" },
  { href: "/contact",  label: "Contact"  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <Link href="/" className="nav-logo">
        {personal.initials}<span>.</span>
      </Link>
      <div className="nav-links">
        {links.map(l => (
          <Link key={l.href} href={l.href}
            className={`nav-link ${pathname === l.href ? "active" : ""}`}>
            {l.label}
          </Link>
        ))}
        <Link href="/contact" className="nav-cta">Hire Me</Link>
      </div>
    </nav>
  );
}