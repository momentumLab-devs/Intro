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
            <a 
              href="https://github.com/momentumLab-devs" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-white transition-colors"
            >
              <Code2 className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Products</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li className="hover:text-primary transition-colors cursor-pointer"><Link href="/store">Calcium3D</Link></li>
            <li className="hover:text-primary transition-colors cursor-pointer"><Link href="/store">KernelDrive</Link></li>
            <li className="hover:text-primary transition-colors cursor-pointer"><Link href="/store">FaceLabs</Link></li>
            <li className="hover:text-primary transition-colors cursor-pointer"><Link href="/store">Anabolic</Link></li>
            <li className="hover:text-primary transition-colors cursor-pointer"><Link href="/store">View All Apps</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Company</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li className="hover:text-primary transition-colors cursor-pointer"><Link href="/#team">The Team</Link></li>
            <li className="hover:text-primary transition-colors cursor-pointer"><Link href="/store">App Store</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Contact</h4>
          <p className="text-sm text-muted-foreground">
            Reach out for support or collaboration.
          </p>
          <a 
            href="mailto:momentumlabs.devteam@gmail.com" 
            className="text-sm text-primary hover:underline"
          >
            momentumlabs.devteam@gmail.com
          </a>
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
