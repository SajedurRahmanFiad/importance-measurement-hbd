import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function SceneRealization() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const text1Opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const text2Opacity = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const reasonOpacity = useTransform(scrollYProgress, [0.4, 0.45], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="h-[300vh] bg-[#141414] text-[#E4E3E0] font-mono relative"
    >
      <motion.div style={{ opacity }} className="sticky top-0 h-screen w-full flex flex-col items-center justify-center p-8 text-center">
        
        {/* Step 1: Measurement Unsuccessful */}
        <motion.div style={{ opacity: text1Opacity }} className="absolute inset-0 flex flex-col items-center justify-center p-8">
          <h2 className="text-2xl font-bold tracking-tighter uppercase mb-4">
            Measurement Unsuccessful.
          </h2>
          <motion.div 
            style={{ opacity: reasonOpacity }}
            className="text-[10px] uppercase tracking-[0.3em] opacity-50"
          >
            Reason:
          </motion.div>
        </motion.div>

        {/* Step 2: Realization */}
        <motion.div style={{ opacity: text2Opacity }} className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-8">
          <p className="text-xl leading-relaxed italic">
            Some things aren’t meant to be measured.
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold uppercase tracking-widest"
          >
            Only felt.
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}
