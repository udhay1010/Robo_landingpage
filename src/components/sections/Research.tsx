"use client";

import { motion } from "framer-motion";

export function Research() {
  return (
    <section className="w-full py-32 bg-charcoal relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col">
            <span className="text-cyan font-mono mb-4 tracking-widest uppercase text-sm">Research & Development</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Pushing the boundaries of <br /> cognitive architecture.
            </h2>
            <p className="text-gray-400 text-lg font-light mb-10">
              Our open-source initiatives and proprietary research labs constantly iterate on the intersection of machine learning and biomechanics. We don't just build hardware; we architect the intelligence that drives it.
            </p>
            
            <div className="flex flex-col gap-6">
              {[
                { title: "Neuro-symbolic AI", val: "94%" },
                { title: "Proprioceptive Feedback", val: "Sub-1ms" },
                { title: "Material Science", val: "Carbon-T" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col border-b border-white/10 pb-4">
                  <div className="flex justify-between text-white font-mono uppercase tracking-wide text-sm mb-2">
                    <span>{item.title}</span>
                    <span className="text-cyan">{item.val}</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                      className="h-full bg-gradient-to-r from-cyan to-emerald" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-[600px] w-full rounded-2xl overflow-hidden bg-space-black border border-white/10 group flex items-center justify-center">
            {/* Minimalist dashboard aesthetic inside */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.1),transparent_50%)]" />
            <div className="absolute inset-0 border-[1px] border-cyan/20 m-4 rounded-xl" />
            
            <div className="z-10 text-center flex flex-col items-center">
               <div className="w-32 h-32 rounded-full border border-cyan/30 flex items-center justify-center mb-6 relative">
                 <div className="absolute inset-0 border border-t-cyan border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" style={{ animationDuration: '3s' }} />
                 <div className="absolute inset-2 border border-b-emerald border-r-transparent border-t-transparent border-l-transparent rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
                 <span className="text-white font-mono text-xs uppercase tracking-widest">Core</span>
               </div>
               <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Simulation Active</p>
            </div>
            
            <div className="absolute top-8 left-8 text-cyan font-mono text-xs uppercase">
              ENV: STAGING<br/>
              LATENCY: 0.8ms
            </div>
            <div className="absolute bottom-8 right-8 text-emerald font-mono text-xs uppercase text-right">
              SYSTEM: NOMINAL<br/>
              LOAD: 42%
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
