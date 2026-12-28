import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Portfolio from "@/components/Portfolio";
import ContactButton from "@/components/ContactButton";

export const metadata = {
  title: "Portfolio | Muhammed Anas Hakkeem — Full Stack Python Developer",
  description:
    "Explore Full Stack Python, React JS, Next.js, and Web Development projects by Muhammed Anas Hakkeem.",
};

export default function PortfolioPage() {
  return (
    <main style={{ paddingTop: "88px" }}>
      <div
        className="container"
        style={{
          paddingTop: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <Link href="/" className="btn btn-outline btn-sm">
          <ArrowLeft size={16} />
          Back to Full Resume
        </Link>
        <ContactButton size="sm" />
      </div>
      <Portfolio />
    </main>
  );
}
