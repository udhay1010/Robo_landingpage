"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const techStack = [
  {
    title: "Neural Engine",
    description: "Advanced deep learning models running on edge computing hardware for instantaneous autonomous decisions.",
    icon: "N",
  },
  {
    title: "Kinematic Solvers",
    description: "Real-time inverse kinematics enabling fluid, human-like motion in complex environments.",
    icon: "K",
  },
  {
    title: "Bio-feedback Loop",
    description: "Ultra-low latency sensor fusion providing millisecond response times for rehabilitation devices.",
    icon: "B",
  },
  {
    title: "Carbon Fiber Exoskeleton",
    description: "Aerospace-grade materials offering maximum structural integrity with minimum weight.",
    icon: "C",
  }
];

function TechCard({ tech, index }: { tech: typeof techStack[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md group hover:border-white/30 transition-colors interactive"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="w-16 h-16 rounded-full bg-space-black border border-white/20 flex items-center justify-center mb-6 text-2xl font-mono text-cyan shadow-[0_0_15px_rgba(0,229,255,0.2)] group-hover:shadow-[0_0_30px_rgba(0,229,255,0.4)] transition-shadow"
      >
        {tech.icon}
      </div>
      <h4 
        style={{ transform: "translateZ(30px)" }}
        className="text-xl font-medium text-white mb-4"
      >
        {tech.title}
      </h4>
      <p 
        style={{ transform: "translateZ(20px)" }}
        className="text-gray-400 font-light leading-relaxed"
      >
        {tech.description}
      </p>
    </motion.div>
  );
}

export function Technologies() {
  return (
    <section className="w-full py-32 bg-space-black relative overflow-hidden [perspective:1000px]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyan/10 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Powered by Breakthrough <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-blue-500">
              Core Technologies
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, i) => (
            <TechCard key={i} tech={tech} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
