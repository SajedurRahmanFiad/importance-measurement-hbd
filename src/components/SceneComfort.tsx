import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";

export default function SceneComfort() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const [count, setCount] = useState(0);
  const [isExceeded, setIsExceeded] = useState(false);

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const numberValue = useTransform(scrollYProgress, [0.1, 0.5], [0, 999999]);

  useEffect(() => {
    const unsubscribe = numberValue.on("change", (v) => {
      setCount(Math.floor(v));
      if (v > 900000) setIsExceeded(true);
      else setIsExceeded(false);
    });
    return () => unsubscribe();
  }, [numberValue]);

  return (
    <section
      ref={containerRef}
      className="h-[150vh] flex flex-col items-center justify-start pt-[30vh] p-8 bg-[#E4E3E0] text-[#141414] font-mono border-b border-[#141414] relative"
    >
      <motion.div style={{ opacity }} className="w-full max-w-md space-y-12 sticky top-[30vh]">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest opacity-50">Diagnostic: Comfort Levels</p>
          <h2 className="text-xl font-bold">MEASURING COMFORT CREATED...</h2>
        </div>

        <div className="border-2 border-[#141414] p-8 flex flex-col items-center justify-center bg-white shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]">
          <motion.div 
            animate={isExceeded ? { x: [-1, 1, -1, 1, 0], color: "#dc2626" } : {}}
            transition={{ repeat: Infinity, duration: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tabular-nums tracking-tighter break-all text-center"
          >
            {isExceeded ? "LIMIT_EXCEEDED" : count.toLocaleString()}
          </motion.div>
          <p className="text-[10px] mt-4 uppercase tracking-widest opacity-50">Units of Serenity</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px] uppercase">
            <span>Buffer Capacity</span>
            <span className={isExceeded ? "text-red-600 font-bold" : ""}>
              {isExceeded ? "100%+" : "92%"}
            </span>
          </div>
          <div className="h-2 w-full bg-[#141414]/10 border border-[#141414] overflow-hidden">
            <motion.div
              className={`h-full ${isExceeded ? "bg-red-600" : "bg-[#141414]"}`}
              style={{ width: isExceeded ? "100%" : "92%" }}
            />
          </div>
        </div>

        {isExceeded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-4 border-2 border-red-600 text-red-600 font-bold text-xs uppercase animate-pulse"
          >
            SYSTEM FAILURE: VALUE EXCEEDS HARDWARE LIMITS
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
