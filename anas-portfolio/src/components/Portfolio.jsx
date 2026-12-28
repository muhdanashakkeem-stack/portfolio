import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const PORTFOLIO_PROJECTS = [
  {
    id: "python-task-api",
    title: "TaskFlow — Full Stack Python & Django Platform",
    category: "Full Stack Python",
    image: "/assets/images/proj-python.jpg",
    description:
      "Full-stack task and team workflow web application powered by Python, Django REST Framework, PostgreSQL, and a responsive dark dashboard.",
    tech: ["Python", "Django", "REST API", "PostgreSQL"],
    github: "https://github.com/muhdanashakkeem-stack",
    demo: "#portfolio",
  },
  {
    id: "react-analytics-ui",
    title: "PulseBoard — React JS Developer Dashboard",
    category: "React JS",
    image: "/assets/images/proj-react.jpg",
    description:
      "Modern React JS single-page application featuring reusable UI components, client-side routing, state management, and responsive layouts.",
    tech: ["React JS", "React Router", "JavaScript", "CSS3"],
    github: "https://github.com/muhdanashakkeem-stack",
    demo: "#portfolio",
  },
  {
    id: "web-commerce-hub",
    title: "NovaStore — Responsive Web Storefront",
    category: "Web Development",
    image: "/assets/images/proj-web.jpg",
    description:
      "Clean, SEO-friendly e-commerce web application built with semantic HTML5, modern CSS Grid/Flexbox, and Python Flask backend integration.",
    tech: ["HTML5", "CSS3", "JavaScript", "Flask"],
    github: "https://github.com/muhdanashakkeem-stack",
    demo: "#portfolio",
  },
];

const CATEGORIES = ["All", "Full Stack Python", "React JS", "Web Development"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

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
            Sample showcase projects across Full Stack Python, React JS, and modern Web Development (links use placeholders where not yet published).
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
                    <Github size={15} />
                    GitHub
                  </a>
                  <a href={project.demo} className="btn btn-primary btn-sm">
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
