import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Aurora from './components/Aurora';
import WelcomePreloader from './components/WelcomePreloader';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoadedFinished, setIsLoadedFinished] = useState(false);

  // Lock scroll during welcome animation and reveal transition, then release
  useEffect(() => {
    if (!isLoadedFinished) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [isLoadedFinished]);

  return (
    <div className="relative min-h-screen font-sans bg-black text-slate-200 overflow-x-hidden">

      {/* 1. Multilingual Welcome Preloader (Exits with a smooth sliding up and blur fade transition) */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              y: '-100%',
              filter: 'blur(20px)',
              opacity: 0
            }}
            transition={{
              duration: 1.2,
              ease: [0.76, 0, 0.24, 1]
            }}
            className="fixed inset-0 z-50 bg-black"
          >
            <WelcomePreloader onComplete={() => setIsLoaded(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Content (Reveals with a gentle scale, fade, and de-blur transition) */}
      {isLoaded && <Navbar />}
      {isLoaded && (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
            filter: 'blur(12px)'
          }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)'
          }}
          transition={{
            duration: 1.4,
            ease: [0.16, 1, 0.3, 1], // Apple-style custom ease-out curve (long smooth deceleration)
            delay: 0.1
          }}
          onAnimationComplete={() => setIsLoadedFinished(true)}
          className="w-full h-full relative z-10 bg-brand-abyss"
        >
          {/* Visual noise texture for premium aesthetic feel */}
          <div className="noise-overlay" />

          {/* Subtle grid background pattern */}
          <div className="fixed inset-0 grid-background pointer-events-none -z-10" />

          {/* Layered animated aurora background with smooth parallax motion */}
          <Aurora />



          {/* Portfolio Sections */}
          <main className="relative z-10 flex flex-col">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </motion.div>
      )}
    </div>
  );
}

export default App;
