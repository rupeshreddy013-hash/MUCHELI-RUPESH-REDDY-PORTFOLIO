import { motion } from 'motion/react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

const blogs = [
  {
    title: 'How I Built an AI Resume Screener',
    desc: 'Building an AI-powered resume screening system that ranks candidates based on JD fit, skills, and experience.',
    tags: ['AI/ML', 'Project'],
    date: 'May 13, 2024',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Data Engineering Roadmap for Beginners',
    desc: 'A complete roadmap to learn Data Engineering from scratch in 2024. Tools, resources and practical tips.',
    tags: ['Data', 'Roadmap'],
    date: 'May 09, 2024',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'My Learnings in Building Scalable Systems',
    desc: 'Key principles I follow while designing scalable, reliable and production-ready applications.',
    tags: ['Engineering', 'System Design'],
    date: 'Apr 18, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Why I Want to Build Global Products',
    desc: 'My mission, vision and the problems I want to solve through technology and innovative ideas.',
    tags: ['Journey', 'Mindset'],
    date: 'Apr 01, 2024',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop'
  }
];

export default function BlogView() {
  return (
    <div className="flex-1 p-8 lg:p-12 relative flex flex-col">
      {/* Background Globe Visual */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] pointer-events-none opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop" 
          alt="" 
          className="w-full h-full object-contain mix-blend-screen animate-pulse"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h4 className="text-neon-blue text-xs font-bold tracking-[0.2em] uppercase mb-4">MY BLOG</h4>
            <h1 className="text-5xl font-display font-bold text-white mb-4">
              Thoughts & <span className="impact-text">Learnings</span>
            </h1>
            <p className="text-gray-400 max-w-md text-base leading-relaxed">
              Sharing knowledge on AI, Data, Development and the journey of becoming a builder.
            </p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:border-indigo-500 hover:text-white transition-all"
          >
            View All Blogs
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogs.map((blog, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="blog-card rounded-2xl overflow-hidden flex flex-col group cursor-pointer"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-dark/80 to-transparent"></div>
                <div className="absolute top-4 left-4 flex gap-2">
                  {blog.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 rounded bg-indigo-500/20 backdrop-blur-md border border-indigo-500/30 text-[10px] font-bold text-indigo-300 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-neon-blue transition-colors leading-tight">
                  {blog.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-6 line-clamp-3">
                  {blog.desc}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-800/50 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-[10px] text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {blog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {blog.readTime}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-indigo-500 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
