import React, { useState, useRef, useMemo } from 'react';
import { motion, useScroll, useSpring, MotionValue } from 'framer-motion';
import { ArrowRight, MousePointerClick } from 'lucide-react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import CanvasContainer from './CanvasContainer';

const Github: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// 3D Scene component for the Hero Section: Interactive Constellation Node Network
const InteractiveNetwork: React.FC<{
  scrollYProgress: MotionValue<number>;
}> = ({ scrollYProgress }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const [hovered, setHovered] = useState(false);

  const particleCount = 120;
  const maxLines = 450;
  const connectionDist = 1.25;

  // Create initial positions and velocities
  const [positions, velocities, linePositions, lineColors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const vels = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 5.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5.5;

      vels[i * 3] = (Math.random() - 0.5) * 0.006;
      vels[i * 3 + 1] = (Math.random() - 0.5) * 0.006;
      vels[i * 3 + 2] = (Math.random() - 0.5) * 0.006;
    }

    const linePos = new Float32Array(maxLines * 2 * 3);
    const lineCol = new Float32Array(maxLines * 2 * 3);

    return [pos, vels, linePos, lineCol];
  }, []);

  // Frame-loop animations reacting to cursor coordinates and updating network nodes
  useFrame((state) => {
    if (!pointsRef.current || !linesRef.current) return;

    // Get scroll progress (0 to 1) and map to camera position/rotation
    const p = scrollYProgress.get();
    state.camera.position.z = THREE.MathUtils.lerp(5, -3.5, p);
    state.camera.rotation.z = THREE.MathUtils.lerp(0, Math.PI * 0.15, p);

    // Fade out particles/lines opacity as camera moves past (p = 0.7 to 1.0)
    const fadeOpacity = p > 0.7 ? THREE.MathUtils.lerp(1, 0, (p - 0.7) / 0.3) : 1;
    if (pointsRef.current.material) {
      (pointsRef.current.material as THREE.PointsMaterial).opacity = (hovered ? 0.95 : 0.75) * fadeOpacity;
    }
    if (linesRef.current.material) {
      (linesRef.current.material as THREE.LineBasicMaterial).opacity = fadeOpacity;
    }

    const pointsGeom = pointsRef.current.geometry;
    const linesGeom = linesRef.current.geometry;

    const posAttr = pointsGeom.getAttribute('position') as THREE.BufferAttribute;
    const linePosAttr = linesGeom.getAttribute('position') as THREE.BufferAttribute;
    const lineColAttr = linesGeom.getAttribute('color') as THREE.BufferAttribute;

    const pointer = state.pointer; // mouse coordinates (-1 to 1)

    // Mouse coords transformed to approximate 3D world space coordinates
    const mouseX = pointer.x * 3.0;
    const mouseY = pointer.y * 3.0;

    let lineIdx = 0;

    // Update particle positions
    for (let i = 0; i < particleCount; i++) {
      let x = posAttr.getX(i);
      let y = posAttr.getY(i);
      let z = posAttr.getZ(i);

      let vx = velocities[i * 3];
      let vy = velocities[i * 3 + 1];
      let vz = velocities[i * 3 + 2];

      // Update position with velocity
      x += vx;
      y += vy;
      z += vz;

      // Interact with mouse: pull nodes slightly if close
      const dx = mouseX - x;
      const dy = mouseY - y;
      const distToMouse = Math.sqrt(dx * dx + dy * dy);
      if (distToMouse < 2.2) {
        x += dx * 0.004;
        y += dy * 0.004;
      }

      // Boundaries check (bounce inside a 3D box of size 6x6x6)
      const boxLimit = 2.8;
      if (Math.abs(x) > boxLimit) velocities[i * 3] *= -1;
      if (Math.abs(y) > boxLimit) velocities[i * 3 + 1] *= -1;
      if (Math.abs(z) > boxLimit) velocities[i * 3 + 2] *= -1;

      posAttr.setXYZ(i, x, y, z);
    }

    posAttr.needsUpdate = true;

    // Find connections
    for (let i = 0; i < particleCount; i++) {
      const x1 = posAttr.getX(i);
      const y1 = posAttr.getY(i);
      const z1 = posAttr.getZ(i);

      for (let j = i + 1; j < particleCount; j++) {
        if (lineIdx >= maxLines) break;

        const x2 = posAttr.getX(j);
        const y2 = posAttr.getY(j);
        const z2 = posAttr.getZ(j);

        const dx = x1 - x2;
        const dy = y1 - y2;
        const dz = z1 - z2;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionDist) {
          // Add line segment
          linePosAttr.setXYZ(lineIdx * 2, x1, y1, z1);
          linePosAttr.setXYZ(lineIdx * 2 + 1, x2, y2, z2);

          // Color/Opacity based on distance: fade out as they get further apart
          const alpha = (1.0 - dist / connectionDist) * 0.45;

          // Cyan (#00f0ff) and Electric Blue (#3b82f6) blend
          lineColAttr.setXYZ(lineIdx * 2, 0.0, 0.8 * alpha, 1.0 * alpha);
          lineColAttr.setXYZ(lineIdx * 2 + 1, 0.0, 0.4 * alpha, 1.0 * alpha);

          lineIdx++;
        }
      }
    }

    // Clear unused segments to hide them
    for (let i = lineIdx; i < maxLines; i++) {
      linePosAttr.setXYZ(i * 2, 0, 0, 0);
      linePosAttr.setXYZ(i * 2 + 1, 0, 0, 0);
      lineColAttr.setXYZ(i * 2, 0, 0, 0);
      lineColAttr.setXYZ(i * 2 + 1, 0, 0, 0);
    }

    linePosAttr.needsUpdate = true;
    lineColAttr.needsUpdate = true;

    // Slow overall drift
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    linesRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <>
      <ambientLight intensity={0.6} />

      {/* Nodes (Floating Points) */}
      <points
        ref={pointsRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          color="#00f0ff"
          sizeAttenuation={true}
          transparent={true}
          opacity={hovered ? 0.95 : 0.75}
        />
      </points>

      {/* Network Connections */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors={true}
          transparent={true}
          blending={THREE.AdditiveBlending}
          linewidth={1}
        />
      </lineSegments>

      <Sparkles
        count={65}
        scale={4}
        size={hovered ? 3.0 : 2.0}
        speed={0.2}
        color={hovered ? '#00f0ff' : '#0055ff'}
      />
    </>
  );
};

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothScrollY = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 80,
    restDelta: 0.001
  });

  return (
    <section
      ref={containerRef}
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 px-6 md:px-12 overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyan-600/10 glow-blur -z-10" />
      <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] rounded-full bg-blue-600/10 glow-blur -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Typography and Details */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col gap-6 text-left"
        >
          {/* Greeting tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm font-semibold max-w-fit">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Software Engineer & Full-Stack Developer
          </div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.15]"
          >
            Building Scalable <br />
            <span className="relative inline-block mt-2">
              {/* Soft ambient glow around the text that reacts to moving gradient */}
              <span className="absolute inset-0 select-none pointer-events-none blur-2xl opacity-60 aurora-text-sweep" aria-hidden="true">
                Digital Solutions
              </span>
              <span className="relative z-10 aurora-text-sweep font-black drop-shadow-[0_0_10px_rgba(0,245,255,0.2)]">
                Digital Solutions
              </span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-slate-400 max-w-xl leading-relaxed">
            Hi, I'm <strong className="text-white">Bhavy Dhariwal</strong>, an Information Technology B.Tech student with strong foundations in full-stack engineering, data structures, and problem-solving. Proactive learner and developer based in Delhi NCR.
          </p>

          {/* Buttons and Social Links */}
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-black font-bold border border-cyan-400/30 transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
            >
              Explore Projects <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-950/20 text-white font-semibold transition-all duration-300"
            >
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-4 mt-6 text-slate-500">
            <a
              href="https://github.com/BHAVY2403"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-300"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/bhavy55"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
            <span className="w-8 h-[1px] bg-slate-800" />
            <span className="text-xs uppercase tracking-wider font-semibold">Connect with me</span>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-6 pt-8 mt-4 border-t border-slate-900">
            <div>
              <p className="text-2xl md:text-3xl font-bold text-white">2026</p>
              <p className="text-xs md:text-sm text-slate-500 uppercase tracking-wider">IT B.Tech Grad</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-white">5+</p>
              <p className="text-xs md:text-sm text-slate-500 uppercase tracking-wider">Core Skills</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-white">SIH'23</p>
              <p className="text-xs md:text-sm text-slate-500 uppercase tracking-wider">Team Leader</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Interactive Constellation network */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="w-full h-[400px] md:h-[550px] relative flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {/* Subtle click indicator tag */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 border border-white/5 backdrop-blur-md text-xs text-cyan-300 pointer-events-none select-none">
            <MousePointerClick size={12} className="animate-bounce" />
            Interact with network!
          </div>

          <CanvasContainer>
            <InteractiveNetwork scrollYProgress={smoothScrollY} />
          </CanvasContainer>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
