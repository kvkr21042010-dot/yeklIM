import { motion } from "motion/react";

export default function Navbar({ onChatClick }: { onChatClick: () => void }) {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between pointer-events-none"
    >
      <div className="flex items-center gap-2 pointer-events-auto">
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-display italic font-black text-black text-xl">
          M
        </div>
        <span className="text-xl font-display italic font-bold text-white tracking-tight">Milky</span>
      </div>

      <div className="hidden md:flex items-center gap-8 pointer-events-auto">
        {["Features", "Ethos", "Safety"].map((item) => (
          <button 
            key={item}
            className="text-white/40 hover:text-white transition-colors text-sm font-medium tracking-widest uppercase cursor-pointer"
          >
            {item}
          </button>
        ))}
        <button 
          id="chat-nav-btn"
          onClick={onChatClick}
          className="px-6 py-2 rounded-full glass border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-all cursor-pointer"
        >
          Talk to Milky
        </button>
      </div>
    </motion.nav>
  );
}
