"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, Zap } from "lucide-react";

import Link from "next/link";

export const Hero = () => {
  return (
    <div className="relative pt-20 md:pt-32 pb-12 md:pb-20 px-6 overflow-hidden min-h-[85vh] md:min-h-screen flex flex-col items-center justify-center">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[600px] bg-primary/20 blur-[80px] md:blur-[120px] -z-10 rounded-full" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-semibold tracking-widest uppercase text-muted-foreground transition-all hover:scale-105 mb-2 md:mb-4">
          <Zap className="w-3 h-3 text-primary animate-pulse" />
          <span>Momentum Labs — Build what matters</span>
        </div>
        
        <h1 className="text-6xl sm:text-7xl md:text-9xl font-bold tracking-tight text-white leading-[1.1]">
          Momentum <span className="momentum-gradient bg-clip-text text-transparent">Labs</span>
        </h1>
        
        <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
          A collective of 3 developers building high-performance, purposeful apps for the modern world. Free where possible, premium where necessary.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link href="/store" className="w-full sm:w-auto">
            <button className="w-full bg-white text-black px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 hover:momentum-glow active:scale-95 flex items-center justify-center gap-2">
              Explore Store
              <ChevronRight className="w-4 h-4" />
            </button>
          </Link>
          <Link href="/#team" className="w-full sm:w-auto">
            <button className="w-full glass text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 active:scale-95">
              Learn More
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
