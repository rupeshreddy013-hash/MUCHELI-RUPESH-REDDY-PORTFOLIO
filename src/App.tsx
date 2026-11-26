import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PieChart, Terminal as TerminalIcon, Monitor, Cloud, Lightbulb } from 'lucide-react';
import Sidebar from './components/Sidebar';
import { Terminal, StatsBar } from './components/AboutComponents';
import TimelineView from './components/TimelineView';
import SkillsView from './components/SkillsView';
import HomeView from './components/HomeView';
import MissionView from './components/MissionView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';
import ProjectsView from './components/ProjectsView';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  const focusAreas = [
    { icon: PieChart, label: 'Data Engineering & Analytics' },
    { icon: TerminalIcon, label: 'Backend Development' },
    { icon: Monitor, label: 'AI/ML & Automation' },
    { icon: Cloud, label: 'Cloud & Scalable Systems' },
    { icon: Lightbulb, label: 'Problem Solver & Builder' },
  ];

  return (
    <div className="h-screen flex text-slate-200 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 flex flex-col min-w-0 relative z-10 overflow-hidden h-full">
        <AnimatePresence mode="wait">
          {activeTab === 'Home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full overflow-y-auto scroll-smooth"
            >
              <div className="min-h-full pb-32">
                <HomeView setActiveTab={setActiveTab} />
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full overflow-y-auto scroll-smooth flex flex-col"
            >
              <div className="min-h-full pb-32 relative p-10">
                {/* BACKGROUND IMAGE FOR ABOUT */}
              <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex justify-end items-center">
                <img 
                  alt="Background Graphic" 
                  className="h-[110%] max-w-none object-cover object-right opacity-80 translate-x-[10%]" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdM2wK47XmKtQJ91p6t7DC-j4xEbqNOD_ph75CiDbJG_tIlHWHH-3gkBctiVvLpNjhteQb7qOAn0yHTwoq540OattJc21fchZdpwClA2zvEt1248zUeUTT_QMrE3U3ehLZHt2SxzFrHBWnJNQ69YC1cLLsEyJhdyi3SGR86AjVU80-f8gFxUhXZXNDHYZBsTET1upRhQISFQSRNTg62OVDv0RXXxnHcxKqySR-weedPABXOIisuHh8nxNseSEdbBGwjm-x9Ja-igA"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="max-w-4xl pt-8 pb-12 pl-4">
                <h3 className="text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-2">Get to know me</h3>
                <h1 className="text-5xl font-bold text-white tracking-tight mb-8">
                  About <span className="text-indigo-500">Me</span>
                </h1>

                <p className="text-slate-300 text-base leading-relaxed mb-10 max-w-lg">
                  I'm Rupesh Reddy, an aspiring AI Engineer and Data Systems Builder. I specialize in building scalable backend systems, data pipelines, and AI-powered applications.
                </p>

                <div className="space-y-6 mb-16">
                  {focusAreas.map((area, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i }}
                      className="flex items-center gap-4 text-slate-200"
                    >
                      <area.icon className="w-5 h-5 text-indigo-400" />
                      <span className="text-sm font-medium">{area.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right Side Terminal */}
              <div className="absolute right-20 top-[55%] z-20">
                <Terminal />
              </div>

              {/* Bottom Stats Bar */}
              <div className="mt-12 px-4">
                <StatsBar />
              </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full overflow-y-auto scroll-smooth"
            >
              <div className="min-h-full pb-32">
                <TimelineView />
              </div>
            </motion.div>
          )}

          {activeTab === 'Skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full overflow-y-auto scroll-smooth"
            >
              <div className="min-h-full pb-32">
                <SkillsView />
              </div>
            </motion.div>
          )}

          {activeTab === 'Projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full overflow-y-auto scroll-smooth"
            >
              <ProjectsView />
            </motion.div>
          )}

          {activeTab === 'Mission' && (
            <motion.div
              key="mission"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full overflow-y-auto scroll-smooth"
            >
              <div className="min-h-full pb-32">
                <MissionView />
              </div>
            </motion.div>
          )}

          {activeTab === 'Blog' && (
            <motion.div
              key="blog"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full overflow-y-auto scroll-smooth"
            >
              <div className="min-h-full pb-32">
                <BlogView />
              </div>
            </motion.div>
          )}

          {activeTab === 'Contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full overflow-y-auto text-slate-200 scroll-smooth"
            >
              <div className="min-h-full pb-32">
                <ContactView />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
