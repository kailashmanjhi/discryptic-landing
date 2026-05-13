import type { Metadata } from "next";
import type { Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discryptic | Digital Holding Company",
  description:
    "Discryptic develops and scales online businesses across AI, finance, compliance, and emerging digital markets.",
  metadataBase: new URL("https://discryptic.com"),
  openGraph: {
    title: "Discryptic | Digital Holding Company",
    description:
      "Building focused digital ventures with long-term intent.",
    url: "https://discryptic.com",
    siteName: "Discryptic",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#05070D",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background font-sans text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
