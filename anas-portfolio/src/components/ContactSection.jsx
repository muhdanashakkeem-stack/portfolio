import ContactButton from "@/components/ContactButton";

export default function ContactSection() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="glass-card contact-cta-box">
          <span className="section-kicker">06 // Get In Touch</span>
          <h2>Ready to Collaborate on Your Next Project?</h2>
          <p>
            For privacy, my phone number, WhatsApp, email address, and Instagram are kept
            inside a dedicated contact card. Click below to view and connect directly.
          </p>
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
