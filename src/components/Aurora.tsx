import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Aurora: React.FC = () => {
  const { scrollY } = useScroll();

  // Parallax translation shifts the layers vertically at different speeds on scroll
  const y1 = useTransform(scrollY, [0, 4000], [0, -180]);
  const y2 = useTransform(scrollY, [0, 4000], [0, -280]);
  const y3 = useTransform(scrollY, [0, 4000], [0, -100]);
  const y4 = useTransform(scrollY, [0, 4000], [0, -200]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-20 bg-[#000000]">
      {/* Aurora Blob 1: Cyan (#00F5FF) */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-[-15%] left-[-10%] w-[80vw] h-[80vw] md:w-[55vw] md:h-[55vw] rounded-full bg-[#00F5FF]/10 glow-blur animate-[aurora-slow-1_26s_infinite_alternate_ease-in-out]"
      />

      {/* Aurora Blob 2: Purple/Violet (#7C3AED) */}
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[20%] right-[-5%] w-[85vw] h-[85vw] md:w-[60vw] md:h-[60vw] rounded-full bg-[#7C3AED]/12 glow-blur animate-[aurora-slow-2_32s_infinite_alternate_ease-in-out]"
      />

      {/* Aurora Blob 3: Pink (#FF4FD8) */}
      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[-15%] left-[10%] w-[75vw] h-[75vw] md:w-[50vw] md:h-[50vw] rounded-full bg-[#FF4FD8]/9 glow-blur animate-[aurora-slow-3_28s_infinite_alternate_ease-in-out]"
      />

      {/* Aurora Blob 4: Cyan Blend (#00F5FF) */}
      <motion.div
        style={{ y: y4 }}
        className="absolute top-[45%] left-[-15%] w-[65vw] h-[65vw] md:w-[40vw] md:h-[40vw] rounded-full bg-[#00F5FF]/6 glow-blur animate-[aurora-slow-2_22s_infinite_alternate_ease-in-out]"
      />
    </div>
  );
};

export default Aurora;
