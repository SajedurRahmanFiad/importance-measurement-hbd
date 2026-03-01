import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Scene3() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const blur = useTransform(scrollYProgress, [0.4, 0.7], [0, 10]);

  return (
    <section
      ref={containerRef}
      className="h-[150vh] flex flex-col items-center justify-start pt-[30vh] p-8 bg-[#141414] text-[#E4E3E0] font-mono border-b border-[#E4E3E0]/20 relative"
    >
      <motion.div style={{ opacity }} className="w-full max-w-md space-y-12 sticky top-[30vh]">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest opacity-50 text-[#E4E3E0]/60">Metric: Cognitive Load</p>
          <h2 className="text-xl font-bold">SPACE OCCUPIED IN MY THOUGHTS...</h2>
        </div>

        <div className="relative aspect-square w-full border border-[#E4E3E0]/20 flex items-center justify-center overflow-hidden">
          <motion.div
            style={{ filter: `blur(${blur}px)` }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="grid grid-cols-8 gap-1 p-4 w-full h-full opacity-20">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="bg-[#E4E3E0] aspect-square" />
              ))}
            </div>
          </motion.div>

          <div className="relative z-10 text-center space-y-2">
            <motion.p
              className="text-4xl font-bold"
              initial={{ scale: 1 }}
              whileInView={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              99.9%
            </motion.p>
            <p className="text-[10px] uppercase tracking-widest">Storage Full</p>
          </div>

          <motion.div
            className="absolute inset-0 bg-red-900/20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: [0, 0.2, 0] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
          />
        </div>

        <div className="text-[10px] space-y-1 opacity-60">
          <p>{">"} WARNING: No available sectors for other topics.</p>
          <p>{">"} ERROR: Background processes (work, sleep, logic) suspended.</p>
          <p>{">"} PRIORITY: You.</p>
        </div>
      </motion.div>
    </section>
  );
}
