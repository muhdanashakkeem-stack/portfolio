"use client";

import { createContext, useContext, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";

const ContactContext = createContext({
  openContact: () => {},
});

export function useContactModal() {
  return useContext(ContactContext);
}

export default function SiteShell({ children }) {
  const [contactOpen, setContactOpen] = useState(false);

  const openContact = () => setContactOpen(true);
  const closeContact = () => setContactOpen(false);

  return (
    <ContactContext.Provider value={{ openContact }}>
      <Navbar onOpenContact={openContact} />
      {children}
      <Footer onOpenContact={openContact} />
      <ContactModal isOpen={contactOpen} onClose={closeContact} />
    </ContactContext.Provider>
  );
}
