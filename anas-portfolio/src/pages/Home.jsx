import { Mail } from "lucide-react";
import Hero from "../components/Hero";
import About from "../components/About";
import Education from "../components/Education";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Portfolio from "../components/Portfolio";

export default function Home({ onOpenContact }) {
  return (
    <main>
      <Hero onOpenContact={onOpenContact} />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Portfolio />

      {/* Section 9: Contact Me (Privacy-Protected Trigger) */}
      <section className="section" id="contact">
        <div className="container">
          <div className="glass-card contact-cta-box">
            <span className="section-kicker">06 // Get In Touch</span>
            <h2>Ready to Collaborate on Your Next Project?</h2>
            <p>
              For privacy, my phone number, WhatsApp, email address, and Instagram are kept
              inside a dedicated contact card. Click below to view and connect directly.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenContact}
            >
              <Mail size={18} />
              Contact Me
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
