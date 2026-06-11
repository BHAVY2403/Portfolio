import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';

interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  gradient: string;
}

const projectsData: ProjectItem[] = [
  {
    title: 'GenBlox',
    description: 'Developed a Gemini-like AI chatbot capable of generating human-like responses using NLP APIs. Implemented real-time conversational interaction with contextual query handling and an optimized, responsive user interface.',
    tags: ['React', 'API Integration', 'Tailwind CSS', 'NLP'],
    github: 'https://github.com/BHAVY2403/genblox',
    live: 'https://genblox.vercel.app/',
    gradient: 'from-slate-950 via-blue-950 to-cyan-900/60'
  },

  {
    title: 'BMW M5 Frontend',
    description: 'BMW M5 Interactive Showcase Website – Built a responsive BMW M5 landing page with smooth scroll animations, interactive effects, and modern UI design, delivering an engaging and immersive user experience.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Vite'],
    github: 'https://github.com/BHAVY2403/BMW-m5',
    live: 'https://bmw-m5-five.vercel.app/',
    gradient: 'from-slate-950 via-indigo-950 to-cyan-900/40'
  }
];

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

// Custom 3D Tilt Card Wrapper Component
const TiltCard: React.FC<{ children: React.ReactNode; gradient: string }> = ({ children, gradient }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();

    // Get mouse position relative to center of the card
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Cap tilt angles to a maximum of 12 degrees
    const maxTilt = 12;
    const tiltX = -(y / (rect.height / 2)) * maxTilt;
    const tiltY = (x / (rect.width / 2)) * maxTilt;

    setRotateX(tiltX);
    setRotateY(tiltY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${hovered ? 1.02 : 1}, ${hovered ? 1.02 : 1}, 1)`,
        transition: hovered ? 'transform 0.05s ease-out' : 'transform 0.4s ease-out'
      }}
      className="rounded-2xl overflow-hidden glass-card border border-white/5 relative h-full flex flex-col group"
    >
      {/* Dynamic top gradient cover */}
      <div className={`h-40 bg-gradient-to-br ${gradient} p-6 flex flex-col justify-between relative border-b border-cyan-500/10`}>
        {/* Subtle grid pattern for cards */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:15px_15px] opacity-40" />
        <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
        <div className="flex justify-between items-center z-10">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
          </div>
          <span className="w-8 h-8 rounded-lg bg-black/45 backdrop-blur-md border border-white/10 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)]">
            <Sparkles size={16} />
          </span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-6 flex flex-col flex-grow justify-between gap-6">
        {children}
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background blur */}
      <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-cyan-900/10 glow-blur -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <p className="text-sm font-mono tracking-widest text-cyan-400 mb-2">// 04. My Work</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Featured <span className="text-gradient-purple">Projects</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded mt-3" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <TiltCard gradient={project.gradient}>
                {/* Title & Description */}
                <div className="text-left flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Badges & CTA */}
                <div className="flex flex-col gap-4">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[11px] font-mono font-medium px-2.5 py-1 rounded bg-white/5 border border-white/5 text-cyan-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/5 font-mono">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                    >
                      <Github size={14} /> repo/
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-cyan-450 hover:text-cyan-300 transition-colors ml-auto"
                    >
                      live_preview <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
