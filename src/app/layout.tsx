import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Momentum Labs | Elegant Apps for Modern Humans",
  description: "A collective of 3 developers building high-performance, purposeful apps. Explore our store for free and premium tools designed to keep you in flow.",
  keywords: ["Momentum Labs", "App Store", "Productivity Apps", "Android Apps", "Developer Trio", "Mobile Development"],
  openGraph: {
    title: "Momentum Labs",
    description: "Elegant Apps for Modern Humans",
    url: "https://momentumlabs.dev",
    siteName: "Momentum Labs",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Momentum Labs",
    description: "Elegant Apps for Modern Humans",
    creator: "@momentumlabs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
