import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Scene1() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scrollOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

  return (
    <section
      ref={containerRef}
      className="h-screen flex flex-col items-center justify-center p-8 sticky top-0 bg-[#E4E3E0] text-[#141414] font-mono border-b border-[#141414]"
    >
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3, ease: "easeInOut" }}
        className="w-full max-w-md"
      >
        <motion.div style={{ opacity: scrollOpacity, scale }} className="space-y-8">
          <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest opacity-50">System Initialization</p>
          <h1 className="text-2xl font-bold leading-tight">
            ATTEMPTING TO MEASURE <br />
            YOUR IMPORTANCE.
          </h1>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-[10px] uppercase tracking-tighter">
            <span>Scanning...</span>
            <span>0%</span>
          </div>
          <div className="h-1 w-full bg-[#141414]/10 overflow-hidden">
            <motion.div
              className="h-full bg-[#141414]"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>
        </div>

        <div className="pt-12 flex flex-col items-center animate-bounce">
          <p className="text-[10px] uppercase tracking-widest opacity-50">Scroll to begin</p>
          <div className="w-px h-8 bg-[#141414] mt-2"></div>
        </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
