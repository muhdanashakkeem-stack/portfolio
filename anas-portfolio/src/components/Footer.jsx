"use client";

import Link from "next/link";

export default function Footer({ onOpenContact }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          &copy; {new Date().getFullYear()} <strong>Muhammed Anas Hakkeem</strong> · Full Stack Python Developer
        </p>

        <div className="footer-links">
          <Link href="/#home">Home</Link>
          <Link href="/#about">About</Link>
          <Link href="/#education">Education</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/portfolio">Portfolio</Link>
          <button type="button" onClick={onOpenContact} style={{ color: "#ff7000", fontWeight: 700 }}>
            Contact Me
          </button>
        </div>
      </div>
    </footer>
  );
}
