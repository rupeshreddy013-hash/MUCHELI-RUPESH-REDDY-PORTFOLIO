import { motion } from 'motion/react';
import { Target, Zap, Globe2 } from 'lucide-react';

const missionCards = [
  {
    title: 'Solve Real Problems',
    desc: 'Focus on real-world problems that create meaningful impact.',
    icon: Target,
    color: 'text-purple-400',
    borderColor: 'border-purple-500/30',
    glowColor: 'bg-purple-500'
  },
  {
    title: 'Build Scalable Systems',
    desc: 'Scalable, efficient and maintainable solutions for a better tomorrow.',
    icon: Zap,
    color: 'text-blue-400',
    borderColor: 'border-blue-500/30',
    glowColor: 'bg-blue-500'
  },
  {
    title: 'Create Global Impact',
    desc: 'From India to the world, building for billions.',
    icon: Globe2,
    color: 'text-indigo-400',
    borderColor: 'border-indigo-500/30',
    glowColor: 'bg-indigo-500'
  }
];

export default function MissionView() {
  return (
    <div className="flex-1 p-12 lg:p-20 relative flex flex-col justify-between">
      {/* Background Decorative Element */}
      <div className="absolute top-[10%] right-[-5%] w-[600px] h-[600px] bg-neon-blue opacity-5 blur-[120px] pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row gap-12 relative z-10">
        <div className="flex-1 relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-neon-blue text-xs font-bold tracking-[0.2em] uppercase mb-4">My Mission</h4>
            <h1 className="text-5xl lg:text-6xl font-display font-bold leading-tight mb-8 text-white text-glow">
              Building scalable AI <br />
              and software systems <br />
              from India for <br />
              <span className="impact-text">global impact.</span>
            </h1>

            <p className="text-gray-400 max-w-md text-lg leading-relaxed">
              I believe in using technology to solve meaningful problems and create a better future.
            </p>
          </motion.div>
        </div>

        <div className="flex-1 relative flex items-center justify-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-full aspect-square max-w-[500px] lg:-ml-20"
          >
            <img 
              alt="Global Mission" 
              className="w-full h-full object-contain mix-blend-screen opacity-90 scale-125"
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
              referrerPolicy="no-referrer"
            />
            {/* Visual network lines effect overlay - mocked with CSS classes in mockup style */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,5,0.8)_100%)]"></div>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 mt-12 lg:mt-0">
        {missionCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className={`relative rounded-2xl bg-white/5 border ${card.borderColor} backdrop-blur-md p-8 flex flex-col gap-4 group overflow-hidden`}
          >
            <div className={`w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
            
            {/* Progress Bar with Glow Dot */}
            <div className="mt-auto relative">
              <div className="w-full h-[1px] bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '80%' }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className={`h-full ${card.glowColor}`}
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: 1, x: '80%' }}
                className={`absolute -top-[3px] -ml-[4px] w-2 h-2 rounded-full ${card.glowColor} shadow-[0_0_10px_currentColor] border border-white/50`}
                style={{ color: card.glowColor.replace('bg-', '') }}
              />
            </div>
            
            <div className={`absolute bottom-0 left-0 right-0 h-1 ${card.glowColor} opacity-5 group-hover:opacity-20 transition-opacity`}></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
