/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Coffee, Moon, Sun, Trash2, Github, Star, Sparkles } from 'lucide-react';

export default function App() {
  const [happiness, setHappiness] = useState(80);
  const [hunger, setHunger] = useState(30);
  const [energy, setEnergy] = useState(100);
  const [isSleeping, setIsSleeping] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  // Simulation loop
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isSleeping) {
        setHunger((prev) => Math.min(100, prev + 1));
        setEnergy((prev) => Math.max(0, prev - 0.5));
        if (hunger > 70 || energy < 30) {
          setHappiness((prev) => Math.max(0, prev - 0.5));
        }
      } else {
        setEnergy((prev) => Math.min(100, prev + 2));
        setHunger((prev) => Math.min(100, prev + 0.2));
        if (energy >= 100) setIsSleeping(false);
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [isSleeping, hunger, energy]);

  const triggerAction = (action: string, type: 'happiness' | 'hunger' | 'energy', value: number) => {
    setLastAction(action);
    if (type === 'happiness') setHappiness((prev) => Math.min(100, prev + value));
    if (type === 'hunger') setHunger((prev) => Math.max(0, prev - value));
    if (type === 'energy') setEnergy((prev) => Math.min(100, prev + value));

    // Spawn sparkles
    const newParticle = { id: Date.now(), x: Math.random() * 200 - 100, y: Math.random() * -100 };
    setParticles((prev) => [...prev, newParticle]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
    }, 1000);

    setTimeout(() => setLastAction(null), 2000);
  };

  const getMood = () => {
    if (isSleeping) return '😴';
    if (happiness > 80) return '✨';
    if (happiness > 50) return '😊';
    if (happiness > 20) return '🥺';
    return '😭';
  };

  const getBlobColor = () => {
    if (isSleeping) return 'bg-[#E2E8F0]';
    if (happiness > 80) return 'bg-[#FFD1DC]';
    if (happiness > 50) return 'bg-[#FFF0F3]';
    return 'bg-[#FEE2E2]';
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 flex items-center justify-center p-4 relative overflow-hidden ${isSleeping ? 'bg-[#1A1C2C]' : 'bg-[#FFF5F7]'}`}>
      
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ x: [-20, 20, -20] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className={`absolute top-20 left-[10%] w-32 h-12 rounded-full blur-2xl ${isSleeping ? 'bg-indigo-950/20' : 'bg-pink-200/40'}`} 
        />
        <motion.div 
          animate={{ x: [20, -20, 20] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className={`absolute bottom-40 right-[15%] w-48 h-12 rounded-full blur-2xl ${isSleeping ? 'bg-indigo-950/20' : 'bg-pink-200/40'}`} 
        />
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        
        {/* Header */}
        <header className="text-center space-y-2">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`text-4xl font-bold tracking-tight ${isSleeping ? 'text-white' : 'text-[#FF8FA3]'}`}
          >
            Mochi's Garden
          </motion.h1>
          <p className={`${isSleeping ? 'text-slate-400' : 'text-slate-500'} font-medium`}>
            {isSleeping ? "Mochi is resting..." : "Your cute little companion"}
          </p>
        </header>

        {/* Mochi Display */}
        <div className="relative flex justify-center py-12">
          <AnimatePresence>
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
                animate={{ scale: 1.5, opacity: 0, x: p.x, y: p.y }}
                className="absolute"
              >
                <Sparkles className="text-yellow-400 fill-yellow-400 w-6 h-6" />
              </motion.div>
            ))}
          </AnimatePresence>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => triggerAction('Teehee!', 'happiness', 5)}
              animate={{
                y: isSleeping ? [0, 5, 0] : [0, -15, 0],
                scaleX: isSleeping ? [1, 1.05, 1] : [1, 0.98, 1],
              }}
              transition={{
                duration: isSleeping ? 4 : 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className={`w-48 h-48 rounded-full relative shadow-2xl flex items-center justify-center transition-colors duration-700 cursor-pointer ${getBlobColor()}`}
              style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
            >
            {/* Eyes */}
            <div className="flex gap-8 absolute top-1/3">
              <motion.div 
                animate={{ scaleX: isSleeping ? 1 : [1, 1.1, 1] }} 
                className={`w-3 h-3 rounded-full ${isSleeping ? 'bg-slate-400 h-1' : 'bg-[#4A4E69]'}`} 
              />
              <motion.div 
                animate={{ scaleX: isSleeping ? 1 : [1, 1.1, 1] }} 
                className={`w-3 h-3 rounded-full ${isSleeping ? 'bg-slate-400 h-1' : 'bg-[#4A4E69]'}`} 
              />
            </div>
            
            {/* Mouth/Mochi Shape */}
            <div className="absolute top-1/2 mt-2 text-3xl select-none">
              {getMood()}
            </div>

            {/* Blush */}
            {!isSleeping && (
              <div className="flex justify-between w-3/4 absolute top-1/2 mt-1 opacity-30">
                <div className="w-4 h-2 bg-pink-400 rounded-full blur-[2px]" />
                <div className="w-4 h-2 bg-pink-400 rounded-full blur-[2px]" />
              </div>
            )}
          </motion.div>

          {/* Activity Text Bubble */}
          <AnimatePresence>
            {lastAction && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: -50 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute top-0 px-4 py-2 bg-white rounded-full shadow-lg border-2 border-[#FFD1DC] font-bold text-[#FF8FA3]"
              >
                {lastAction}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 kawaii-card p-6">
          <Stat name="Happiness" value={happiness} color="bg-rose-400" icon={<Heart size={14} />} isDark={isSleeping} />
          <Stat name="Hunger" value={100 - hunger} color="bg-orange-400" icon={<Coffee size={14} />} label="Fullness" isDark={isSleeping} />
          <Stat name="Energy" value={energy} color="bg-sky-400" icon={<Sparkles size={14} />} isDark={isSleeping} />
        </div>

        {/* Controls */}
        <div className="flex justify-center flex-wrap gap-4">
          <button
            onClick={() => triggerAction('Yum!', 'hunger', 20)}
            disabled={isSleeping}
            className="kawaii-button bg-white text-[#FF8FA3] border-b-4 border-[#FFD1DC] hover:bg-[#FFF0F3] disabled:opacity-50"
            id="feed-btn"
          >
            <Coffee size={20} /> Feed
          </button>
          
          <button
            onClick={() => triggerAction('Yay!', 'happiness', 15)}
            disabled={isSleeping}
            className="kawaii-button bg-[#FF8FA3] text-white border-b-4 border-[#D9778A] hover:brightness-110 disabled:opacity-50"
            id="play-btn"
          >
            <Heart size={20} /> Play
          </button>

          <button
            onClick={() => setIsSleeping(!isSleeping)}
            className={`kawaii-button border-b-4 ${isSleeping 
              ? 'bg-[#4A4E69] text-white border-[#2D3047] ' 
              : 'bg-white text-[#4A4E69] border-[#E2E8F0] hover:bg-slate-50'}`}
            id="sleep-btn"
          >
            {isSleeping ? <Sun size={20} /> : <Moon size={20} />}
            {isSleeping ? 'Wake Up' : 'Sleep'}
          </button>
        </div>

        {/* Footer */}
        <footer className={`text-center pt-8 text-xs font-medium uppercase tracking-widest ${isSleeping ? 'text-slate-600' : 'text-[#FFD1DC]'}`}>
          Built with Love & Sparkles
        </footer>
      </div>
    </div>
  );
}

function Stat({ name, value, color, icon, label, isDark }: { name: string; value: number; color: string; icon: React.ReactNode; label?: string; isDark?: boolean }) {
  return (
    <div className="space-y-2">
      <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tighter ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        {icon}
        {label || name}
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-50">
        <motion.div
          animate={{ width: `${value}%` }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}
