import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Muhammed Anas Hakkeem | EEE Diploma Holder & Full Stack Python Developer',
  description:
    'Portfolio of Muhammed Anas Hakkeem, Electrical and Electronics Engineering diploma holder and Full Stack Python Developer from Palakkad, Kerala.',
  openGraph: { images: ['/hero.jpg'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
