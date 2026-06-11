import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const introPhrases = [
  "Crafting interactive digital solutions",
  "Blending creative frontend design",
  "With scalable 3D engineering",
  "Welcome to my portfolio"
];

interface WelcomePreloaderProps {
  onComplete: () => void;
}

const WelcomePreloader: React.FC<WelcomePreloaderProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index === introPhrases.length - 1) {
      // Allow the final phrase to be readable before fading the preloader out
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Fast phase transition so user doesn't wait too long
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [index, onComplete]);

  return (
    <div className="w-full h-full bg-black flex items-center justify-center select-none pointer-events-none px-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1] // Premium ease-out cubic curve (Apple-inspired)
          }}
          className="text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white font-sans text-center flex flex-wrap items-center justify-center gap-x-3 gap-y-2 max-w-4xl"
        >
          <span>{introPhrases[index]}</span>
          {/* Glowing cyan indicator dot */}
          <span className="w-3 h-3 rounded-full bg-cyan-400 inline-block animate-pulse shadow-[0_0_12px_rgba(34,211,238,0.6)] flex-shrink-0" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default WelcomePreloader;
