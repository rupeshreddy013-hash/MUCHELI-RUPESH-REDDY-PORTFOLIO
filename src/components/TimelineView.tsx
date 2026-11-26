import { motion } from 'motion/react';

const timelineData = [
  { year: '2026', title: 'ECET & Diploma', desc: 'Building strong fundamentals in engineering and programming.' },
  { year: '2027', title: 'B.Tech Journey', desc: 'Deep dive into Data Structures, Algorithms, DBMS, OS & System Design.' },
  { year: '2028', title: 'AI & Data Specialization', desc: 'Mastering AI, ML, Data Engineering and Cloud Technologies.' },
  { year: '2029', title: 'Startup Building', desc: 'Building innovative products and solving real-world problems.' },
  { year: '2030+', title: 'Global Impact', desc: 'Creating scalable products that empower millions.' },
];

export default function TimelineView() {
  return (
    <div className="flex-1 flex flex-col md:flex-row relative">
      {/* Left Content: Hero Text & Image */}
      <section className="flex-1 flex flex-col justify-between relative z-10 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h4 className="text-neon-blue text-xs font-bold tracking-[0.2em] uppercase mb-4">My Journey</h4>
          <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight mb-6">
            <span className="text-white">Roadmap to</span> <br />
            <span className="impact-text">Impact</span>
          </h1>
          <p className="text-gray-400 max-w-md text-lg leading-relaxed">
            A roadmap of growth, learning and building impactful products for the world.
          </p>
        </motion.div>

        {/* The Person/Portal Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-auto relative w-full overflow-hidden aspect-[4/3] flex-1 mb-8 bg-deep-dark"
        >
          <img 
            alt="Roadmap Visualization" 
            className="w-full h-full object-cover opacity-90" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6CaMYHtRf1Mt3TIi2JToDyT8Gl55qFt3gfEFemm9TPQn5tWP7WkslIcN-GM03HScogUpvDwrLtg1Ss2yz-d-xsbg1Fz1zlRJqgUPQ7UQfshQO0lwh9jXp4Hm8tMULcS4E-Pkk4dmWwj288Te8VYS_7F3bY57pBZk1xdCmbROd3BBtJWEWQuEx9rLvSUXv6uP94NMmIQlkVCnB0fWGTq_8rgguQfGDFwRD9M4X9jbSc6Imt_xj-RTIUbeRRVz4VoZ-0-QluEj_MMFS"
            referrerPolicy="no-referrer"
          />
          {/* Multiple gradients for perfect blending */}
          <div className="absolute inset-0 bg-gradient-to-t from-deep-dark via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-deep-dark via-transparent to-deep-dark opacity-40"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-60"></div>
        </motion.div>
      </section>

      {/* Right Content: Interactive Timeline */}
      <section className="w-full md:w-[45%] lg:w-[40%] p-12 flex flex-col justify-center relative z-10 bg-deep-dark/40 backdrop-blur-sm border-l border-gray-900">
        <div className="relative pl-10 border-l-2 border-gray-800 space-y-12 py-8">
          {timelineData.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              className="relative"
            >
              <div className="absolute -left-[45px] top-1 w-4 h-4 bg-neon-blue rounded-full glow-dot border-4 border-deep-dark"></div>
              <div className="mb-1">
                <span className="text-neon-blue font-bold text-lg font-display">{item.year}</span>
                <h3 className="text-xl font-bold mt-1 text-white">{item.title}</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Background Atmosphere Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neon-blue opacity-5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-neon-purple opacity-5 blur-[120px] pointer-events-none"></div>
    </div>
  );
}
