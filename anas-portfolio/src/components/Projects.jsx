import { Cpu, Briefcase } from "lucide-react";

export default function Projects() {
  return (
    <section className="section" id="academic-projects">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">04 // Experience &amp; Academic Work</span>
          <h2 className="section-title">Academic Projects &amp; Internships</h2>
          <p className="section-subtitle">
            Verified academic engineering project and industry training from my resume.
          </p>
        </div>

        <div className="resume-two-col">
          {/* Academic Projects */}
          <article className="glass-card resume-panel">
            <h3>
              <Cpu size={21} />
              Academic Projects
            </h3>
            <div className="timeline-list">
              <div className="timeline-item">
                <h4>Automatic Medicine Serve</h4>
                <span className="timeline-meta">Role: Team Member · IoT &amp; Microcontrollers (ESP32)</span>
                <p>
                  A self-movable pill dispenser designed for isolated and bedridden patients
                  (e.g., transplant patients), built using IoT and microcontroller technology
                  (ESP32). Contributed as a team member.
                </p>
              </div>
            </div>
          </article>

          {/* Internships & Training */}
          <article className="glass-card resume-panel" id="internships">
            <h3>
              <Briefcase size={21} />
              Internships &amp; Training
            </h3>
            <div className="timeline-list">
              <div className="timeline-item">
                <h4>Amphix — Data and Communication Wiring</h4>
                <span className="timeline-meta">12 May 2025 – 31 May 2025</span>
                <p>
                  Completed hands-on technical training in structured data and communication
                  wiring systems.
                </p>
              </div>

              <div className="timeline-item">
                <h4>Jamal Sales &amp; Co-operation — Sales Training</h4>
                <span className="timeline-meta">Duration: 3 Months</span>
                <p>
                  Completed 3-month practical training focused on customer communication,
                  product operations, and teamwork.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
