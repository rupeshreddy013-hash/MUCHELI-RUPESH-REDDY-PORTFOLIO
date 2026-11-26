import { motion } from 'motion/react';
import { Mail, MapPin, Clock, Send, ShieldCheck, Zap, MessageSquare } from 'lucide-react';

export default function ContactView() {
  return (
    <div className="flex-1 p-8 lg:p-12 relative flex flex-col">
      {/* Background World Map Visual - Optimized for visibility */}
      <div className="absolute bottom-[-5%] left-[-5%] w-[650px] h-[550px] pointer-events-none z-0 overflow-hidden">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdM2wK47XmKtQJ91p6t7DC-j4xEbqNOD_ph75CiDbJG_tIlHWHH-3gkBctiVvLpNjhteQb7qOAn0yHTwoq540OattJc21fchZdpwClA2zvEt1248zUeUTT_QMrE3U3ehLZHt2SxzFrHBWnJNQ69YC1cLLsEyJhdyi3SGR86AjVU80-f8gFxUhXZXNDHYZBsTET1upRhQISFQSRNTg62OVDv0RXXxnHcxKqySR-weedPABXOIisuHh8nxNseSEdbBGwjm-x9Ja-igA" 
          alt="" 
          className="w-full h-full object-contain opacity-80 transition-all duration-1000 scale-110"
          referrerPolicy="no-referrer"
        />
        {/* Subtle vignette to blend edges without obscuring the center/face area */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,transparent_0%,rgba(5,5,5,0.4)_100%)]"></div>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row gap-12 h-full">
        {/* Left Side: Info */}
        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative z-10"
          >
            <h4 className="text-neon-blue text-xs font-bold tracking-[0.2em] uppercase mb-4">LET'S CONNECT</h4>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-8 text-glow">
              Get In <span className="impact-text">Touch</span>
            </h1>
            <p className="text-gray-400 max-w-sm text-base leading-relaxed mb-20">
              Have a project in mind or want to collaborate? I'm always open to discussing opportunities.
            </p>

            <div className="space-y-10 relative">
              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 rounded-xl contact-info-icon flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="bg-deep-dark/40 backdrop-blur-sm p-2 rounded-lg -ml-2 pl-4">
                  <h4 className="text-indigo-400 font-bold text-sm">Location</h4>
                  <p className="text-white text-sm">India</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 rounded-xl contact-info-icon flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="bg-deep-dark/40 backdrop-blur-sm p-2 rounded-lg -ml-2 pl-4">
                  <h4 className="text-indigo-400 font-bold text-sm">Availability</h4>
                  <p className="text-white text-sm font-medium">Open to opportunities</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 rounded-xl contact-info-icon flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="bg-deep-dark/40 backdrop-blur-sm p-2 rounded-lg -ml-2 pl-4">
                  <h4 className="text-indigo-400 font-bold text-sm">Email</h4>
                  <p className="text-white text-sm">rupeshreddy@example.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-[1.5] flex flex-col gap-8 h-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="contact-card rounded-2xl p-8 lg:p-10 flex-1 flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-5 py-4 rounded-xl input-field text-sm"
                />
              </div>
              <div className="space-y-2">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full px-5 py-4 rounded-xl input-field text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full px-5 py-4 rounded-xl input-field text-sm"
              />
            </div>

            <div className="space-y-2 flex-1">
              <textarea 
                placeholder="Message" 
                rows={6}
                className="w-full px-5 py-4 rounded-xl input-field text-sm h-full resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center gap-3 glow-btn-primary transition-all"
            >
              <span>Send Message</span>
              <Send className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Bottom Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-white text-[12px] font-bold">Quick Response</h5>
                <p className="text-[10px] text-gray-500">I try to reply within 24-48 hours.</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-white text-[12px] font-bold">Let's Collaborate</h5>
                <p className="text-[10px] text-gray-500">Excited to work on meaningful projects.</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-white text-[12px] font-bold">Open Communication</h5>
                <p className="text-[10px] text-gray-500">Clear, fast and friendly communication.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
