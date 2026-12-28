import "@/styles/global.css";
import SiteShell from "@/components/SiteShell";

export const metadata = {
  title: "Muhammed Anas Hakkeem | Full Stack Python Developer",
  description:
    "Portfolio & Resume of Muhammed Anas Hakkeem — Full Stack Python Developer and Diploma holder in Electrical and Electronics Engineering (EEE).",
  keywords: [
    "Muhammed Anas Hakkeem",
    "Full Stack Python Developer",
    "Diploma in EEE",
    "Python Developer",
    "React JS",
    "Next.js",
    "Portfolio",
    "Palakkad",
    "Kerala",
  ],
  openGraph: {
    title: "Muhammed Anas Hakkeem | Full Stack Python Developer",
    description:
      "Full Stack Python Developer portfolio showcasing Python, React JS, Next.js, web development, academic IoT projects, and engineering credentials.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#121212",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23121212'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='800' font-size='16' fill='%23ff7000'%3EMA%3C/text%3E%3C/svg%3E"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
