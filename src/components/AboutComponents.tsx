import React from 'react';
import { motion } from 'motion/react';

export function Terminal() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
      className="terminal-card rounded-xl p-6 w-80 font-mono text-sm relative"
    >
      <div className="flex items-center gap-2 text-indigo-400 mb-4">
        <span className="text-white">&gt;</span> whoami
      </div>
      <div className="space-y-3">
        <div className="flex"><span className="text-indigo-400 w-20">name:</span> <span className="text-slate-100">Rupesh Reddy</span></div>
        <div className="flex"><span className="text-indigo-400 w-20">role:</span> <span className="text-slate-100">AI Engineer</span></div>
        <div className="flex"><span className="text-indigo-400 w-20">focus:</span> <span className="text-slate-100">Data, AI, Backend</span></div>
        <div className="flex"><span className="text-indigo-400 w-20">mission:</span> <span className="text-slate-100">Build for Impact</span></div>
      </div>
      
      <div className="absolute bottom-4 right-4 flex gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400/80"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-indigo-300"></div>
      </div>
    </motion.div>
  );
}

export function StatsBar() {
  const stats = [
    { value: '2+', label: 'Years of Learning', highlight: true },
    { value: '15+', label: 'Projects Built', highlight: true },
    { value: '5+', label: 'Technologies', highlight: true },
    { value: '1', label: 'Mission Global Impact', highlight: true },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-deep-dark/40 backdrop-blur-md rounded-2xl p-8 border border-white/5 flex flex-wrap justify-around items-center gap-8"
    >
      {stats.map((stat, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className={`text-5xl font-display font-bold mb-2 ${stat.highlight ? 'impact-text scale-110' : 'text-white'}`}>
              {stat.value}
            </div>
            <div className={`text-sm font-medium tracking-wide ${stat.highlight ? 'text-white' : 'text-slate-300'}`}>
              {stat.label}
            </div>
          </div>
          {i < stats.length - 1 && <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-slate-700/50 to-transparent"></div>}
        </React.Fragment>
      ))}
    </motion.div>
  );
}

