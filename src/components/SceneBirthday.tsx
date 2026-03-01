import { motion } from "motion/react";
import { Heart, Star, Sparkles } from "lucide-react";

export default function SceneBirthday() {
  return (
    <section className="h-screen bg-[#FFF0F5] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden font-serif">
      {/* Cute floating elements */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          rotate: [0, 10, -10, 0],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-10 left-10 text-pink-300"
      >
        <Heart size={48} fill="currentColor" />
      </motion.div>
      
      <motion.div
        animate={{
          y: [0, 40, 0],
          rotate: [0, -15, 15, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-20 right-10 text-purple-300"
      >
        <Star size={56} fill="currentColor" />
      </motion.div>

      {/* Spaghetti squiggles */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 100 100">
        <motion.path
          d="M 10 10 Q 20 0 30 10 T 50 10 T 70 10 T 90 10"
          fill="none"
          stroke="#FFB6C1"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.path
          d="M 5 90 Q 15 80 25 90 T 45 90 T 65 90 T 85 90"
          fill="none"
          stroke="#FFB6C1"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        />
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="space-y-8 relative z-10"
      >
        {/* Cute Panda SVG */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto w-32 h-32"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Ears */}
            <circle cx="30" cy="30" r="10" fill="#333" />
            <circle cx="70" cy="30" r="10" fill="#333" />
            {/* Face */}
            <circle cx="50" cy="55" r="35" fill="white" stroke="#333" strokeWidth="2" />
            {/* Eyes */}
            <ellipse cx="40" cy="50" rx="8" ry="10" fill="#333" />
            <ellipse cx="60" cy="50" rx="8" ry="10" fill="#333" />
            <circle cx="40" cy="48" r="2" fill="white" />
            <circle cx="60" cy="48" r="2" fill="white" />
            {/* Nose */}
            <circle cx="50" cy="65" r="4" fill="#333" />
            {/* Cheeks */}
            <circle cx="30" cy="65" r="5" fill="#FFB6C1" opacity="0.6" />
            <circle cx="70" cy="65" r="5" fill="#FFB6C1" opacity="0.6" />
          </svg>
        </motion.div>

        <div className="space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative inline-block"
          >
            <h1 className="text-5xl font-bold text-pink-600 tracking-tight">
              Happy Birthday! 
            </h1>
            <motion.div
              animate={{ rotate: [0, 20, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-6 -right-8 text-3xl"
            >
              ❤️
            </motion.div>
          </motion.div>
          
          <div className="flex justify-center gap-2">
            <Sparkles className="text-yellow-400 animate-pulse" size={20} />
            <div className="w-24 h-1 bg-pink-300 rounded-full" />
            <Sparkles className="text-yellow-400 animate-pulse" size={20} />
          </div>
        </div>

        <p className="text-xl text-pink-800/80 font-medium leading-relaxed max-w-xs mx-auto">
          You mean more than numbers can show. 
          <br />
          <span className="text-sm italic opacity-70">You're the best! ✨</span>
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="pt-8"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-pink-400 font-mono">
            End of Measurement // Forever to go
          </p>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="absolute bottom-12 text-[9px] uppercase tracking-widest text-pink-400 hover:text-pink-600 transition-colors font-mono"
        whileHover={{ scale: 1.1 }}
      >
        [ Restart Diagnostics ]
      </motion.button>
    </section>
  );
}
