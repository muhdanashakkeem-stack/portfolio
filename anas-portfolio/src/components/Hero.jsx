"use client";

import Link from "next/link";
import { ArrowRight, FolderGit2, Mail, Cpu } from "lucide-react";
import { useContactModal } from "@/components/SiteShell";

export default function Hero() {
  const { openContact } = useContactModal();

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-eyebrow">&gt;_ Hello, I&apos;m</span>
          <h1 className="hero-name">Muhammed Anas Hakkeem</h1>
          <p className="hero-designation">Full Stack Python Developer</p>

          <div className="hero-qual-pill">
            <Cpu size={15} />
            <span>Diploma in Electrical and Electronics Engineering (EEE)</span>
          </div>

          <p className="hero-summary">
            Motivated Full Stack Python Developer and EEE Diploma graduate passionate
            about building scalable Python web backends, responsive React &amp; Next.js
            interfaces, and practical engineering solutions that bridge software and hardware.
          </p>

          <div className="hero-cta-group">
            <Link href="/portfolio" className="btn btn-primary">
              <FolderGit2 size={18} />
              Portfolio
              <ArrowRight size={17} />
            </Link>
            <button
              type="button"
              className="btn btn-outline"
              onClick={openContact}
            >
              <Mail size={18} />
              Contact Me
            </button>
          </div>

          <div className="stats-card" aria-label="Profile Highlights">
            <div className="stat-item">
              <span className="stat-number">2026</span>
              <span className="stat-label">Diploma (EEE)</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Python</span>
              <span className="stat-label">Full Stack Dev</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2+</span>
              <span className="stat-label">Internships &amp; IoT</span>
            </div>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-ring">
            <div className="hero-photo-inner">
              <img
                src="/assets/images/profile.png"
                alt="Muhammed Anas Hakkeem — Full Stack Python Developer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
