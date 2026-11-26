import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink } from 'lucide-react';
import ResumeScreenerProject from './ResumeScreenerProject';
import SalesAnalyticsProject from './SalesAnalyticsProject';

const projects = [
  {
    id: 1,
    title: 'AI Resume Screener',
    category: 'AI/ML',
    description: 'AI-powered resume screening system that ranks candidates based on job fit.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop',
    github: '#',
    demo: '#'
  },
  {
    id: 2,
    title: 'Sales Analytics Dashboard',
    category: 'Data',
    description: 'Interactive dashboard for sales data analytics and business insights.',
    image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2070&auto=format&fit=crop',
    github: '#',
    demo: '#'
  },
  {
    id: 3,
    title: 'Smart Expense Tracker',
    category: 'Web',
    description: 'Full-stack expense tracker with analytics and budget planning.',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2070&auto=format&fit=crop',
    github: '#',
    demo: '#'
  },
  {
    id: 4,
    title: 'Email Automation Tool',
    category: 'Tools',
    description: 'Automated email sender with scheduling, templates and analytics.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop',
    github: '#',
    demo: '#'
  }
];

const categories = ['All', 'AI/ML', 'Data', 'Web', 'Tools'];

export default function ProjectsView() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  if (selectedProject === 'AI Resume Screener') {
    return <ResumeScreenerProject onBack={() => setSelectedProject(null)} />;
  }

  if (selectedProject === 'Sales Analytics Dashboard') {
    return <SalesAnalyticsProject onBack={() => setSelectedProject(null)} />;
  }

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="p-10 lg:p-16 relative">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-12 gap-8">
        <div>
          <h4 className="text-indigo-500 text-xs font-bold tracking-[0.2em] uppercase mb-4">My Work</h4>
          <h1 className="text-6xl font-bold text-white mb-6 tracking-tight">
            Projects<span className="text-indigo-500 impact-text">.</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-lg leading-relaxed">
            A collection of projects that solve real-world problems using data, AI, and scalable technologies.
          </p>
        </div>
        <button className="px-8 py-3 rounded-xl border border-slate-800 text-slate-300 font-semibold hover:bg-white/5 hover:border-slate-700 transition-all">
          View All Projects
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
              activeFilter === cat 
                ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]' 
                : 'bg-deep-dark/60 border border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={() => setSelectedProject(project.title)}
              className="group bg-[#080812] rounded-2xl border border-white/5 overflow-hidden hover:border-indigo-500/30 transition-all flex flex-col h-full hover:shadow-[0_0_30px_rgba(79,70,229,0.1)] cursor-pointer"
            >
              <div className="aspect-[1.5/1] relative overflow-hidden bg-slate-900">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080812] to-transparent opacity-40"></div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4 gap-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors leading-tight">
                    {project.title}
                  </h3>
                  <span className="shrink-0 px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-md text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-slate-400 text-sm mb-10 leading-relaxed font-medium">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-end gap-5 mt-auto">
                  <a 
                    href={project.github}
                    className="text-slate-500 hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a 
                    href={project.demo}
                    className="text-slate-500 hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
