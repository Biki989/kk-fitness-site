import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "KK FITNESS GYM — Dwaraka Nagar, Guwahati",
    template: "%s | KK FITNESS GYM",
  },
  description:
    "KK Fitness Gym in Dwaraka Nagar, Guwahati. Strength, hypertrophy, conditioning, and personal coaching.",
  openGraph: {
    title: "KK FITNESS GYM — Dwaraka Nagar, Guwahati",
    description:
      "Guwahati's dedicated strength and conditioning floor. 90, Silarai Path, Dwaraka Nagar.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link href="https://fonts.cdnfonts.com/css/neue-montreal" rel="stylesheet" />
      </head>
      <body className="bg-[#0e0e10] text-[#f4f3ef] antialiased selection:bg-[#ff4b2b] selection:text-white">
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
