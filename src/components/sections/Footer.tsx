"use client";

import { motion } from "framer-motion";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";

export function Footer() {
  return (
    <footer className="w-full bg-space-black pt-32 pb-10 border-t border-white/10 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
          <div>
            <h2 className="text-5xl md:text-8xl font-bold text-white tracking-tight mb-6">
              Ready to <br /> innovate?
            </h2>
            <MagneticWrapper className="inline-block">
              <button className="px-8 py-4 rounded-full bg-white text-space-black font-medium tracking-wide hover:scale-105 transition-transform duration-300 interactive flex items-center gap-4">
                Start a Conversation
                <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              </button>
            </MagneticWrapper>
          </div>
          <div className="mt-12 md:mt-0 flex gap-12">
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-medium mb-2">Company</h4>
              <a href="#" className="text-gray-400 hover:text-cyan transition-colors interactive">About</a>
              <a href="#" className="text-gray-400 hover:text-cyan transition-colors interactive">Careers</a>
              <a href="#" className="text-gray-400 hover:text-cyan transition-colors interactive">Newsroom</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-medium mb-2">Social</h4>
              <a href="#" className="text-gray-400 hover:text-cyan transition-colors interactive">Twitter / X</a>
              <a href="#" className="text-gray-400 hover:text-cyan transition-colors interactive">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-cyan transition-colors interactive">GitHub</a>
            </div>
          </div>
        </div>
        
        <div className="w-full h-[1px] bg-white/10 mb-10" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 font-mono text-sm uppercase tracking-widest">
          <p>© 2026 Aura Robotics Inc.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors interactive">Privacy</a>
            <a href="#" className="hover:text-white transition-colors interactive">Terms</a>
          </div>
        </div>
      </div>
      
      {/* Massive subtle background text */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-[15vw] font-bold text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
        AURA ROBOTICS
      </div>
    </footer>
  );
}
