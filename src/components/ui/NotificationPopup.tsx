import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, X, Zap } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const NotificationPopup = () => {
  const { settings } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (settings.enableNotifications) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [settings.enableNotifications]);

  if (!settings.enableNotifications) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed bottom-10 right-10 z-[100] max-w-xs w-full"
        >
          <div className="glass p-6 pr-10 relative overflow-hidden group border-blue-500/30">
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 shadow-[0_0_15px_#3b82f6]" />
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 text-slate-600 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>

            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 flex-shrink-0 animate-pulse">
                  <Bell size={18} />
               </div>
               <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-1">Signal Alert</h4>
                  <p className="text-xs font-bold leading-relaxed text-slate-300">
                    {settings.notificationMessage || "High-speed digital infrastructure synchronization active."}
                  </p>
               </div>
            </div>
            
            <div className="mt-4 flex justify-end">
               <div className="text-[8px] font-black uppercase tracking-widest text-slate-700">Protocol Secure</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NotificationPopup;
