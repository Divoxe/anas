import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

const CustomCursor = () => {
  const { settings } = useTheme();
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 250 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!settings.enableCustomCursor) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsHidden(false);

      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A'
      );
    };

    const handleMouseLeave = () => setIsHidden(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [settings.enableCustomCursor]);

  if (!settings.enableCustomCursor || isHidden) return null;

  return (
    <motion.div
      style={{
        left: cursorX,
        top: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="fixed pointer-events-none z-[100] w-8 h-8 rounded-full border-2 mix-blend-difference hidden md:block"
      animate={{
        scale: isPointer ? 1.5 : 1,
        backgroundColor: isPointer ? `${settings.primaryColor}22` : 'transparent',
        borderColor: settings.primaryColor,
      }}
    >
      <div 
        className="absolute inset-0 rounded-full blur-md opacity-30" 
        style={{ backgroundColor: settings.primaryColor }} 
      />
    </motion.div>
  );
};

export default CustomCursor;
