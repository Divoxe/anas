import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Zap, ArrowRight, Play } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const HeroSlider = () => {
  const { slides, settings } = useTheme();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) return null;

  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className={`absolute inset-0 bg-gradient-to-br ${slides[current].bgGradient} z-0`}
        />
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <div className="order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6 tracking-wider uppercase">
                {settings.siteName} Premium
              </div>

              <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-6">
                {slides[current].title.split(' ').map((word, i) => (
                  <span key={i} className={i % 2 !== 0 ? 'neon-text' : ''}>{word} </span>
                ))}
              </h1>

              <p className="text-xl text-slate-400 max-w-lg mb-10 leading-relaxed dark:text-slate-400 light:text-slate-600">
                {slides[current].subtitle}
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-xl"
                >
                  {slides[current].ctaText}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <button className="flex items-center gap-3 px-8 py-4 glass border-white/10 font-bold rounded-2xl hover:bg-white/5 transition-all dark:text-white text-slate-900">
                  <Play className="w-5 h-5" fill="currentColor" />
                  Guide
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="order-1 lg:order-2 flex justify-center">
          <motion.div
             animate={{ rotateY: 10, rotateX: -10, y: [0, -20, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
             className="w-full max-w-md aspect-square glass shadow-2xl relative overflow-hidden flex items-center justify-center group"
          >
             <Zap className="w-48 h-48 text-blue-500/20 group-hover:text-blue-500/40 transition-colors" fill="currentColor" />
             <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
         {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${current === i ? 'w-12 bg-blue-600' : 'w-2 bg-white/20 hover:bg-white/40'}`}
            />
         ))}
      </div>
    </section>
  );
};

export default HeroSlider;
