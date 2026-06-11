import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Files, Play, Trash2, Folder, FolderOpen, FileCode, CheckCircle2 } from 'lucide-react';

type Tab = 'skills.ts' | 'experience.json' | 'terminal.sh';

// 2D Interactive Neural Network "Tech Ecosystem" Component
const TechEcosystem: React.FC<{
  hoveredItem: string | null;
  onHoverItem: (key: string | null) => void;
}> = ({ hoveredItem, onHoverItem }) => {
  const skills = [
    { name: 'React', angle: 0 },
    { name: 'Next.js', angle: 36 },
    { name: 'Java', angle: 72 },
    { name: 'TypeScript', angle: 108 },
    { name: 'SQL', angle: 144 },
    { name: 'Node.js', angle: 180 },
    { name: 'Git', angle: 216 },
    { name: 'Tailwind CSS', angle: 252 },
    { name: 'MongoDB', angle: 288 },
    { name: 'REST APIs', angle: 324 }
  ];

  const centerX = 220;
  const centerY = 220;
  const radius = 155;

  return (
    <div className="relative w-[440px] h-[440px] flex items-center justify-center bg-transparent mx-auto scale-90 sm:scale-100">
      {/* SVG Synapses connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 440 440" preserveAspectRatio="xMidYMid meet">
        {skills.map((skill, idx) => {
          const theta = (skill.angle * Math.PI) / 180;
          const nodeX = centerX + radius * Math.cos(theta);
          const nodeY = centerY + radius * Math.sin(theta);
          const isHighlighted = hoveredItem === skill.name;

          return (
            <g key={idx}>
              {/* Synapse Connection Line */}
              <line
                x1={centerX}
                y1={centerY}
                x2={nodeX}
                y2={nodeY}
                className={`stroke-[1.5] transition-all duration-300 ${isHighlighted
                    ? 'stroke-cyan-400 opacity-90'
                    : 'stroke-cyan-500/15 opacity-40'
                  }`}
                style={{
                  filter: isHighlighted ? 'drop-shadow(0 0 4px rgba(6,182,212,0.5))' : 'none'
                }}
              />
              {/* Pulsing signal dot travelling from center to node */}
              <motion.circle
                cx={centerX}
                cy={centerY}
                r="3.5"
                fill="#00F5FF"
                animate={{
                  cx: [centerX, nodeX],
                  cy: [centerY, nodeY],
                  opacity: [0.2, 1, 0.2]
                }}
                transition={{
                  duration: 2.2 + (idx % 3) * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.15
                }}
                style={{
                  filter: 'drop-shadow(0 0 4px #00F5FF)'
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* Center Node: Bhavy Dhariwal */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
        style={{ left: `${centerX}px`, top: `${centerY}px` }}
      >
        <motion.div
          animate={{
            scale: [1, 1.02, 1],
            boxShadow: [
              "0 0 20px rgba(6,182,212,0.25), inset 0 0 10px rgba(6,182,212,0.15)",
              "0 0 35px rgba(6,182,212,0.45), inset 0 0 15px rgba(6,182,212,0.25)",
              "0 0 20px rgba(6,182,212,0.25), inset 0 0 10px rgba(6,182,212,0.15)"
            ]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          onMouseEnter={() => onHoverItem('Bhavy Dhariwal')}
          onMouseLeave={() => onHoverItem(null)}
          className="w-28 h-28 rounded-full border border-cyan-400 bg-slate-950 flex flex-col items-center justify-center text-center p-3 cursor-pointer shadow-lg select-none"
        >
          <span className="text-[10px] font-mono text-cyan-400 font-semibold tracking-wider">&lt;core&gt;</span>
          <span className="text-xs font-bold text-white leading-tight mt-0.5 font-mono">Bhavy D.</span>
          <span className="text-[9px] text-slate-500 font-mono mt-0.5">Software Eng</span>
        </motion.div>
      </div>

      {/* Surrounding Skill Nodes */}
      {skills.map((skill, idx) => {
        const theta = (skill.angle * Math.PI) / 180;
        const nodeX = centerX + radius * Math.cos(theta);
        const nodeY = centerY + radius * Math.sin(theta);
        const isHighlighted = hoveredItem === skill.name;

        return (
          <div
            key={idx}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
            style={{ left: `${nodeX}px`, top: `${nodeY}px` }}
          >
            <motion.div
              onMouseEnter={() => onHoverItem(skill.name)}
              onMouseLeave={() => onHoverItem(null)}
              animate={{
                x: [0, Math.sin(idx * 2) * 3, Math.cos(idx * 2) * 3, 0],
                y: [0, Math.cos(idx * 2) * 3, Math.sin(idx * 2) * 3, 0]
              }}
              transition={{
                duration: 7 + (idx % 3) * 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className={`px-2.5 py-1 rounded-md border text-[10px] font-mono select-none cursor-pointer transition-all duration-300 ${isHighlighted
                  ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.35)] scale-110 font-bold'
                  : 'bg-[#030712]/90 border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400'
                }`}
            >
              {skill.name}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};

const CodeEditorMockup: React.FC<{
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  hoveredItem: string | null;
  handleHover: (key: string) => void;
  clearHover: () => void;
  terminalLogs: string[];
  isTyping: boolean;
  runTerminalCommand: (cmd: 'run_skills' | 'cat_intro' | 'clear') => void;
  terminalEndRef: React.RefObject<HTMLDivElement | null>;
  hoveredDetail: string;
}> = ({
  activeTab,
  setActiveTab,
  hoveredItem,
  handleHover,
  clearHover,
  terminalLogs,
  isTyping,
  runTerminalCommand,
  terminalEndRef,
  hoveredDetail
}) => {
    return (
      <div className="w-full h-full rounded-2xl border border-white/10 bg-[#030712]/80 backdrop-blur-md overflow-hidden shadow-2xl relative grid grid-cols-1 md:grid-cols-12 min-h-[500px]">

        {/* 1. VS Code Left Sidebar (Activity Bar) - Hidden on mobile */}
        <div className="col-span-1 hidden md:flex flex-col justify-between items-center py-4 bg-slate-950 border-r border-white/5 text-slate-500">
          <div className="flex flex-col gap-6 items-center">
            <div className="text-cyan-400 cursor-pointer p-1" title="Explorer">
              <Files size={22} />
            </div>
            <div className="hover:text-slate-300 cursor-pointer p-1 transition-colors" title="Search">
              <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <div className="hover:text-slate-300 cursor-pointer p-1 transition-colors" title="Source Control">
              <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
            </div>
            <div className="hover:text-slate-300 cursor-pointer p-1 transition-colors" title="Extensions">
              <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 15a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-3z" /></svg>
            </div>
          </div>
          <div className="flex flex-col gap-4 items-center">
            <div className="hover:text-slate-300 cursor-pointer transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
          </div>
        </div>

        {/* 2. File Directory Pane - Hidden on mobile */}
        <div className="col-span-3 hidden md:flex flex-col text-xs text-slate-400 bg-[#090d16]/70 border-r border-white/5 py-4 px-3 text-left">
          <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 mb-4 pl-1">Explorer</span>

          <div className="flex items-center gap-1 text-slate-300 font-semibold mb-2">
            <FolderOpen size={14} className="text-cyan-400" />
            <span>portfolio</span>
          </div>

          <div className="flex flex-col gap-1.5 pl-3 border-l border-white/5 ml-1.5">
            <div className="flex items-center gap-1 text-slate-400">
              <Folder size={12} />
              <span>src</span>
            </div>

            <div className="flex flex-col gap-1 pl-3 border-l border-white/5 ml-1.5">
              <button
                onClick={() => setActiveTab('skills.ts')}
                className={`flex items-center gap-1.5 py-0.5 px-1.5 rounded transition-colors text-left w-full cursor-pointer ${activeTab === 'skills.ts' ? 'bg-cyan-500/10 text-cyan-300' : 'hover:bg-white/5 text-slate-400'
                  }`}
              >
                <FileCode size={11} className="text-blue-400" />
                <span>skills.ts</span>
              </button>

              <button
                onClick={() => setActiveTab('experience.json')}
                className={`flex items-center gap-1.5 py-0.5 px-1.5 rounded transition-colors text-left w-full cursor-pointer ${activeTab === 'experience.json' ? 'bg-cyan-500/10 text-cyan-300' : 'hover:bg-white/5 text-slate-400'
                  }`}
              >
                <FileCode size={11} className="text-yellow-400" />
                <span>experience.json</span>
              </button>

              <button
                onClick={() => setActiveTab('terminal.sh')}
                className={`flex items-center gap-1.5 py-0.5 px-1.5 rounded transition-colors text-left w-full cursor-pointer ${activeTab === 'terminal.sh' ? 'bg-cyan-500/10 text-cyan-300' : 'hover:bg-white/5 text-slate-400'
                  }`}
              >
                <Terminal size={11} className="text-emerald-400" />
                <span>terminal.sh</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Main Editor Window */}
        <div className="col-span-12 md:col-span-8 flex flex-col bg-[#030712]/45">

          {/* Tab Bar Header */}
          <div className="flex bg-[#050912]/80 border-b border-white/5 text-xs text-slate-400 overflow-x-auto">
            <button
              onClick={() => setActiveTab('skills.ts')}
              className={`flex items-center gap-1.5 px-4 py-2.5 border-r border-white/5 transition-all text-left font-mono cursor-pointer ${activeTab === 'skills.ts'
                  ? 'bg-[#030712] text-cyan-300 border-t border-t-cyan-400'
                  : 'bg-transparent hover:bg-white/5 hover:text-slate-300'
                }`}
            >
              <span className="text-blue-400 font-bold">TS</span>
              <span>skills.ts</span>
            </button>

            <button
              onClick={() => setActiveTab('experience.json')}
              className={`flex items-center gap-1.5 px-4 py-2.5 border-r border-white/5 transition-all text-left font-mono cursor-pointer ${activeTab === 'experience.json'
                  ? 'bg-[#030712] text-cyan-300 border-t border-t-cyan-400'
                  : 'bg-transparent hover:bg-white/5 hover:text-slate-300'
                }`}
            >
              <span className="text-yellow-500 font-bold">{ }</span>
              <span>experience.json</span>
            </button>

            <button
              onClick={() => setActiveTab('terminal.sh')}
              className={`flex items-center gap-1.5 px-4 py-2.5 border-r border-white/5 transition-all text-left font-mono cursor-pointer ${activeTab === 'terminal.sh'
                  ? 'bg-[#030712] text-cyan-300 border-t border-t-cyan-400'
                  : 'bg-transparent hover:bg-white/5 hover:text-slate-300'
                }`}
            >
              <Terminal size={12} className="text-emerald-400" />
              <span>terminal.sh</span>
            </button>
          </div>

          {/* Quick Actions Panel for Terminal */}
          {activeTab === 'terminal.sh' && (
            <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-950/40 border-b border-white/5 text-[11px] font-mono justify-start">
              <span className="text-slate-500 uppercase font-semibold pl-1">Tasks:</span>
              <button
                onClick={() => runTerminalCommand('run_skills')}
                disabled={isTyping}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-900 text-black font-bold transition-colors cursor-pointer"
              >
                <Play size={10} /> npm run skills
              </button>
              <button
                onClick={() => runTerminalCommand('cat_intro')}
                disabled={isTyping}
                className="flex items-center gap-1 px-2.5 py-1 rounded border border-white/10 hover:bg-white/5 text-slate-300 transition-all cursor-pointer"
              >
                cat intro.txt
              </button>
              <button
                onClick={() => runTerminalCommand('clear')}
                disabled={isTyping}
                className="flex items-center gap-1 px-2.5 py-1 rounded border border-red-500/20 hover:bg-red-500/10 text-red-400 transition-all cursor-pointer ml-auto"
              >
                <Trash2 size={10} /> clear
              </button>
            </div>
          )}

          {/* Code Content Container */}
          <div className="p-5 overflow-y-auto flex-grow font-mono text-xs md:text-sm text-slate-300 select-text flex min-h-[360px]">

            <AnimatePresence mode="wait">
              {activeTab === 'skills.ts' && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex gap-4 w-full text-left"
                >
                  {/* Line numbers */}
                  <div className="text-slate-600 select-none text-right flex flex-col pr-2 border-r border-slate-900 leading-6">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <span key={i}>{i + 1}</span>
                    ))}
                  </div>

                  {/* Source Code */}
                  <div className="leading-6 flex-grow text-[11px] md:text-xs">
                    <div>
                      <span className="text-pink-400 font-semibold">import</span> {"{"} <span className="text-blue-400">Developer</span> {"}"} <span className="text-pink-400 font-semibold">from</span> <span className="text-emerald-300">"bhavy"</span>;
                    </div>
                    <div className="mt-1">
                      <span className="text-pink-400 font-semibold">const</span> <span className="text-blue-400">developer</span>: <span className="text-cyan-400 font-semibold">Developer</span> = {"{"}
                    </div>
                    <div className="pl-4">
                      <span className="text-cyan-400">name</span>:{" "}
                      <span
                        onMouseEnter={() => handleHover('Bhavy Dhariwal')}
                        onMouseLeave={clearHover}
                        className={`text-emerald-300 cursor-help transition-all py-0.5 rounded px-1 ${hoveredItem === 'Bhavy Dhariwal' ? 'bg-cyan-500/10 border-b border-b-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-white' : 'hover:bg-white/5'
                          }`}
                      >
                        "Bhavy Dhariwal"
                      </span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-cyan-400">dsaProficiency</span>:{" "}
                      <span
                        onMouseEnter={() => handleHover('90')}
                        onMouseLeave={clearHover}
                        className={`text-yellow-400 font-semibold cursor-help transition-all py-0.5 rounded px-1 ${hoveredItem === '90' ? 'bg-cyan-500/10 border-b border-b-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-white' : 'hover:bg-white/5'
                          }`}
                      >
                        90
                      </span>, <span className="text-slate-500">// OOP & Complexity Analysis</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-cyan-400">languages</span>: <span className="text-purple-300">[</span>
                      {['Java', 'TypeScript', 'JavaScript', 'SQL'].map((lang, idx) => (
                        <React.Fragment key={lang}>
                          {idx > 0 && <span className="text-slate-400">, </span>}
                          <span
                            onMouseEnter={() => handleHover(lang)}
                            onMouseLeave={clearHover}
                            className={`text-emerald-300 cursor-help transition-all py-0.5 rounded px-1 ${hoveredItem === lang ? 'bg-cyan-500/10 border-b border-b-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-white' : 'hover:bg-white/5'
                              }`}
                          >
                            "{lang}"
                          </span>
                        </React.Fragment>
                      ))}
                      <span className="text-purple-300">]</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-cyan-400">frameworks</span>: <span className="text-purple-300">[</span>
                      {['React', 'Next.js', 'React Native'].map((fw, idx) => (
                        <React.Fragment key={fw}>
                          {idx > 0 && <span className="text-slate-400">, </span>}
                          <span
                            onMouseEnter={() => handleHover(fw)}
                            onMouseLeave={clearHover}
                            className={`text-emerald-300 cursor-help transition-all py-0.5 rounded px-1 ${hoveredItem === fw ? 'bg-cyan-500/10 border-b border-b-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-white' : 'hover:bg-white/5'
                              }`}
                          >
                            "{fw}"
                          </span>
                        </React.Fragment>
                      ))}
                      <span className="text-purple-300">]</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-cyan-400">styling</span>: <span className="text-purple-300">[</span>
                      {['Tailwind CSS', 'Chakra UI'].map((style, idx) => (
                        <React.Fragment key={style}>
                          {idx > 0 && <span className="text-slate-400">, </span>}
                          <span
                            onMouseEnter={() => handleHover(style)}
                            onMouseLeave={clearHover}
                            className={`text-emerald-300 cursor-help transition-all py-0.5 rounded px-1 ${hoveredItem === style ? 'bg-cyan-500/10 border-b border-b-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-white' : 'hover:bg-white/5'
                              }`}
                          >
                            "{style}"
                          </span>
                        </React.Fragment>
                      ))}
                      <span className="text-purple-300">]</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-cyan-400">databases</span>: <span className="text-purple-300">[</span>
                      {['PostgreSQL', 'MongoDB'].map((db, idx) => (
                        <React.Fragment key={db}>
                          {idx > 0 && <span className="text-slate-400">, </span>}
                          <span
                            onMouseEnter={() => handleHover(db)}
                            onMouseLeave={clearHover}
                            className={`text-emerald-300 cursor-help transition-all py-0.5 rounded px-1 ${hoveredItem === db ? 'bg-cyan-500/10 border-b border-b-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-white' : 'hover:bg-white/5'
                              }`}
                          >
                            "{db}"
                          </span>
                        </React.Fragment>
                      ))}
                      <span className="text-purple-300">]</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-cyan-400">tools</span>: <span className="text-purple-300">[</span>
                      {['Git', 'Postman', 'Vercel'].map((tool, idx) => (
                        <React.Fragment key={tool}>
                          {idx > 0 && <span className="text-slate-400">, </span>}
                          <span
                            onMouseEnter={() => handleHover(tool)}
                            onMouseLeave={clearHover}
                            className={`text-emerald-300 cursor-help transition-all py-0.5 rounded px-1 ${hoveredItem === tool ? 'bg-cyan-500/10 border-b border-b-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-white' : 'hover:bg-white/5'
                              }`}
                          >
                            "{tool}"
                          </span>
                        </React.Fragment>
                      ))}
                      <span className="text-purple-300">]</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-cyan-400">hackathonLeader</span>:{" "}
                      <span
                        onMouseEnter={() => handleHover('SIH \'23 Leader')}
                        onMouseLeave={clearHover}
                        className={`text-emerald-300 cursor-help transition-all py-0.5 rounded px-1 ${hoveredItem === 'SIH \'23 Leader' ? 'bg-cyan-500/10 border-b border-b-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-white' : 'hover:bg-white/5'
                          }`}
                      >
                        "SIH '23 Leader"
                      </span>
                    </div>
                    <div>{"};"}</div>
                    <div className="mt-2 text-slate-500 select-none">// Hover over code parameters to inspect details.</div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'experience.json' && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex gap-4 w-full text-left"
                >
                  {/* Line numbers */}
                  <div className="text-slate-600 select-none text-right flex flex-col pr-2 border-r border-slate-900 leading-6">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <span key={i}>{i + 1}</span>
                    ))}
                  </div>

                  {/* JSON data rendering */}
                  <div className="leading-6 text-slate-300 flex-grow text-[11px] md:text-xs">
                    <div>{"{"}</div>
                    <div className="pl-4">
                      <span className="text-blue-400">"internship"</span>: {"{"}
                    </div>
                    <div className="pl-8">
                      <span className="text-cyan-400">"company"</span>: <span className="text-emerald-300">"Brainwave Matrix Solutions"</span>,
                    </div>
                    <div className="pl-8">
                      <span className="text-cyan-400">"role"</span>: <span className="text-emerald-300">"Frontend Developer Intern"</span>,
                    </div>
                    <div className="pl-8">
                      <span className="text-cyan-400">"timeline"</span>: <span className="text-emerald-300">"Aug 2025 – Oct 2025"</span>
                    </div>
                    <div className="pl-4">{"},"}</div>
                    <div className="pl-4">
                      <span className="text-blue-400">"smartIndiaHackathon"</span>: {"{"}
                    </div>
                    <div className="pl-8">
                      <span className="text-cyan-400">"role"</span>: <span className="text-emerald-300">"Team Leader & Lead UI Developer"</span>,
                    </div>
                    <div className="pl-8">
                      <span className="text-cyan-400">"deliverables"</span>: <span className="text-emerald-300">"Built tourism portals, custom itinerary engines"</span>,
                    </div>
                    <div className="pl-8">
                      <span className="text-cyan-400">"year"</span>: <span className="text-yellow-400">2023</span>
                    </div>
                    <div className="pl-4">{"}"}</div>
                    <div>{"}"}</div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'terminal.sh' && (
                <motion.div
                  key="terminal"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="w-full text-left"
                >
                  <div className="flex flex-col gap-1.5 font-mono text-[11px] md:text-xs text-slate-400 w-full min-h-[300px]">
                    {terminalLogs.map((log, index) => (
                      <div
                        key={index}
                        className={`whitespace-pre-wrap leading-relaxed ${log.startsWith('bhavy-portfolio:')
                            ? 'text-cyan-400'
                            : log.startsWith('Loading') || log.startsWith('File:')
                              ? 'text-slate-500'
                              : log.includes('[███')
                                ? 'text-cyan-300'
                                : 'text-slate-300'
                          }`}
                      >
                        {log}
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-3.5 bg-cyan-400 animate-pulse inline-block" />
                      </div>
                    )}
                    <div ref={terminalEndRef} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* VS Code Bottom Diagnostic Status Bar */}
          <div className="bg-[#050912]/80 border-t border-white/5 py-1.5 px-4 flex justify-between text-[10px] text-slate-500 font-mono items-center mt-auto">
            <div className="flex gap-4 items-center flex-wrap">
              <span className="flex items-center gap-1 text-cyan-500 font-semibold select-none">
                <CheckCircle2 size={11} />
                <span>main*</span>
              </span>
              <span className="text-cyan-400/90 font-medium truncate max-w-[200px] md:max-w-md animate-pulse">
                {hoveredDetail}
              </span>
            </div>
            <div className="hidden md:flex gap-4 items-center select-none text-[9px] text-slate-600">
              <span>Ln 1, Col 1</span>
              <span>Spaces: 2</span>
              <span>TypeScript JSX</span>
            </div>
          </div>

        </div>
      </div>
    );
  };

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('skills.ts');
  const [hoveredDetail, setHoveredDetail] = useState<string>('Hover over code values or ecosystem nodes to inspect diagnostics...');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // Terminal Tab State
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'Bhavy-OS v1.4.2 (x86_64-pc-linux-gnu)',
    'Welcome to the interactive skills terminal. Click a quick command button above to execute.',
    ''
  ]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  // Skill hover descriptions mapping
  const diagnostics: Record<string, string> = {
    'Bhavy Dhariwal': 'Information Technology B.Tech Undergrad. Focus: Scalable UX & OOP Systems.',
    'Java': 'Language Core. 400+ problems solved on LeetCode & GFG. Object-oriented concepts.',
    'TypeScript': 'Type-safe frontends. Strict interfaces, utility types, and modules.',
    'JavaScript': 'ES6+ foundations. Event loops, closures, asynchronous flows, and DOM hooks.',
    'SQL': 'Relational databases. Indexing optimizations, complex joins, and transactional queries.',
    'React': 'Component design. State systems (Zustand/Context), hooks lifecycle, and React Fiber.',
    'Next.js': 'SaaS architecture. Server action setups, app routers, and static/dynamic rendering.',
    'React Native': 'Cross-platform mobile apps. Native bridges, performance optimization, and layout rendering.',
    'Tailwind CSS': 'Utility-first layout structures, keyframe animations, and custom theme overrides.',
    'Chakra UI': 'Component libraries, design token customization, and styled UI blocks.',
    'PostgreSQL': 'Relational DBMS. ACID compliant designs, schema constraints, and index tunings.',
    'MongoDB': 'NoSQL document databases. Aggregations pipelines, clusters, and schemas.',
    'Git': 'Version control workflows. Branching strategies, rebasing, stash management, and pull reviews.',
    'Postman': 'API testing. Request validation, payload structures, mock servers, and automated environments.',
    'Vercel': 'Production deployments. CI/CD pipelines, edge runtime function deployments, and domains.',
    'REST APIs': 'API Architecture. REST structures, headers, payloads, methods, and integrations.',
    'Node.js': 'Runtime engines. Event loops, modular file structures, express routes, and REST design.',
    '90': 'Core DSA score. Highly optimized logic in Java (Big O: log N, O(N)).',
    '88': 'Frontend integration score. Responsive components built with state handling.',
    'SIH \'23 Leader': 'Team Leader. Managed 5 developers to deliver React.js tourism UI under Smart India Hackathon.'
  };

  const handleHover = (key: string | null) => {
    if (key && diagnostics[key]) {
      setHoveredDetail(`Inspection Tooltip: "${key}" ➔ ${diagnostics[key]}`);
      setHoveredItem(key);
    } else {
      setHoveredDetail('Hover over code values or ecosystem nodes to inspect diagnostics...');
      setHoveredItem(null);
    }
  };

  const clearHover = () => {
    setHoveredDetail('Hover over code values or ecosystem nodes to inspect diagnostics...');
    setHoveredItem(null);
  };

  // Run terminal commands
  const runTerminalCommand = (cmd: 'run_skills' | 'cat_intro' | 'clear') => {
    if (isTyping) return;

    if (cmd === 'clear') {
      setTerminalLogs([]);
      return;
    }

    setIsTyping(true);
    let typedCmd = '';
    let commandText = cmd === 'run_skills' ? 'node run_skills.js' : 'cat intro.txt';

    setTerminalLogs(prev => [...prev, `bhavy-portfolio:~$ `]);

    // Simulate character typing animation
    let charIndex = 0;
    const interval = setInterval(() => {
      typedCmd += commandText[charIndex];
      setTerminalLogs(prev => {
        const next = [...prev];
        next[next.length - 1] = `bhavy-portfolio:~$ ${typedCmd}`;
        return next;
      });
      charIndex++;

      if (charIndex >= commandText.length) {
        clearInterval(interval);

        // Execute output
        setTimeout(() => {
          if (cmd === 'run_skills') {
            setTerminalLogs(prev => [
              ...prev,
              'Loading developer capabilities database...',
              '------------------------------------------------',
              'DSA & OOP (Java)      [██████████] 90% (Active)',
              'React & React Native  [█████████░] 88% (Proficient)',
              'JS & TypeScript       [████████░░] 85% (Proficient)',
              'Tailwind CSS & Design [██████████] 92% (Expert)',
              'SQL & Database Systems[████████░░] 80% (Intermediate)',
              '------------------------------------------------',
              'Compile Status: Successful (Exit code: 0)',
              ''
            ]);
          } else {
            setTerminalLogs(prev => [
              ...prev,
              'File: intro.txt',
              '================================================',
              'Hi, I\'m Bhavy Dhariwal! I\'m a software developer specialized',
              'in writing highly optimized algorithms and scalable user views.',
              'I led a 5-member team in SIH 2023 and enjoy styling interactive UI.',
              '================================================',
              ''
            ]);
          }
          setIsTyping(false);
        }, 400);
      }
    }, 45);
  };

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Background grid and blur blobs */}
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-cyan-900/10 glow-blur -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <p className="text-sm font-mono tracking-widest text-cyan-400 mb-2">// 03. Interactive Workspace</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Skills & <span className="text-gradient-purple font-black">Ecosystem</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded mt-3" />
        </div>

        {/* Side-by-side Layout: VS Code and Tech Ecosystem Network */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left panel: VS Code Editor simulator */}
          <div className="lg:col-span-7 flex flex-col h-full">
            <CodeEditorMockup
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              hoveredItem={hoveredItem}
              handleHover={handleHover}
              clearHover={clearHover}
              terminalLogs={terminalLogs}
              isTyping={isTyping}
              runTerminalCommand={runTerminalCommand}
              terminalEndRef={terminalEndRef}
              hoveredDetail={hoveredDetail}
            />
          </div>

          {/* Right panel: Tech Ecosystem Network */}
          <div className="lg:col-span-5 h-[460px] lg:h-full rounded-2xl border border-white/10 bg-[#030712]/50 backdrop-blur-md relative overflow-hidden flex flex-col justify-center items-center">
            <div className="absolute top-4 left-4 text-xs font-mono text-cyan-400/80 pointer-events-none select-none z-10 flex flex-col gap-0.5 text-left">
              <span>Synaptic Tech Ecosystem</span>
              <span className="text-[10px] text-slate-500">// Hover nodes to trace synapses</span>
            </div>

            <TechEcosystem
              hoveredItem={hoveredItem}
              onHoverItem={handleHover}
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;
