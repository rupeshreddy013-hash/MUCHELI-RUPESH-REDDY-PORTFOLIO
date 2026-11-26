import { Home, User, Code, Briefcase, Clock, Target, FileText, Mail, Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  { icon: Home, label: 'Home' },
  { icon: User, label: 'About' },
  { icon: Code, label: 'Skills' },
  { icon: Briefcase, label: 'Projects' },
  { icon: Clock, label: 'Timeline' },
  { icon: Target, label: 'Mission' },
  { icon: FileText, label: 'Blog' },
  { icon: Mail, label: 'Contact' },
];

const socials = [
  { icon: Github, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Instagram, href: '#' },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-64 border-r border-slate-800/50 bg-[#05050f]/80 backdrop-blur-md flex flex-col h-screen shrink-0 relative z-10">
      <div className="p-8 flex items-center gap-3">
        <div className="w-9 h-9 flex items-center justify-center bg-indigo-600 rounded-lg shadow-[0_0_15px_rgba(79,70,229,0.5)]">
          <span className="text-white font-black text-xl italic">R</span>
        </div>
        <span className="font-bold text-xl tracking-wider text-white">RUPESH</span>
      </div>

      <nav className="flex-1 py-4 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveTab(item.label)}
            className={`w-full flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-300 cursor-pointer text-left ${
              activeTab === item.label 
                ? 'bg-gradient-to-r from-indigo-600/20 to-indigo-600/5 text-white shadow-[inset_0_0_20px_rgba(79,70,229,0.1)]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.label ? 'text-indigo-400' : ''}`} />
            <span className={`text-sm tracking-wide ${activeTab === item.label ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-8 space-y-8">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 px-4 rounded-xl border border-slate-800 bg-[#0a0a1a] text-slate-100 hover:text-white hover:border-slate-600 transition-all text-sm font-bold flex items-center justify-center shadow-lg"
        >
          Let's Connect
        </motion.button>
        
        <div className="flex justify-center gap-4 text-slate-400">
          {socials.map((social, i) => (
            <a key={i} href={social.href} className="hover:text-white transition-colors">
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
