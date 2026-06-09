import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { personal } from "@/data/content";

export const metadata: Metadata = {
  title: `${personal.firstName} ${personal.lastName} — ${personal.role}`,
  description: personal.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="grid-bg" />
        <Navbar />
        <main style={{ position: "relative", zIndex: 2 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}