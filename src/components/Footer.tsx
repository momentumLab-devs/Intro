import React from "react";
import Link from "next/link";
import { Code2, X, Camera, Mail, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer id="footer" className="border-t border-white/5 py-16 px-6 bg-background relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] -z-10 rounded-full" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1 space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold text-2xl tracking-tighter text-white">
              Momentum<span className="text-primary italic">Labs.</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
            Pushing the boundaries of mobile and web design. Built with passion and code by 3 developers.
          </p>
          <div className="flex gap-4">
            <X className="w-5 h-5 text-muted-foreground hover:text-white transition-colors cursor-pointer" />
            <Code2 className="w-5 h-5 text-muted-foreground hover:text-white transition-colors cursor-pointer" />
            <Camera className="w-5 h-5 text-muted-foreground hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Products</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li className="hover:text-primary transition-colors cursor-pointer">Velocity Note</li>
            <li className="hover:text-primary transition-colors cursor-pointer">Momentum Habit</li>
            <li className="hover:text-primary transition-colors cursor-pointer">Echo Stream</li>
            <li className="hover:text-primary transition-colors cursor-pointer">View All Apps</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Company</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li className="hover:text-primary transition-colors cursor-pointer">About Us</li>
            <li className="hover:text-primary transition-colors cursor-pointer">Our Thesis</li>
            <li className="hover:text-primary transition-colors cursor-pointer">Dev Log</li>
            <li className="hover:text-primary transition-colors cursor-pointer">Contact</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Newsletter</h4>
          <p className="text-sm text-muted-foreground">
            Get updates on new app launches.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="bg-secondary/50 border border-white/5 rounded-lg px-4 py-3 text-sm flex-1 outline-none focus:border-primary/50 transition-colors"
            />
            <button className="bg-primary text-primary-foreground p-3 rounded-lg hover:momentum-glow transition-all">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
        <p>© 2026 Momentum Labs. All rights reserved.</p>
        <div className="flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> by the Trio
        </div>
        <div className="flex gap-6">
          <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};
