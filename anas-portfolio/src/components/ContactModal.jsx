"use client";

import { useEffect } from "react";
import { X, Phone, MessageCircle, Mail } from "lucide-react";

const CONTACT_LINKS = {
  phoneHref: "tel:+917736023972",
  whatsappHref: "https://wa.me/917736023972",
  emailHref: "mailto:muhdanashakkeem@gmail.com",
  instagramHref: "https://instagram.com/__muhammedanas",
};

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function ContactModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Contact options"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card" style={{ width: "min(360px, 100%)" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "14px" }}>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close contact popup"
          >
            <X size={18} />
          </button>
        </div>

        <div className="contact-list">
          <a href={CONTACT_LINKS.phoneHref} className="btn btn-primary" style={{ width: "100%" }}>
            <Phone size={18} aria-hidden="true" />
            Call Me
          </a>

          <a
            href={CONTACT_LINKS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ width: "100%" }}
          >
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp Me
          </a>

          <a href={CONTACT_LINKS.emailHref} className="btn btn-primary" style={{ width: "100%" }}>
            <Mail size={18} aria-hidden="true" />
            Send Email
          </a>

          <a
            href={CONTACT_LINKS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ width: "100%" }}
          >
            <InstagramIcon />
            Visit Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
