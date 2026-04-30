import { motion } from "motion/react";
import { Send, User, Sparkles } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { IraMood } from "./IraPresence";

export interface Message {
  role: "user" | "model";
  text: string;
  mood?: IraMood;
}

interface Props {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isThinking: boolean;
}

export default function Chat({ messages, onSendMessage, isThinking }: Props) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isThinking) {
      onSendMessage(input.trim());
      setInput("");
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto pb-8">
      {/* Messages area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-8 space-y-6 no-scrollbar"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
        }}
      >
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[85%] flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
              {/* Avatar/Icon */}
              <div className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center border ${
                msg.role === "user" 
                  ? "bg-white/10 border-white/20" 
                  : "bg-indigo-500/20 border-indigo-400/30 text-indigo-300"
              }`}>
                {msg.role === "user" ? <User size={16} /> : <Sparkles size={16} />}
              </div>

              {/* Bubble */}
              <div className={`px-4 py-3 rounded-2xl ${
                msg.role === "user" 
                  ? "bg-white/10 text-white rounded-tr-none" 
                  : "glass text-white/90 rounded-tl-none"
              }`}>
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
        
        {isThinking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start pl-12"
          >
            <div className="flex gap-1.5 px-4 py-3 rounded-2xl glass rounded-tl-none">
              <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Input area */}
      <motion.form 
        onSubmit={handleSubmit}
        className="px-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="relative glass rounded-2xl p-2 flex items-center shadow-2xl">
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isThinking}
            placeholder={isThinking ? "Ira is thinking..." : "Message Ira..."}
            className="flex-1 bg-transparent border-none focus:ring-0 text-white px-4 py-2 placeholder-white/30 text-[15px]"
          />
          <button
            id="send-button"
            type="submit"
            disabled={!input.trim() || isThinking}
            className={`p-2.5 rounded-xl transition-all duration-300 ${
              input.trim() && !isThinking 
                ? "bg-white text-black scale-100 hover:scale-105 active:scale-95" 
                : "bg-white/5 text-white/20 scale-95"
            }`}
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-center text-[11px] text-white/20 mt-4 uppercase tracking-[0.2em] font-medium">
          Milky • Emotional Intelligence Core v1.0
        </p>
      </motion.form>
    </div>
  );
}
