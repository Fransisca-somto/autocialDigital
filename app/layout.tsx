// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/autocialDigital/components/layout/Header";
import Footer from "@/autocialDigital/components/layout/Footer";

export const metadata: Metadata = {
  title: "Autocial Digitals",
  description: "Digital growth agency",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
