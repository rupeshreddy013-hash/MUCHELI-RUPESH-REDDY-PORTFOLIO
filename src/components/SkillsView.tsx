import { motion } from 'motion/react';
import { Database, Code2, Cpu, Globe, Layers, BarChart3, Binary, Blocks } from 'lucide-react';

const skills = [
  {
    name: 'Python',
    desc: 'Core language for AI, Backend & Data Engineering',
    icon: Code2,
    color: 'text-yellow-400'
  },
  {
    name: 'SQL',
    desc: 'Database design, queries & data management',
    icon: Database,
    color: 'text-blue-400'
  },
  {
    name: 'React',
    desc: 'Building modern, fast & interactive web applications',
    icon: Globe,
    color: 'text-cyan-400'
  },
  {
    name: 'Node.js',
    desc: 'Building scalable server-side applications',
    icon: Cpu,
    color: 'text-green-500'
  },
  {
    name: 'Firebase',
    desc: 'Authentication, Database & Backend Services',
    icon: Layers,
    color: 'text-orange-500'
  },
  {
    name: 'Power BI',
    desc: 'Data visualization & business intelligence',
    icon: BarChart3,
    color: 'text-yellow-500'
  },
  {
    name: 'Pandas',
    desc: 'Data manipulation & analysis',
    icon: Binary,
    color: 'text-indigo-400'
  },
  {
    name: 'Scikit-learn',
    desc: 'Machine learning models & tools',
    icon: Blocks,
    color: 'text-orange-400'
  }
];

export default function SkillsView() {
  return (
    <div className="flex-1 p-12 relative flex flex-col">
      {/* Background Glows */}
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-neon-blue opacity-5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-neon-purple opacity-5 blur-[100px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10"
      >
        <h4 className="text-neon-blue text-xs font-bold tracking-[0.2em] uppercase mb-4">My Tech Stack</h4>
        <h1 className="text-5xl font-display font-bold mb-12">
          Technologies <span className="impact-text">I Work With</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="skill-card rounded-2xl p-8 flex flex-col gap-4 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300`}>
                <skill.icon className={`w-6 h-6 ${skill.color}`} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{skill.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {skill.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
