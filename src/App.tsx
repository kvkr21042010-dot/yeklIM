/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import MilkyPresence, { IraMood } from './components/IraPresence';
import Chat, { Message } from './components/Chat';
import { chatWithMilky } from './lib/gemini';

import Navbar from './components/Navbar';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [mood, setMood] = useState<IraMood>("warm");
  const [isThinking, setIsThinking] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Initial welcome
  useEffect(() => {
    if (!hasStarted) return;
    
    const welcome = async () => {
      setIsThinking(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      const response = await chatWithMilky([
        { role: "user", parts: [{ text: "Hello! I'm here to meet you." }] }
      ]);
      setMessages([{ role: "model", text: response.text, mood: response.mood }]);
      setMood(response.mood as IraMood);
      setIsThinking(false);
    };

    if (messages.length === 0) {
      welcome();
    }
  }, [hasStarted]);

  const handleSendMessage = async (text: string) => {
    const newMessages: Message[] = [...messages, { role: "user", text }];
    setMessages(newMessages);
    setIsThinking(true);
    setMood("focused");

    try {
      const geminiMessages = newMessages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await chatWithMilky(geminiMessages);
      const delay = Math.min(Math.max(response.text.length * 10, 1000), 3000);
      await new Promise(resolve => setTimeout(resolve, delay));

      setMessages(prev => [...prev, { role: "model", text: response.text, mood: response.mood }]);
      setMood(response.mood as IraMood);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "model", text: "I'm having a little trouble connecting right now. Can we try that again?", mood: "calm" }]);
      setMood("calm");
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center bg-black overflow-x-hidden selection:bg-white/20">
      <Navbar onChatClick={() => setHasStarted(true)} />

      {/* Emotional Background */}
      <div 
        className="ira-gradient" 
        style={{ 
          background: `radial-gradient(circle at 50% 50%, var(--ira-${mood}) 0%, #000 70%)` 
        }} 
      />

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full flex flex-col items-center"
          >
            {/* Hero Section */}
            <section className="h-screen w-full flex flex-col items-center justify-center text-center px-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mb-12"
              >
                <MilkyPresence mood="warm" isThinking={false} />
              </motion.div>

              <motion.h1 
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                className="text-7xl md:text-9xl font-display italic font-black text-white/90"
              >
                Milky
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-white/40 tracking-[0.3em] font-light uppercase mt-4"
              >
                The Future of Natural Intelligence
              </motion.p>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex gap-4 mt-12"
              >
                <button
                  id="go-to-chat"
                  onClick={() => setHasStarted(true)}
                  className="px-12 py-4 rounded-full bg-white text-black font-bold hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  Start Conversation
                </button>
                <button
                  className="px-12 py-4 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10 transition-all font-medium cursor-pointer"
                >
                  Explore Features
                </button>
              </motion.div>
            </section>

            {/* Features Section */}
            <section className="w-full max-w-6xl px-8 py-32 grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="glass p-12 rounded-[2rem] border-white/5 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <span className="font-bold text-xl">01</span>
                </div>
                <h3 className="text-2xl font-display italic font-bold">Emotional IQ</h3>
                <p className="text-white/40 leading-relaxed font-light">Milky senses the nuance in your words, adjusting her tone and depth to match your current state.</p>
              </div>
              <div className="glass p-12 rounded-[2rem] border-white/5 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <span className="font-bold text-xl">02</span>
                </div>
                <h3 className="text-2xl font-display italic font-bold">Proactive Help</h3>
                <p className="text-white/40 leading-relaxed font-light">More than just responding, Milky anticipates your needs based on the context of your goals.</p>
              </div>
              <div className="glass p-12 rounded-[2rem] border-white/5 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-500/20 flex items-center justify-center text-teal-400">
                  <span className="font-bold text-xl">03</span>
                </div>
                <h3 className="text-2xl font-display italic font-bold">Human Presence</h3>
                <p className="text-white/40 leading-relaxed font-light">Interactions that feel alive, consistent, and remarkably human through a dynamic emotional core.</p>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-screen flex flex-col md:flex-row items-center justify-center p-4 md:p-8 gap-8"
          >
            {/* Visual Side */}
            <div className="md:flex-1 flex flex-col items-center justify-center gap-6">
              <MilkyPresence mood={mood} isThinking={isThinking} />
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <h2 className="text-3xl font-display text-white/90 italic capitalize">{mood}</h2>
                <p className="text-[10px] text-white/30 tracking-[0.5em] uppercase mt-2">Active State</p>
              </motion.div>
            </div>

            {/* Chat Side */}
            <div className="flex-1 w-full max-w-xl h-[60vh] md:h-full flex flex-col pt-16">
              <Chat 
                messages={messages} 
                onSendMessage={handleSendMessage} 
                isThinking={isThinking} 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="w-full py-12 border-t border-white/5 text-center px-4 relative z-10 bg-black">
        <p className="text-white/20 text-xs tracking-widest font-medium uppercase">
          &copy; 2024 Milky Artificial Intelligence Systems. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

