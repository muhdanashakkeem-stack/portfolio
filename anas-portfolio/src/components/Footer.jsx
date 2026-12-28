export default function Footer({ onOpenContact }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          &copy; {new Date().getFullYear()} <strong>Muhammed Anas Hakkeem</strong> · Full Stack Python Developer
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#portfolio">Portfolio</a>
          <button type="button" onClick={onOpenContact} style={{ color: "#ff7000", fontWeight: 700 }}>
            Contact Me
          </button>
        </div>
      </div>
    </footer>
  );
}
