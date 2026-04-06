"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, LayoutGrid, Users, Info } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { icon: Home, label: "Home", href: "/" },
  { icon: LayoutGrid, label: "Store", href: "/store" },
  { icon: Users, label: "Team", href: "/#team" },
  { icon: Info, label: "About", href: "/#footer" },
];

export const MobileNav = () => {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-[90%] max-w-sm"
    >
      <div className="glass rounded-full px-6 py-3 flex items-center justify-between shadow-2xl border border-white/10 backdrop-blur-xl bg-background/80">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col items-center gap-1 group"
          >
            <div className="p-2 rounded-xl group-active:bg-primary/20 transition-colors">
              <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <span className="text-[10px] font-medium text-muted-foreground group-hover:text-white uppercase tracking-tighter">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </motion.div>
  );
};
