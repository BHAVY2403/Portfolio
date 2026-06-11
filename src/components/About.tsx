import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const timelineData = [
  {
    type: 'intern',
    duration: 'Aug 2025 – Oct 2025',
    title: 'Web Development Virtual Intern',
    subtitle: 'Brainwave Matrix Solutions',
    desc: 'Completed a 2-month virtual internship building responsive frontend user experiences using modern web frameworks.',
    icon: <Briefcase size={18} />
  },
  {
    type: 'sih',
    duration: 'Sept 2023 – Oct 2023',
    title: 'Team Leader / Frontend Developer',
    subtitle: 'Smart India Hackathon 2023',
    desc: 'Led a 5-member team. Built responsive React.js frontend UI modules for India tourism listings, itineraries, and guide profiles.',
    icon: <Award size={18} />
  },
  {
    type: 'edu',
    duration: '2022 – 2026',
    title: 'B.Tech in Information Technology',
    subtitle: 'JSS Academy of Technical Education, Noida',
    desc: 'Focusing on data structures & algorithms (Java), OOPs, database systems, and full-stack software development.',
    icon: <GraduationCap size={18} />
  }
];

const About: React.FC = () => {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-600/10 glow-blur -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <p className="text-sm font-mono tracking-widest text-cyan-400 mb-2">// 02. My Story</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            About <span className="text-gradient-purple">Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded mt-3" />
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Bio Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-center text-left gap-6"
          >
            <h3 className="text-2xl font-bold text-white">
              Who is <span className="text-cyan-400">Bhavy Dhariwal</span>?
            </h3>
            <p className="text-slate-300 leading-relaxed text-base md:text-lg">
              I am an Information Technology B.Tech student at JSS Academy of Technical Education, Noida. With strong foundations in data structures and algorithms (DSA) and full-stack development, I build real-time, responsive applications.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I have hands-on experience leading dev teams, coordinating deliverables as a team leader during SIH 2023, and integrating Web3 RPC tools, custom state systems, and NLP APIs. Quick learner looking to apply engineering design practices in active roles.
            </p>

            {/* Visual Callout Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="p-4 rounded-xl glass-card flex flex-col gap-2">
                <div className="flex gap-1 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                </div>
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mt-1">
                  <Award size={18} />
                </div>
                <h4 className="text-sm font-bold text-white">Problem Solver</h4>
                <p className="text-xs text-slate-500">Strong foundations in Java Data Structures & Algorithms.</p>
              </div>

              <div className="p-4 rounded-xl glass-card flex flex-col gap-2">
                <div className="flex gap-1 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mt-1">
                  <Briefcase size={18} />
                </div>
                <h4 className="text-sm font-bold text-white">Full-Stack Dev</h4>
                <p className="text-xs text-slate-500">Experienced in React, State systems, and API integrations.</p>
              </div>

              <div className="p-4 rounded-xl glass-card flex flex-col gap-2">
                <div className="flex gap-1 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                </div>
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mt-1">
                  <GraduationCap size={18} />
                </div>
                <h4 className="text-sm font-bold text-white">Team Leader</h4>
                <p className="text-xs text-slate-500">Led a 5-member team during Smart India Hackathon 2023.</p>
              </div>
            </div>
          </motion.div>

          {/* Timeline Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-5 flex flex-col gap-8 text-left"
          >
            <h3 className="text-2xl font-bold text-white mb-2">My Journey</h3>

            <div className="relative pl-6 border-l border-slate-800 flex flex-col gap-8">
              {timelineData.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[35px] top-1.5 w-[18px] h-[18px] rounded-full border border-cyan-400 bg-black flex items-center justify-center text-cyan-400 shadow-md group-hover:scale-125 transition-transform duration-300">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>

                  {/* Glass Card */}
                  <div className="p-5 rounded-xl glass-card glass-card-hover flex flex-col gap-2">
                    <div className="flex gap-1 mb-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                    </div>
                    <div className="flex justify-between items-center flex-wrap gap-2">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono">
                        {item.duration}
                      </span>
                      <div className="text-slate-500 group-hover:text-cyan-400 transition-colors">
                        {item.icon}
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-cyan-400/80 font-medium">{item.subtitle}</p>
                    <p className="text-sm text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
