import { Code2, Wrench, Terminal, Palette } from "lucide-react";

const FULL_STACK_SKILLS = [
  "Python",
  "Django / Flask",
  "REST APIs",
  "React JS",
  "Next.js",
  "JavaScript (ES6+)",
  "HTML5 & CSS3",
  "SQL / PostgreSQL",
  "Git & GitHub",
];

const DESIGN_SKILLS = [
  "UI/UX Design",
  "Glass UI Design",
  "Graphics Design",
  "Figma",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Wireframing",
  "Prototyping",
];

const SOFTWARE_SKILLS = ["AutoCAD Electrical", "MATLAB", "VS Code", "ESP32 / IoT"];

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">03 // Technical Skills</span>
          <h2 className="section-title">Technical, Design &amp; Engineering Skills</h2>
          <p className="section-subtitle">
            Full Stack Python development, Graphics &amp; Glass UI/UX Design, and practical electrical and electronics engineering skills.
          </p>
        </div>

        <div className="skills-grid">
          <article className="glass-card skill-card">
            <div className="skill-card-head">
              <div className="skill-icon-box">
                <Code2 size={20} />
              </div>
              <h3>Full Stack Python</h3>
            </div>
            <div className="skill-tags">
              {FULL_STACK_SKILLS.map((skill) => (
                <span key={skill} className="skill-tag highlight">
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="glass-card skill-card">
            <div className="skill-card-head">
              <div className="skill-icon-box">
                <Palette size={20} />
              </div>
              <h3>Graphics &amp; UI/UX Design</h3>
            </div>
            <div className="skill-tags">
              {DESIGN_SKILLS.map((skill) => (
                <span key={skill} className="skill-tag highlight">
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="glass-card skill-card">
            <div className="skill-card-head">
              <div className="skill-icon-box">
                <Wrench size={20} />
              </div>
              <h3>Core EEE &amp; Technical</h3>
            </div>
            <ul className="skill-detail-list">
              <li>
                <strong>Electronics:</strong> Audio amplifier assembling and repairing; basic board repairing
              </li>
              <li>
                <strong>Electrical:</strong> Wiring &amp; circuit troubleshooting
              </li>
              <li>
                <strong>HVAC:</strong> Air conditioner fitting and servicing (basic)
              </li>
            </ul>
          </article>

          <article className="glass-card skill-card">
            <div className="skill-card-head">
              <div className="skill-icon-box">
                <Terminal size={20} />
              </div>
              <h3>Software &amp; Tools</h3>
            </div>
            <div className="skill-tags">
              {SOFTWARE_SKILLS.map((tool) => (
                <span key={tool} className="skill-tag">
                  {tool}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
