"use client";

import React, { useEffect, useRef } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const Search = ({ value, onChange }: SearchProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative w-full max-w-md group">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none z-10">
        <SearchIcon className="w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
      </div>
      
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search apps..."
        className="w-full bg-secondary/30 hover:bg-secondary/50 focus:bg-background border border-white/5 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 rounded-2xl py-3 pl-11 pr-10 text-sm outline-none transition-all placeholder:text-muted-foreground/50 glass text-white"
      />

      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, x: 5 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              onChange("");
              inputRef.current?.focus();
            }}
            className="absolute inset-y-0 right-3 flex items-center px-2 text-muted-foreground hover:text-white transition-colors z-10"
          >
            <X className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!value && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 pointer-events-none group-focus-within:opacity-0! transition-opacity"
          >
            <kbd className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded border border-white/10 font-sans text-white">⌘</kbd>
            <kbd className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded border border-white/10 font-sans text-white">K</kbd>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
