"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export function DualDomain() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !leftPanelRef.current || !rightPanelRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1,
        pin: true,
      }
    });

    // Initially left takes 50%, right takes 50%
    // Then scroll expands left to 100%, then back to 50%, then right to 100%
    
    // Desktop layout animation
    if (window.innerWidth > 768) {
      tl.to(leftPanelRef.current, { width: "100%", duration: 1 })
        .to(rightPanelRef.current, { width: "0%", duration: 1 }, "<")
        .to(leftPanelRef.current, { width: "50%", duration: 1 })
        .to(rightPanelRef.current, { width: "50%", duration: 1 }, "<")
        .to(leftPanelRef.current, { width: "0%", duration: 1 })
        .to(rightPanelRef.current, { width: "100%", duration: 1 }, "<");
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="w-full h-screen bg-space-black relative flex flex-col md:flex-row overflow-hidden">
      {/* Robotics Panel */}
      <div 
        ref={leftPanelRef}
        className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-white/10 group"
      >
        <div className="absolute inset-0 bg-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        {/* Holographic grid bg */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
        
        <div className="z-10 text-center p-8 flex flex-col items-center min-w-[300px] md:min-w-[50vw]">
          <span className="text-cyan font-mono mb-4 tracking-widest uppercase text-sm border border-cyan/30 px-3 py-1 rounded-full bg-cyan/10">01 — Intelligence</span>
          <h3 className="text-4xl md:text-6xl font-bold text-white mb-6">Humanoid Robotics</h3>
          <p className="text-gray-400 max-w-md text-lg font-light mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 translate-y-4 group-hover:translate-y-0 transform">
            Autonomous systems engineered to navigate human environments, execute complex physical tasks, and interact naturally.
          </p>
          <button className="text-white border-b border-white/30 pb-1 hover:border-cyan hover:text-cyan transition-colors interactive">
            View Capabilities
          </button>
        </div>
      </div>

      {/* Rehabilitation Panel */}
      <div 
        ref={rightPanelRef}
        className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden flex flex-col justify-center items-center group"
      >
        <div className="absolute inset-0 bg-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        {/* Organic wave bg */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(16,185,129,0.1),rgba(0,0,0,0))] opacity-50" />

        <div className="z-10 text-center p-8 flex flex-col items-center min-w-[300px] md:min-w-[50vw]">
          <span className="text-emerald font-mono mb-4 tracking-widest uppercase text-sm border border-emerald/30 px-3 py-1 rounded-full bg-emerald/10">02 — Restoration</span>
          <h3 className="text-4xl md:text-6xl font-bold text-white mb-6">Rehabilitation</h3>
          <p className="text-gray-400 max-w-md text-lg font-light mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 translate-y-4 group-hover:translate-y-0 transform">
            Advanced exoskeletons and neural interfaces designed to accelerate recovery and restore mobility with unprecedented precision.
          </p>
          <button className="text-white border-b border-white/30 pb-1 hover:border-emerald hover:text-emerald transition-colors interactive">
            Explore Devices
          </button>
        </div>
      </div>
    </section>
  );
}
