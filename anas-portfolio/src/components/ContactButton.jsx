"use client";

import { Mail } from "lucide-react";
import { useContactModal } from "@/components/SiteShell";

export default function ContactButton({ size = "md", variant = "primary", label = "Contact Me" }) {
  const { openContact } = useContactModal();
  const sizeClass = size === "sm" ? "btn-sm" : "";
  const variantClass = variant === "outline" ? "btn-outline" : "btn-primary";

  return (
    <button type="button" className={`btn ${variantClass} ${sizeClass}`.trim()} onClick={openContact}>
      <Mail size={size === "sm" ? 16 : 18} />
      {label}
    </button>
  );
}
