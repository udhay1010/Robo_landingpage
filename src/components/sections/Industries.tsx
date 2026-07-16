"use client";

import { motion } from "framer-motion";

const industries = [
  { name: "Manufacturing", id: "01", metrics: "99.9% precision" },
  { name: "Healthcare", id: "02", metrics: "40% faster recovery" },
  { name: "Logistics", id: "03", metrics: "24/7 autonomous ops" },
  { name: "Hazardous Env", id: "04", metrics: "Zero human risk" },
];

export function Industries() {
  return (
    <section className="w-full py-32 bg-charcoal border-y border-white/10 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Brutalist Header */}
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/20 pb-8 mb-16">
          <h2 className="text-4xl md:text-6xl font-medium text-white tracking-tight uppercase">
            Sectors of <br /> Impact
          </h2>
          <div className="text-right mt-8 md:mt-0">
            <p className="font-mono text-gray-500 text-sm uppercase tracking-widest mb-2">System Status</p>
            <p className="text-emerald font-mono text-sm uppercase tracking-widest flex items-center justify-end gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              Active Deployment
            </p>
          </div>
        </div>

        {/* Grid List */}
        <div className="flex flex-col">
          {industries.map((ind, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group flex flex-col md:flex-row justify-between items-start md:items-center py-10 border-b border-white/10 hover:border-white/40 transition-colors cursor-pointer interactive"
            >
              <div className="flex items-center gap-8 mb-4 md:mb-0">
                <span className="text-2xl font-mono text-gray-600 group-hover:text-cyan transition-colors">{ind.id}</span>
                <h3 className="text-3xl md:text-5xl font-light text-gray-300 group-hover:text-white transition-colors">{ind.name}</h3>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-mono text-sm text-gray-500 group-hover:text-cyan transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10">
                  {ind.metrics}
                </span>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-space-black transition-all">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
