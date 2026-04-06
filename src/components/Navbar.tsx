"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRouter, usePathname } from "next/navigation";
import { Rocket, Search } from "lucide-react";

export const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();

  const handleSearchClick = () => {
    if (pathname !== "/store") {
      router.push("/store");
    } else {
      const searchSection = document.getElementById("apps");
      if (searchSection) {
        searchSection.scrollIntoView({ behavior: "smooth" });
        const searchInput = searchSection.querySelector("input");
        if (searchInput) {
          setTimeout(() => searchInput.focus(), 400);
        }
      }
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 px-4 md:px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-4 md:px-6 py-3 rounded-full">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-1.5 md:p-2 bg-primary/20 rounded-lg group-hover:momentum-glow transition-all duration-300">
            <Rocket className="w-4 h-4 md:w-5 md:h-5 text-primary" />
          </div>
          <span className="font-bold text-base md:text-xl tracking-tight text-gradient">
            Momentum
            <span className="hidden sm:inline"> Labs</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/store" className={cn(
            "text-sm font-medium transition-colors",
            pathname === "/store" ? "text-primary" : "text-muted-foreground hover:text-white"
          )}>
            Apps
          </Link>
          <Link href="/#team" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
            Team
          </Link>
          <Link href="/#footer" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
            About
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handleSearchClick}
            className="p-2 text-muted-foreground hover:text-white transition-colors"
            aria-label="Search apps"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};
