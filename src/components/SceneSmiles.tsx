import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function SceneSmiles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  
  // Create a spiking graph path
  const pathLength = useTransform(scrollYProgress, [0.1, 0.6], [0, 1]);
  const glitchOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="h-[150vh] flex flex-col items-center justify-start pt-[30vh] p-8 bg-[#E4E3E0] text-[#141414] font-mono border-b border-[#141414] relative overflow-hidden"
    >
      <motion.div style={{ opacity }} className="w-full max-w-md space-y-12 sticky top-[30vh]">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest opacity-50">Metric: Joy Propagation</p>
          <h2 className="text-xl font-bold">MEASURING SMILES GENERATED...</h2>
        </div>

        <div className="relative h-64 w-full border border-[#141414] bg-white p-4 overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Grid lines */}
            <line x1="0" y1="25" x2="100" y2="25" stroke="#141414" strokeWidth="0.1" strokeDasharray="1,1" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="#141414" strokeWidth="0.1" strokeDasharray="1,1" />
            <line x1="0" y1="75" x2="100" y2="75" stroke="#141414" strokeWidth="0.1" strokeDasharray="1,1" />
            
            <motion.path
              d="M 0 90 L 10 85 L 20 88 L 30 70 L 40 75 L 50 30 L 60 40 L 70 -50 L 80 150 L 90 -100 L 100 200"
              fill="none"
              stroke="#141414"
              strokeWidth="2"
              style={{ pathLength }}
            />
          </svg>

          {/* Glitch overlays */}
          <motion.div 
            style={{ opacity: glitchOpacity }}
            className="absolute inset-0 bg-red-500/10 mix-blend-multiply pointer-events-none"
            animate={{ 
              clipPath: [
                "inset(10% 0 80% 0)",
                "inset(40% 0 40% 0)",
                "inset(70% 0 10% 0)",
                "inset(0% 0 0% 0)"
              ]
            }}
            transition={{ repeat: Infinity, duration: 0.2 }}
          />
          
          <motion.div
            style={{ opacity: glitchOpacity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black text-white px-2 py-1 text-[8px] font-bold uppercase"
          >
            GRAPH_RENDER_ERROR: STACK_OVERFLOW
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              style={{ opacity: glitchOpacity }}
              animate={{ x: [0, (i % 2 === 0 ? 2 : -2), 0] }}
              transition={{ repeat: Infinity, duration: 0.1, delay: i * 0.05 }}
              className="h-8 border border-[#141414] bg-[#141414]/5 flex items-center justify-center text-[8px]"
            >
              ERR_{i}0X
            </motion.div>
          ))}
        </div>

        <div className="text-[10px] opacity-50 italic">
          * The subject's smile causes a recursive loop in the joy-detection algorithm.
        </div>
      </motion.div>
    </section>
  );
}
