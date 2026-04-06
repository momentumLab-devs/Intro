import React from "react";
import { Navbar } from "@/components/Navbar";
import { AppsGrid } from "@/components/AppsGrid";
import { Footer } from "@/components/Footer";
import { MobileNav } from "@/components/MobileNav";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Momentum Store | Elegant Apps for Modern Humans",
  description: "Handcrafted applications designed for performance and purpose. Explore the Momentum Labs store.",
};

export default function StorePage() {
  return (
    <main className="min-h-screen relative bg-background pt-20">
      {/* Global Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[600px] h-[600px] bg-indigo-500/5 blur-[150px] rounded-full" />
      </div>

      <Navbar />
      <MobileNav />
      
      <div className="pb-20">
        <AppsGrid />
      </div>

      <Footer />
    </main>
  );
}
