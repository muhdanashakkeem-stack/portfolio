"use client";

import { useEffect } from "react";
import { X, Phone, MessageCircle, Mail, ShieldCheck } from "lucide-react";

const PRIVATE_CONTACT = {
  phoneDisplay: "+91 7736023972",
  phoneHref: "tel:+917736023972",
  whatsappDisplay: "+91 7736023972",
  whatsappHref: "https://wa.me/917736023972",
  emailDisplay: "muhdanashakkeem@gmail.com",
  emailHref: "mailto:muhdanashakkeem@gmail.com",
  instagramDisplay: "@__muhammedanas",
  instagramHref: "https://instagram.com/__muhammedanas",
};

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
      aria-labelledby="contactModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-top">
          <div>
            <h3 id="contactModalTitle">Contact Muhammed Anas Hakkeem</h3>
            <p>
              <ShieldCheck size={14} style={{ verticalAlign: "middle", marginRight: 6, color: "#ff7000" }} />
              Choose your preferred channel to connect directly.
            </p>
          </div>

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
          <div className="contact-row">
            <div className="contact-row-info">
              <div className="contact-row-icon">
                <Phone size={18} />
              </div>
              <div>
                <span className="contact-row-label">Phone Number</span>
                <span className="contact-row-value">{PRIVATE_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <a href={PRIVATE_CONTACT.phoneHref} className="btn btn-primary btn-sm">
              Call Now
            </a>
          </div>

          <div className="contact-row">
            <div className="contact-row-info">
              <div className="contact-row-icon">
                <MessageCircle size={18} />
              </div>
              <div>
                <span className="contact-row-label">WhatsApp</span>
                <span className="contact-row-value">{PRIVATE_CONTACT.whatsappDisplay}</span>
              </div>
            </div>
            <a
              href={PRIVATE_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              WhatsApp Me
            </a>
          </div>

          <div className="contact-row">
            <div className="contact-row-info">
              <div className="contact-row-icon">
                <Mail size={18} />
              </div>
              <div>
                <span className="contact-row-label">Email Address</span>
                <span className="contact-row-value">{PRIVATE_CONTACT.emailDisplay}</span>
              </div>
            </div>
            <a href={PRIVATE_CONTACT.emailHref} className="btn btn-primary btn-sm">
              Send Email
            </a>
          </div>

          <div className="contact-row">
            <div className="contact-row-info">
              <div className="contact-row-icon">
                <InstagramIcon />
              </div>
              <div>
                <span className="contact-row-label">Instagram</span>
                <span className="contact-row-value">{PRIVATE_CONTACT.instagramDisplay}</span>
              </div>
            </div>
            <a
              href={PRIVATE_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              Visit Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
