import { motion } from 'motion/react';
import { MousePointer2 } from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
}

export default function HomeView({ setActiveTab }: HomeViewProps) {
  return (
    <div className="flex-1 flex flex-col md:flex-row relative">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-neon-blue opacity-5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[10%] w-[500px] h-[500px] bg-neon-purple opacity-5 blur-[120px] pointer-events-none"></div>

      <section className="flex-1 flex flex-col justify-center relative z-10 p-12 lg:p-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/5 mb-8">
            <span className="text-[10px] font-bold text-indigo-400 tracking-[0.2em] uppercase">
              AI Engineer • Data Builder • Future Founder
            </span>
          </div>

          <h1 className="text-7xl lg:text-8xl font-display font-bold leading-tight mb-8">
            <span className="text-white block">RUPESH</span>
            <span className="impact-text block mt-2">REDDY</span>
          </h1>

          <p className="text-xl text-white font-medium mb-4">
            Building AI, Data & Software Systems <br />
            for <span className="text-indigo-400">Global Scale</span>
          </p>

          <p className="text-gray-400 max-w-lg text-base leading-relaxed mb-12">
            I build intelligent systems that solve real-world problems 
            using data, AI, and scalable software architectures. 
            Currently on a mission to build impactful products 
            from India for the world.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('Projects')}
              className="px-8 py-3 rounded-lg bg-indigo-600 text-white font-semibold glow-btn-primary transition-all"
            >
              View Projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('Contact')}
              className="px-8 py-3 rounded-lg border border-slate-700 text-white font-semibold hover:border-indigo-500/50 hover:bg-white/5 transition-all"
            >
              Contact Me
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Earth Visualization */}
      <div className="flex-1 relative flex items-center justify-center p-4 lg:p-8 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1.2 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative w-full aspect-square max-w-[900px]"
        >
          {/* Intense Glow behind the Earth */}
          <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>
          
          <img 
            alt="Global Tech Network" 
            className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_50px_rgba(79,70,229,0.3)]"
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
            referrerPolicy="no-referrer"
          />
          {/* Visual network lines effect overlay - enhanced for the new style */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,5,5,0.8)_100%)] z-20"></div>
          
          {/* Removed manual floating labels as the new network image contains its own integrated labels */}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={() => setActiveTab('About')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-pointer group"
      >
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white group-hover:text-indigo-400 transition-colors">Scroll to explore</span>
        <div className="w-5 h-8 rounded-full border border-white group-hover:border-indigo-500 transition-colors flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 bg-white group-hover:bg-indigo-400 rounded-full"
          />
        </div>
      </button>
    </div>
  );
}
