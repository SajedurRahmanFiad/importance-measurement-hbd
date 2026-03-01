import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const metrics = [
  { label: "Calm brought to chaos", error: "ENTROPY_OVERLOAD" },
  { label: "Support given", error: "INFINITE_STRENGTH" },
  { label: "Difference made", error: "VALUE_OUT_OF_BOUNDS" },
];

export default function SceneRapidFail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="h-[200vh] flex flex-col items-center justify-start pt-[20vh] p-8 bg-[#E4E3E0] text-[#141414] font-mono border-b border-[#141414] relative"
    >
      <motion.div style={{ opacity }} className="w-full max-w-md space-y-16 sticky top-[20vh]">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest opacity-50">Batch Processing: Secondary Metrics</p>
          <h2 className="text-xl font-bold">RUNNING ADDITIONAL DIAGNOSTICS...</h2>
        </div>

        <div className="space-y-8">
          {metrics.map((m, i) => (
            <MetricRow key={i} label={m.label} error={m.error} index={i} scrollYProgress={scrollYProgress} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="pt-8 text-center"
        >
          <p className="text-[10px] uppercase tracking-tighter animate-pulse text-red-600 font-bold">
            CRITICAL SYSTEM INSTABILITY DETECTED
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

function MetricRow({ label, error, index, scrollYProgress }: any) {
  const start = 0.2 + index * 0.2;
  const end = start + 0.15;
  
  const rowOpacity = useTransform(scrollYProgress, [start, start + 0.05], [0, 1]);
  const isFailed = useTransform(scrollYProgress, [start + 0.1, end], [false, true]);
  
  // We need a state to trigger the "FAIL" text since useTransform doesn't return booleans easily for rendering
  // But we can use motion components to handle the visual state
  
  return (
    <motion.div style={{ opacity: rowOpacity }} className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-xs uppercase font-bold">{label}</span>
        <motion.span 
          className="text-[10px] font-mono"
          style={{ color: "#141414" }}
        >
          {">"} Processing
        </motion.span>
      </div>
      <div className="h-1 w-full bg-[#141414]/10 relative overflow-hidden">
        <motion.div 
          className="h-full bg-[#141414]"
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        <motion.div 
          className="absolute inset-0 bg-red-600"
          initial={{ x: "-100%" }}
          whileInView={{ x: 0 }}
          transition={{ delay: 0.8, duration: 0.2 }}
        />
      </div>
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex justify-between text-[8px] text-red-600 font-bold"
      >
        <span>STATUS: FAILED</span>
        <span>ERROR: {error}</span>
      </motion.div>
    </motion.div>
  );
}
