import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';

interface CanvasContainerProps {
  children: React.ReactNode;
  className?: string;
}

const CanvasContainer: React.FC<CanvasContainerProps> = ({ children, className = '' }) => {
  return (
    <div className={`w-full h-full relative ${className}`}>
      <Suspense fallback={
        <div className="absolute inset-0 flex flex-col items-center justify-center text-purple-400 font-medium z-10">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500 mb-2"></div>
          <span className="text-sm tracking-widest uppercase">Loading 3D Scene...</span>
        </div>
      }>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          {children}
        </Canvas>
      </Suspense>
    </div>
  );
};

export default CanvasContainer;
