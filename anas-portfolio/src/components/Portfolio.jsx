"use client";

import { useState, useEffect } from "react";
import { ExternalLink, X } from "lucide-react";

const PORTFOLIO_PROJECTS = [
  {
    id: "python-task-api",
    title: "TaskFlow — Full Stack Python & Django Platform",
    category: "Full Stack Python",
    image: "/assets/images/proj-python.jpg",
    description:
      "Full-stack task and team workflow web application powered by Python, Django REST Framework, PostgreSQL, and a responsive dark dashboard.",
    details:
      "Structured with clean REST API endpoints, database models, authentication flows, and a responsive frontend dashboard built for managing team tasks and project progress.",
    tech: ["Python", "Django", "REST API", "PostgreSQL"],
    github: "https://github.com/muhdanashakkeem-stack",
  },
  {
    id: "react-analytics-ui",
    title: "PulseBoard — Next.js & React Developer Dashboard",
    category: "React JS",
    image: "/assets/images/proj-react.jpg",
    description:
      "Modern Next.js App Router and React JS application featuring reusable UI components, client/server rendering, and responsive layouts.",
    details:
      "Built using Next.js App Router architecture, modular reusable components, clean client-side interactivity, and responsive grid layouts for desktop, tablet, and mobile.",
    tech: ["Next.js", "React JS", "JavaScript", "CSS3"],
    github: "https://github.com/muhdanashakkeem-stack",
  },
  {
    id: "web-commerce-hub",
    title: "NovaStore — Responsive Web Storefront",
    category: "Web Development",
    image: "/assets/images/proj-web.jpg",
    description:
      "Clean, SEO-friendly e-commerce web application built with semantic HTML5, modern CSS Grid/Flexbox, and Python Flask backend integration.",
    details:
      "Designed around semantic markup, fast-loading responsive product cards, mobile-first spacing, and lightweight Flask routing ready for backend catalog integration.",
    tech: ["HTML5", "CSS3", "JavaScript", "Flask"],
    github: "https://github.com/muhdanashakkeem-stack",
  },
  {
    id: "glass-ui-graphics",
    title: "GlassUI — Graphics & UI/UX Design System",
    category: "UI/UX & Graphics",
    image: "/assets/images/proj-design.jpg",
    description:
      "Dark glassmorphism UI kit, brand identity graphics, typography scale, and interactive Figma prototypes crafted for modern web apps.",
    details:
      "Combines frosted glass surfaces, high-contrast orange accents, vector brand marks, and accessible UX flows from wireframe to production handoff.",
    tech: ["Figma", "Glass UI", "Photoshop", "Illustrator"],
    github: "https://github.com/muhdanashakkeem-stack",
  },
];

const CATEGORIES = ["All", "Full Stack Python", "React JS", "Web Development", "UI/UX & Graphics"];

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section className="section section-alt" id="portfolio">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">05 // Portfolio Showcase</span>
          <h2 className="section-title">Featured Development Projects</h2>
          <p className="section-subtitle">
            Sample showcase projects across Full Stack Python, Next.js / React JS, and modern Web Development (links use placeholders where not yet published).
          </p>
        </div>

        <div className="portfolio-filters" role="tablist" aria-label="Filter portfolio projects">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map((project) => (
            <article key={project.id} className="glass-card portfolio-card">
              <div className="portfolio-thumb">
                <img src={project.image} alt={project.title} />
                <span className="portfolio-badge">{project.category}</span>
              </div>

              <div className="portfolio-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="skill-tags">
                  {project.tech.map((t) => (
                    <span key={t} className="skill-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="portfolio-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <GitHubIcon />
                    GitHub
                  </a>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="projectModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-card" style={{ width: "min(620px, 100%)", padding: 0, overflow: "hidden" }}>
            <div style={{ position: "relative" }}>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }}
              />
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                style={{ position: "absolute", top: 14, right: 14, background: "rgba(18, 18, 18, 0.85)" }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: "24px" }}>
              <span className="section-kicker" style={{ marginBottom: 6 }}>{selectedProject.category}</span>
              <h3 id="projectModalTitle" style={{ fontSize: "1.3rem", marginBottom: 10 }}>
                {selectedProject.title}
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem", marginBottom: 12 }}>
                {selectedProject.description}
              </p>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: 18 }}>
                {selectedProject.details}
              </p>
              <div className="skill-tags" style={{ marginBottom: 20 }}>
                {selectedProject.tech.map((t) => (
                  <span key={t} className="skill-tag highlight">
                    {t}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "space-between", alignItems: "center" }}>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <GitHubIcon />
                  View on GitHub
                </a>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setSelectedProject(null)}
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
