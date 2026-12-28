export default function About() {
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">01 // About Me</span>
          <h2 className="section-title">Career Objective &amp; Profile</h2>
          <p className="section-subtitle">
            Combining Full Stack Python Development with a strong foundation in Electrical &amp; Electronics Engineering.
          </p>
        </div>

        <div className="about-grid">
          <div className="glass-card about-photo-card">
            <img
              src="/assets/images/profile.png"
              alt="Portrait of Muhammed Anas Hakkeem"
            />
          </div>

          <div className="about-body">
            <p>
              Motivated and detail-oriented <strong>Full Stack Python Developer</strong> and{" "}
              <strong>Diploma holder in Electrical and Electronics Engineering (EEE)</strong>{" "}
              seeking an entry-level software development role to contribute technical
              problem-solving, clean code, and teamwork to support organizational growth.
            </p>
            <p>
              With hands-on academic experience in IoT and microcontroller systems (ESP32)
              alongside modern full-stack web technologies—Python, Django/Flask, REST APIs,
              and React JS—I enjoy building reliable, user-friendly applications from
              database to browser.
            </p>

            <div className="about-meta-grid">
              <div className="about-meta-item">
                <span>Role Focus</span>
                <strong>Full Stack Python Developer</strong>
              </div>
              <div className="about-meta-item">
                <span>Qualification</span>
                <strong>Diploma in EEE (2026)</strong>
              </div>
              <div className="about-meta-item">
                <span>Languages Known</span>
                <strong>Malayalam, English, Tamil</strong>
              </div>
              <div className="about-meta-item">
                <span>Location</span>
                <strong>Palakkad, Kerala, India</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
