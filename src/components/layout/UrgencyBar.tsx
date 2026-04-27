import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const UrgencyBar = () => {
  const { settings } = useTheme();
  const [timeLeft, setTimeLeft] = useState('');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!settings.enableUrgencyBar) return;

    const calculateTime = () => {
      const now = new Date().getTime();
      const end = new Date(settings.urgencyEndDate).getTime();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft('OFFER ENDED');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    };

    const timer = setInterval(calculateTime, 1000);
    calculateTime();
    return () => clearInterval(timer);
  }, [settings]);

  if (!settings.enableUrgencyBar || !visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="relative z-[60] bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 text-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex-1" />
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap">
            <span className="hidden sm:inline opacity-90">{settings.urgencyText}</span>
            <div className="flex items-center gap-2 bg-black/20 px-3 py-1 rounded-full border border-white/10">
              <Clock className="w-3 h-3 text-blue-400" />
              <span>{timeLeft}</span>
            </div>
          </div>
          <div className="flex-1 flex justify-end">
            <button onClick={() => setVisible(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default UrgencyBar;
