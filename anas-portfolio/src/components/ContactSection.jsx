import { Phone, MessageCircle } from "lucide-react";
import ContactButton from "@/components/ContactButton";

const PHONE_DISPLAY = "+91 7736023972";
const PHONE_HREF = "tel:+917736023972";
const WHATSAPP_HREF = "https://wa.me/917736023972";

export default function ContactSection() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="glass-card contact-cta-box">
          <span className="section-kicker">06 // Get In Touch</span>
          <h2>Ready to Collaborate on Your Next Project?</h2>
          <p>
            Reach out directly for Full Stack Python Development, web projects, or collaboration opportunities.
          </p>

          <a
            href={PHONE_HREF}
            className="hero-qual-pill"
            aria-label={`Phone number ${PHONE_DISPLAY}`}
            style={{ marginBottom: 4, fontSize: "0.96rem", padding: "9px 20px" }}
          >
            <Phone size={16} />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <div className="hero-cta-group" style={{ marginBottom: 0, justifyContent: "center" }}>
            <ContactButton label="Contact" />
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <MessageCircle size={18} />
              WhatsApp Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
