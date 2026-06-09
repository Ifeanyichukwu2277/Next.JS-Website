// ============================================================
//  EDIT THIS FILE ONLY — everything else reads from here
// ============================================================

export const personal = {
  firstName:    "Ifeanyichukwu",
  lastName:     "Joshua",
  initials:     "IJ",
  role:         "Full-Stack Developer",
  tagline:      "I build fast, thoughtful digital products — from pixel-perfect interfaces to robust backend systems. Currently open to new opportunities.",
  email:        "Ifeanyichukwujoshuac11@gmail.com",
  location:     "Lagos, Nigeria",
  locationNote: "Open to remote worldwide",
  available:    true,
};

export const stats = [
  { number: "4+",  label: "Years Exp."    },
  { number: "30+", label: "Projects Done" },
  { number: "15+", label: "Happy Clients" },
];

export const skills = [
  "Next.js", "React", "TypeScript", "Node.js",
  "PostgreSQL", "Tailwind CSS", "GraphQL", "Docker", "AWS", "Figma",
];

export const about = {
  bio: [
    "I'm a full-stack developer with 4+ years of experience building products that sit at the intersection of design and engineering. I care deeply about the details — from database query performance to pixel-perfect UI transitions.",
    "My background spans from founding-stage startups to mid-sized agencies, which means I'm comfortable wearing many hats: architecting systems, writing tests, reviewing PRs, or designing in Figma.",
    "When I'm not coding, I'm usually reading about distributed systems, experimenting with generative art, or playing chess online.",
  ],
  techStack: {
    "Frontend":       ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    "Backend":        ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"],
    "DevOps & Tools": ["Docker", "AWS", "Vercel", "GitHub Actions", "Figma"],
  },
  timeline: [
    { year: "2024", role: "Senior Full-Stack Dev", company: "Stealth Startup", desc: "Leading product engineering for a B2B SaaS platform with 10k+ users."                      },
    { year: "2022", role: "Full-Stack Engineer",   company: "NovaTech Labs",   desc: "Built and scaled microservices architecture, improved API performance by 60%."              },
    { year: "2020", role: "Frontend Developer",    company: "Pixel & Co.",     desc: "Delivered 12+ client projects ranging from e-commerce to data dashboards."                  },
    { year: "2019", role: "BSc Computer Science",  company: "Univ. of Lagos",  desc: "Graduated with First Class Honours. Thesis on distributed systems."                         },
  ],
};

export const projects = [
  {
    id: 1, featured: true,
    title: "Meridian Dashboard", category: "Web App", year: "2024", status: "Live" as const,
    desc: "Real-time analytics dashboard with interactive data visualizations, role-based access control, automated PDF reporting, and WebSocket-powered live updates.",
    tags: ["Next.js", "D3.js", "PostgreSQL", "WebSockets", "Prisma"],
    highlights: ["50k+ monthly active users", "Sub-100ms query response", "Multi-tenant architecture"],
    color: "#22d3ee", url: "#",
  },
  {
    id: 2, featured: true,
    title: "Folio CMS", category: "SaaS Product", year: "2024", status: "Live" as const,
    desc: "Headless CMS with a drag-and-drop block editor, multi-tenant support, REST & GraphQL APIs, localization, and a Markdown-powered blog engine.",
    tags: ["React", "Node.js", "MongoDB", "GraphQL", "S3"],
    highlights: ["API-first architecture", "15 language support", "Plugin marketplace"],
    color: "#a78bfa", url: "#",
  },
  {
    id: 3, featured: true,
    title: "Pulse Commerce", category: "E-commerce", year: "2023", status: "Live" as const,
    desc: "High-performance e-commerce platform with optimistic UI, edge-cached product pages, Stripe subscriptions, and a custom inventory management system.",
    tags: ["Next.js", "Stripe", "Redis", "Algolia", "Cloudflare"],
    highlights: ["50k daily users", "99.98% uptime SLA", "0.8s avg page load"],
    color: "#f472b6", url: "#",
  },
  {
    id: 4, featured: false,
    title: "ThreadWeave", category: "Mobile App", year: "2023", status: "Case Study" as const,
    desc: "Social platform for long-form content creators with AI-assisted drafting, nested threads, and a revenue-sharing model for writers.",
    tags: ["React Native", "Python", "OpenAI", "Firebase"],
    highlights: ["5k beta users", "AI writing assistant", "Monetization tools"],
    color: "#4ade80", url: "#",
  },
  {
    id: 5, featured: false,
    title: "DevOps Monitor", category: "Internal Tool", year: "2022", status: "Open Source" as const,
    desc: "Self-hosted infrastructure monitoring tool with custom alert rules, Slack/email notifications, and a terminal-inspired UI.",
    tags: ["TypeScript", "Docker", "InfluxDB", "Grafana"],
    highlights: ["GitHub: 800+ stars", "Docker Hub: 5k+ pulls", "CLI + Web UI"],
    color: "#fb923c", url: "#",
  },
  {
    id: 6, featured: false,
    title: "Cartographer", category: "Data Viz", year: "2022", status: "Open Source" as const,
    desc: "Interactive geospatial data visualization library for React with choropleth maps, hexbin aggregation, and CSV/GeoJSON import.",
    tags: ["React", "D3.js", "Mapbox GL", "TypeScript"],
    highlights: ["npm: 12k weekly downloads", "Tree-shakeable", "SSR compatible"],
    color: "#22d3ee", url: "#",
  },
];

export const socials = [
  { label: "GitHub",    handle: "Ifeanyichukwu2277",    url: "https://github.com/Ifeanyichukwu2277"   },
  { label: "LinkedIn",  handle: "Joshua Ifeanyichukwu", url: "https://linkedin.com" },

];