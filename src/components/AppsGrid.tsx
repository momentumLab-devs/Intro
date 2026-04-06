"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Star, BadgeCheck, ExternalLink, SearchX } from "lucide-react";
import apps from "@/data/apps.json";
import { Search } from "./Search";

export const AppsGrid = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredApps = apps.filter((app) => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="apps" className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 md:gap-8">
        <div className="space-y-4 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            The <span className="text-primary italic">Momentum</span> Store
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto md:mx-0 text-sm md:text-base">
            Handcrafted applications designed for performance and purpose.
          </p>
        </div>
        
        <div className="w-full md:w-auto flex justify-center">
          <Search value={searchQuery} onChange={setSearchQuery} />
        </div>
      </div>

      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          {filteredApps.length > 0 ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
            >
              {filteredApps.map((app, index) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="group relative glass p-6 md:p-8 rounded-[2rem] hover:border-primary/50 transition-all duration-500 flex flex-col gap-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 rounded-[1.25rem] bg-secondary flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-500 shadow-xl overflow-hidden border border-white/5">
                      {app.icon.startsWith("/") || app.icon.startsWith("http") ? (
                        <img 
                          src={app.icon} 
                          alt={app.name} 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        app.icon
                      )}
                    </div>
                    <div className="flex gap-2">
                      {app.isPaid ? (
                        <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest border border-indigo-500/20">
                          Semi-Paid
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-widest border border-emerald-500/20">
                          Free
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors cursor-default">
                      {app.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {app.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground/80 font-medium">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500" />
                      <span>4.9</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BadgeCheck className="w-3 h-3 text-primary" />
                      <span>Verified</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 flex gap-3">
                    <a
                      href={app.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-white text-black py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-primary transition-all group-hover:text-primary-foreground group-hover:momentum-glow"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      Get on Store
                    </a>
                    <button className="p-4 rounded-2xl glass hover:bg-white/5 transition-colors">
                      <ExternalLink className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <div className="relative p-8 bg-secondary/30 rounded-3xl border border-white/5 backdrop-blur-xl">
                  <SearchX className="w-12 h-12 text-muted-foreground" />
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white tracking-tight">No apps found</h3>
                <p className="text-muted-foreground max-w-xs mx-auto text-sm leading-relaxed">
                  We couldn't find any results for <span className="text-white font-medium">"{searchQuery}"</span>. Try adjusting your search criteria.
                </p>
              </div>
              <button 
                onClick={() => setSearchQuery("")}
                className="mt-8 px-6 py-2 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-all font-medium text-sm"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
