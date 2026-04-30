import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export type IraMood = "calm" | "energetic" | "focused" | "empathetic" | "curious" | "warm";

interface Props {
  mood: IraMood;
  isThinking: boolean;
}

const moodColors: Record<IraMood, string> = {
  calm: "rgba(59, 130, 246, 0.5)",
  energetic: "rgba(245, 158, 11, 0.6)",
  focused: "rgba(31, 41, 55, 0.8)",
  empathetic: "rgba(139, 92, 246, 0.5)",
  curious: "rgba(20, 184, 166, 0.5)",
  warm: "rgba(249, 115, 22, 0.5)",
};

const moodGlows: Record<IraMood, string> = {
  calm: "0 0 80px rgba(59, 130, 246, 0.3)",
  energetic: "0 0 100px rgba(245, 158, 11, 0.4)",
  focused: "0 0 60px rgba(31, 41, 55, 0.5)",
  empathetic: "0 0 80px rgba(139, 92, 246, 0.3)",
  curious: "0 0 80px rgba(20, 184, 166, 0.3)",
  warm: "0 0 80px rgba(249, 115, 22, 0.3)",
};

export default function MilkyPresence({ mood, isThinking }: Props) {
  const [pulseScale, setPulseScale] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseScale(prev => (prev === 1 ? 1.05 : 1));
    }, mood === "energetic" ? 800 : 2000);
    return () => clearInterval(interval);
  }, [mood]);

  return (
    <div className="relative flex items-center justify-center h-64 w-64">
      {/* Background Atmosphere */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mood}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-[-100px] rounded-full filter blur-[80px]"
          style={{ background: moodColors[mood] }}
        />
      </AnimatePresence>

      {/* The Core Orb */}
      <motion.div
        animate={{
          scale: isThinking ? [1, 1.2, 1] : pulseScale,
          boxShadow: isThinking 
            ? "0 0 120px rgba(255,255,255,0.4)" 
            : moodGlows[mood],
          background: isThinking ? "rgba(255,255,255,0.1)" : moodColors[mood],
        }}
        transition={{
          duration: isThinking ? 1.5 : 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 h-32 w-32 rounded-full glass border-2 border-white/20 backdrop-blur-3xl flex items-center justify-center overflow-hidden"
      >
        {/* Dynamic inner swirls */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 opacity-30 transform-gpu"
          style={{
            background: `conic-gradient(from 0deg, transparent, ${moodColors[mood]}, transparent)`,
          }}
        />
        
        {/* Thinking indicators */}
        {isThinking && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-1"
          >
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                animate={{ y: [0, -4, 0] }}
                transition={{ delay: i * 0.1, repeat: Infinity, duration: 0.6 }}
                className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_white]"
              />
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
