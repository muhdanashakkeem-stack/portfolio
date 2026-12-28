import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import ContactModal from "./components/ContactModal";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function PortfolioPage({ onOpenContact }) {
  return (
    <main style={{ paddingTop: "88px" }}>
      <div className="container" style={{ paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <Link to="/" className="btn btn-outline btn-sm">
          <ArrowLeft size={16} />
          Back to Full Resume
        </Link>
        <button type="button" className="btn btn-primary btn-sm" onClick={onOpenContact}>
          <Mail size={16} />
          Contact Me
        </button>
      </div>
      <Portfolio />
    </main>
  );
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <BrowserRouter>
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <Routes>
        <Route path="/" element={<Home onOpenContact={() => setContactOpen(true)} />} />
        <Route path="/portfolio" element={<PortfolioPage onOpenContact={() => setContactOpen(true)} />} />
        <Route path="*" element={<Home onOpenContact={() => setContactOpen(true)} />} />
      </Routes>
      <Footer onOpenContact={() => setContactOpen(true)} />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </BrowserRouter>
  );
}
