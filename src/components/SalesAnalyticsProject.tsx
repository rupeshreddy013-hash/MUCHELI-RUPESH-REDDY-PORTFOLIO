import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Bell, 
  Filter, 
  Calendar, 
  Download, 
  TrendingUp, 
  Users, 
  Package, 
  MapPin, 
  BrainCircuit, 
  BarChart3, 
  Database,
  Rocket,
  ExternalLink,
  Github,
  Globe,
  CheckCircle2
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface SalesAnalyticsProjectProps {
  onBack: () => void;
}

const lineData = [
  { name: 'May 12', revenue: 5000, orders: 400 },
  { name: 'May 16', revenue: 12000, orders: 800 },
  { name: 'May 20', revenue: 8000, orders: 600 },
  { name: 'May 24', revenue: 15000, orders: 1100 },
  { name: 'May 28', revenue: 11000, orders: 900 },
  { name: 'Jun 01', revenue: 18000, orders: 1300 },
  { name: 'Jun 05', revenue: 14000, orders: 1000 },
  { name: 'Jun 09', revenue: 22000, orders: 1500 },
  { name: 'Jun 12', revenue: 19000, orders: 1400 },
];

const channelData = [
  { name: 'Online Store', value: 52.4, color: '#4F46E5' },
  { name: 'Amazon', value: 22.1, color: '#A855F7' },
  { name: 'Flipkart', value: 14.3, color: '#EC4899' },
  { name: 'Retail', value: 7.6, color: '#F43F5E' },
  { name: 'Others', value: 3.6, color: '#64748B' },
];

const segmentData = [
  { name: 'New Customers', value: 41, color: '#4F46E5' },
  { name: 'Returning', value: 36, color: '#A855F7' },
  { name: 'Loyal Customers', value: 23, color: '#EC4899' },
];

export default function SalesAnalyticsProject({ onBack }: SalesAnalyticsProjectProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#050510] text-slate-200 min-h-screen"
    >
      {/* Dashboard Sub-Layout */}
      <div className="flex h-screen overflow-hidden">
        
        {/* Sub-Sidebar */}
        <aside className="w-64 border-r border-white/5 bg-[#08081a]/50 backdrop-blur-xl flex flex-col shrink-0 hidden xl:flex">
          <div className="p-6 border-b border-white/5 flex flex-col gap-1">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-black text-white italic text-xl shadow-[0_0_20px_rgba(79,70,229,0.4)]">RR</div>
                <div>
                   <h3 className="font-bold text-white text-sm tracking-tight">RUPESH REDDY</h3>
                   <p className="text-[10px] text-slate-500 font-medium">Building Solutions for Bharat 🇮🇳</p>
                </div>
             </div>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
             <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest px-4 mb-4 mt-2">Main Menu</div>
             {[
               { icon: <BarChart3 className="w-4 h-4" />, label: 'Overview', active: true },
               { icon: <TrendingUp className="w-4 h-4" />, label: 'Sales Performance' },
               { icon: <Package className="w-4 h-4" />, label: 'Products' },
               { icon: <Users className="w-4 h-4" />, label: 'Customers' },
               { icon: <Globe className="w-4 h-4" />, label: 'Regions' },
               { icon: <BrainCircuit className="w-4 h-4" />, label: 'AI Insights' },
             ].map((item, i) => (
               <button 
                 key={i}
                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${item.active ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'}`}
               >
                 {item.icon}
                 <span className="text-sm font-bold tracking-wide">{item.label}</span>
               </button>
             ))}

             <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest px-4 mb-4 mt-8">System</div>
             {[
               { icon: <Bell className="w-4 h-4" />, label: 'Alerts' },
               { icon: <Database className="w-4 h-4" />, label: 'Database' },
               { icon: <Rocket className="w-4 h-4" />, label: 'Integrations' },
             ].map((item, i) => (
               <button 
                 key={i}
                 className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-200 hover:bg-white/5 rounded-xl transition-all"
               >
                 {item.icon}
                 <span className="text-sm font-bold tracking-wide">{item.label}</span>
               </button>
             ))}
          </nav>

          <button 
            onClick={onBack}
            className="m-4 flex items-center justify-center gap-2 px-4 py-4 bg-indigo-600/20 text-indigo-400 rounded-2xl border border-indigo-500/20 font-bold uppercase tracking-widest text-[10px] hover:bg-indigo-600 hover:text-white transition-all shadow-lg"
          >
            <ArrowLeft className="w-3 h-3" />
            Back to Projects
          </button>
        </aside>

        {/* Main Dashboard Area */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* Top Bar */}
          <header className="h-20 border-b border-white/5 bg-[#050510]/80 backdrop-blur-xl flex items-center justify-between px-8 z-20">
             <div className="flex items-center gap-4">
                <BarChart3 className="w-6 h-6 text-indigo-500" />
                <div>
                   <h1 className="text-xl font-bold text-white tracking-tight uppercase">Sales Analytics Dashboard</h1>
                   <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Data-Driven Insights • AI-Powered Decisions</p>
                </div>
             </div>

             <div className="flex items-center gap-6">
                <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-indigo-600/10 border border-indigo-500/20 rounded-xl max-w-sm">
                   <Globe className="w-4 h-4 text-indigo-400" />
                   <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Mission: Making India a Global Leader in Tech</p>
                </div>

                <div className="flex items-center gap-4">
                   <Search className="w-5 h-5 text-slate-500 cursor-pointer hover:text-white transition-colors" />
                   <div className="relative">
                      <Bell className="w-5 h-5 text-slate-500 cursor-pointer hover:text-white transition-colors" />
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#050510]"></span>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-white/10 flex items-center justify-center overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover" />
                   </div>
                </div>
             </div>
          </header>

          {/* Scrolling Content Area */}
          <main className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth pb-32">
             
             {/* Filter Bar */}
             <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl text-xs font-bold text-slate-300">
                   <Calendar className="w-4 h-4 text-indigo-400" />
                   <span>May 12 - Jun 12, 2025</span>
                </div>
                <div className="flex items-center gap-3">
                   <button className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl text-xs font-bold text-slate-300 border border-white/5 hover:border-slate-700 transition-all">
                      <Filter className="w-4 h-4" /> Filters
                   </button>
                   <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-lg">
                      <Download className="w-4 h-4" /> Export Report
                   </button>
                </div>
             </div>

             {/* Top Stat Cards */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Revenue', value: '₹ 2.45 Cr', change: '+ 18.7%', icon: <TrendingUp className="text-magenta-400" />, color: 'from-fuchsia-500/20' },
                  { label: 'Total Orders', value: '12,842', change: '+ 22.5%', icon: <Package className="text-blue-400" />, color: 'from-blue-500/20' },
                  { label: 'Average Order Value', value: '₹ 1,907', change: '+ 8.3%', icon: <BarChart3 className="text-amber-400" />, color: 'from-amber-500/20' },
                  { label: 'Profit Margin', value: '23.6%', change: '+ 4.2%', icon: <Database className="text-emerald-400" />, color: 'from-emerald-500/20' },
                ].map((stat, i) => (
                  <div key={i} className={`p-6 bg-gradient-to-br ${stat.color} to-bg-[#080812] border border-white/5 rounded-3xl relative overflow-hidden group hover:border-indigo-500/30 transition-all`}>
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                       {stat.icon && React.cloneElement(stat.icon as React.ReactElement, { className: 'w-24 h-24' })}
                    </div>
                    <div className="relative z-10">
                       <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                          {stat.icon && React.cloneElement(stat.icon as React.ReactElement, { className: 'w-3 h-3' })}
                          {stat.label}
                       </div>
                       <div className="text-3xl font-bold text-white mb-2 tracking-tight">{stat.value}</div>
                       <div className="text-xs font-bold text-emerald-400">{stat.change} <span className="text-slate-600 ml-1">vs last period</span></div>
                    </div>
                  </div>
                ))}
             </div>

             {/* Main Charts Row */}
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Sales Overview Line Chart */}
                <div className="lg:col-span-8 bg-[#080812] border border-white/5 rounded-3xl p-8 relative overflow-hidden">
                   <div className="flex items-center justify-between mb-8">
                      <div>
                         <h3 className="text-lg font-bold text-white mb-1">Sales Overview</h3>
                         <p className="text-xs text-slate-500 font-medium tracking-wide">Revenue and Orders Trend</p>
                      </div>
                      <div className="flex gap-4">
                         <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(79,70,229,0.8)]"></div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue (₹)</span>
                         </div>
                         <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-fuchsia-500 shadow-[0_0_8px_rgba(236,72,153,0.8)]"></div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Orders</span>
                         </div>
                      </div>
                   </div>
                   <div className="h-80 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={lineData}>
                            <defs>
                               <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                               </linearGradient>
                               <linearGradient id="colorOrd" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#EC4899" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#EC4899" stopOpacity={0}/>
                               </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                            <XAxis 
                              dataKey="name" 
                              axisLine={false} 
                              tickLine={false} 
                              tick={{fill: '#475569', fontSize: 10, fontWeight: 700}} 
                              dy={10}
                            />
                            <YAxis 
                              axisLine={false} 
                              tickLine={false} 
                              tick={{fill: '#475569', fontSize: 10, fontWeight: 700}} 
                            />
                            <Tooltip 
                               contentStyle={{backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px', color: '#fff'}}
                               itemStyle={{fontWeight: 700}}
                            />
                            <Area type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                            <Area type="monotone" dataKey="orders" stroke="#EC4899" strokeWidth={3} fillOpacity={1} fill="url(#colorOrd)" />
                         </AreaChart>
                      </ResponsiveContainer>
                   </div>
                </div>

                {/* Sales by Channel Donut */}
                <div className="lg:col-span-4 bg-[#080812] border border-white/5 rounded-3xl p-8 flex flex-col">
                   <h3 className="text-lg font-bold text-white mb-8">Sales by Channel</h3>
                   <div className="h-64 relative flex items-center justify-center mb-8">
                      <ResponsiveContainer width="100%" height="100%">
                         <PieChart>
                            <Pie
                              data={channelData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={90}
                              paddingAngle={8}
                              dataKey="value"
                            >
                              {channelData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                         </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                         <span className="text-2xl font-bold text-white tracking-tight">₹ 2.45 Cr</span>
                         <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Revenue</span>
                      </div>
                   </div>
                   <div className="space-y-3">
                      {channelData.map((item, i) => (
                         <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                               <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></div>
                               <span className="text-xs font-bold text-slate-400">{item.name}</span>
                            </div>
                            <span className="text-xs font-bold text-white">{item.value}%</span>
                         </div>
                      ))}
                   </div>
                </div>
             </div>

             {/* Bottom Panels Row */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* AI Insights Sidebar */}
                <div className="bg-gradient-to-b from-indigo-900/20 to-transparent border border-indigo-500/20 rounded-3xl p-8 relative overflow-hidden group">
                   <div className="flex items-center gap-3 mb-8">
                      <div className="p-2 bg-indigo-500/20 rounded-xl">
                         <BrainCircuit className="w-5 h-5 text-indigo-400" />
                      </div>
                      <h3 className="text-lg font-bold text-white uppercase tracking-tight italic">AI Insights</h3>
                   </div>

                   <div className="space-y-6">
                      {[
                        { icon: <TrendingUp className="text-emerald-400" />, title: 'Revenue Growth Forecast', desc: 'Revenue is predicted to grow by 24.6% in the next 30 days.' },
                        { icon: <Package className="text-amber-400" />, title: 'Top Performing Category', desc: 'Electronics with 35% revenue share is leading.' },
                        { icon: <MapPin className="text-indigo-400" />, title: 'Regional Demand High', desc: 'High demand expected in South India region.' },
                      ].map((insight, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl group-hover:bg-indigo-600/5 transition-all">
                           <div className="shrink-0 pt-1">{insight.icon}</div>
                           <div>
                              <h4 className="text-sm font-bold text-white mb-2">{insight.title}</h4>
                              <p className="text-xs text-slate-400 leading-relaxed font-medium">{insight.desc}</p>
                           </div>
                        </div>
                      ))}
                   </div>

                   <button className="w-full mt-8 py-3 bg-indigo-600/20 border border-indigo-500/20 rounded-xl text-xs font-bold text-indigo-400 uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all">
                      View All AI Insights
                   </button>
                </div>

                {/* Database Status */}
                <div className="bg-[#080812] border border-white/5 rounded-3xl p-8">
                   <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                         <Database className="w-5 h-5 text-slate-400" />
                         <h3 className="text-lg font-bold text-white tracking-tight">Database Status</h3>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/10 rounded-md">
                         <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                         <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Healthy</span>
                      </div>
                   </div>

                   <div className="space-y-4 mb-8">
                      {[
                        { label: 'MySQL Database', value: 'Connected', color: 'text-emerald-400' },
                        { label: 'Tables', value: '24' },
                        { label: 'Active Queries', value: '12' },
                        { label: 'Response Time', value: '45ms', color: 'text-emerald-400' },
                      ].map((stat, i) => (
                        <div key={i} className="flex items-center justify-between text-xs font-bold">
                           <span className="text-slate-500">{stat.label}</span>
                           <span className={stat.color || 'text-white'}>{stat.value}</span>
                        </div>
                      ))}
                   </div>

                   <div className="p-6 bg-gradient-to-r from-indigo-600/20 to-transparent border border-indigo-500/20 rounded-2xl">
                      <div className="flex items-center justify-between">
                         <div>
                            <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Weekly Backup</div>
                            <div className="text-sm font-bold text-white">Completed Successfully</div>
                         </div>
                         <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      </div>
                   </div>
                </div>

                {/* Regional Stats / Map Placeholder */}
                <div className="bg-[#080812] border border-white/5 rounded-3xl p-8">
                   <div className="flex items-center justify-between mb-8">
                      <h3 className="text-lg font-bold text-white tracking-tight">Sales by Region</h3>
                      <Globe className="w-5 h-5 text-indigo-500" />
                   </div>
                   <div className="aspect-square relative overflow-hidden flex items-center justify-center p-4">
                      {/* Stylized Map Icon/SVG */}
                      <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop" className="w-full h-full object-cover rounded-2xl opacity-20 contrast-125 grayscale" alt="Map" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080812] to-transparent"></div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                         <MapPin className="w-12 h-12 text-indigo-500 mb-4 animate-bounce" />
                         <h4 className="text-xl font-bold text-white mb-2">South India Leads</h4>
                         <p className="text-xs text-slate-500 font-medium tracking-wide">68.4% of total domestic sales coming from Karnataka and Telangana regions.</p>
                      </div>
                   </div>
                </div>
             </div>

             {/* Tech Stack Horizontal Bar */}
             <div className="bg-[#080812] border border-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                   <h4 className="text-sm font-bold text-white mb-1">System Tech Stack</h4>
                   <p className="text-xs text-slate-500 font-medium">Core technological backbone powering analytics</p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
                   {['React.js', 'Node.js', 'TypeScript', 'MySQL', 'Python', 'Recharts', 'Tailwind CSS'].map((tech, i) => (
                      <span key={i} className="text-[10px] font-black text-white uppercase tracking-[0.3em] italic">{tech}</span>
                   ))}
                </div>
             </div>

             {/* Footer Mission Banner */}
             <div className="bg-gradient-to-r from-indigo-900/40 via-indigo-900/20 to-transparent border border-indigo-500/30 rounded-[2.5rem] p-10 flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                   <Rocket className="w-64 h-64 text-white" />
                </div>
                <div className="flex flex-col lg:flex-row items-center gap-10 relative z-10 text-center lg:text-left">
                   <div className="w-24 h-24 bg-indigo-600 rounded-3xl shadow-[0_0_50px_rgba(79,70,229,0.5)] flex items-center justify-center animate-pulse">
                      <Rocket className="w-12 h-12 text-white" />
                   </div>
                   <div>
                      <h2 className="text-3xl font-display font-bold text-white mb-4">Turning Data into Decisions.</h2>
                      <p className="text-xl text-indigo-300 font-bold tracking-tight mb-2">Building Solutions for <span className="text-white impact-text italic uppercase">Bharat.</span></p>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-widest opacity-60">Empowering India with Code & AI.</p>
                   </div>
                </div>
                <div className="flex gap-12 relative z-10">
                   <div className="text-center">
                      <div className="text-4xl font-black text-white impact-text mb-1">25+</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Projects Built</div>
                   </div>
                   <div className="text-center">
                      <div className="text-4xl font-black text-white impact-text mb-1">1000+</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Problems Solved</div>
                   </div>
                </div>
             </div>
          </main>
        </div>
      </div>
    </motion.div>
  );
}
