import { Phone, MessageCircle, Mail } from "lucide-react";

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

export default function ContactSection() {
  return (
    <section className="section" id="contact" aria-label="Contact">
      <div className="container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <a href={CONTACT_LINKS.phoneHref} className="btn btn-primary" style={{ minWidth: "190px" }}>
            <Phone size={18} aria-hidden="true" />
            Call Me
          </a>

          <a
            href={CONTACT_LINKS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ minWidth: "190px" }}
          >
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp Me
          </a>

          <a href={CONTACT_LINKS.emailHref} className="btn btn-primary" style={{ minWidth: "190px" }}>
            <Mail size={18} aria-hidden="true" />
            Send Email
          </a>

          <a
            href={CONTACT_LINKS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ minWidth: "190px" }}
          >
            <InstagramIcon />
            Visit Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
