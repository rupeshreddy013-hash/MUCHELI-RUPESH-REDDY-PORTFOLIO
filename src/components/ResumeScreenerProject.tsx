import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Play, 
  Github, 
  CheckCircle2, 
  Database, 
  Code2, 
  Cpu, 
  Layers, 
  FileText, 
  Search, 
  Target, 
  TrendingUp, 
  PieChart,
  ChevronRight,
  Upload,
  Bell,
  Loader2,
  X,
  FileUp
} from 'lucide-react';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp, 
  doc, 
  setDoc,
  getDoc
} from 'firebase/firestore';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  User 
} from 'firebase/auth';
import { db, auth } from '../lib/firebase';

const googleProvider = new GoogleAuthProvider();

interface ResumeScreenerProjectProps {
  onBack: () => void;
}

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const techStack = [
  { name: 'Python', icon: <Code2 className="w-4 h-4 text-yellow-500" /> },
  { name: 'NLP', icon: <Cpu className="w-4 h-4 text-green-500" /> },
  { name: 'Scikit-learn', icon: <Layers className="w-4 h-4 text-orange-500" /> },
  { name: 'Streamlit', icon: <Play className="w-4 h-4 text-red-500" /> },
  { name: 'Pandas', icon: <Database className="w-4 h-4 text-purple-500" /> },
  { name: 'NumPy', icon: <Target className="w-4 h-4 text-blue-500" /> },
  { name: 'PDFMiner', icon: <FileText className="w-4 h-4 text-slate-400" /> },
  { name: 'SQLite', icon: <Database className="w-4 h-4 text-cyan-500" /> },
];

interface CandidateData {
  name: string;
  score: string;
  skills: string[];
  exp: string;
  id?: string;
}

export default function ResumeScreenerProject({ onBack }: ResumeScreenerProjectProps) {
  const [candidates, setCandidates] = useState<CandidateData[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [dashboardStats, setDashboardStats] = useState({
    totalResumes: 324,
    shortlisted: 128,
    avgMatchScore: 78,
    processingTime: '2.4s'
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // 1. Initial connection test
    const testConnection = async () => {
      try {
        const testDoc = doc(db, 'system', 'ping');
        await getDoc(testDoc);
      } catch (error) {
        console.warn("Connection test failed, might be normal if rules are strict.");
      }
    };
    testConnection();

    // 2. Auth state listener
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    return () => unsubscribeAuth();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'auth/google');
    }
  };

  useEffect(() => {
    if (!currentUser) return;

    // 3. Real-time Candidates
    const q = query(
      collection(db, 'candidates'),
      where('userId', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribeCandidates = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as any[];
      
      const formatted = docs.map(d => ({
        name: d.name,
        score: d.score,
        skills: d.skills,
        exp: d.experience,
        id: d.id
      }));

      // Combine with some initial "demo" data if empty to keep the UI looking full
      if (formatted.length === 0) {
        setCandidates([
          { name: 'Arjun Sharma', score: '92%', skills: ['Python', 'ML', 'NLP', 'SQL'], exp: '3.5 Years' },
          { name: 'Neha Verma', score: '89%', skills: ['Python', 'ML', 'SQL'], exp: '2.8 Years' },
          { name: 'Rohan Mehta', score: '85%', skills: ['Python', 'NLP', 'Data Analysis'], exp: '3.2 Years' },
          { name: 'Priya Singh', score: '82%', skills: ['Python', 'ML', 'SQL'], exp: '1.9 Years' },
        ]);
      } else {
        setCandidates(formatted);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'candidates');
    });

    // 4. Real-time Stats
    const statsRef = doc(db, 'stats', currentUser.uid);
    const unsubscribeStats = onSnapshot(statsRef, (doc) => {
      if (doc.exists()) {
        setDashboardStats(doc.data() as any);
      } else {
        // Initialize stats if first time
        setDoc(statsRef, {
          totalResumes: 324,
          shortlisted: 128,
          avgMatchScore: 78,
          processingTime: '2.4s'
        }).catch(err => console.error("Initial stats error", err));
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `stats/${currentUser.uid}`);
    });

    return () => {
      unsubscribeCandidates();
      unsubscribeStats();
    };
  }, [currentUser]);

  const statsDisplay = [
    { label: 'Total Resumes', value: dashboardStats.totalResumes, change: '12%', up: true },
    { label: 'Shortlisted', value: dashboardStats.shortlisted, change: '8%', up: true },
    { label: 'Avg. Match Score', value: dashboardStats.avgMatchScore.toFixed(1) + '%', change: '6%', up: true },
    { label: 'Processing Time', value: dashboardStats.processingTime, change: '15%', up: false },
  ];

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0 && currentUser) {
      simulateAnalysis(files.length);
    }
  };

  const simulateAnalysis = (count: number) => {
    if (!currentUser) return;
    setIsAnalyzing(true);
    
    // Simulate AI extraction and then write to Firestore
    setTimeout(async () => {
      try {
        const newCandidate = { 
          name: 'SAMEER KHAN', 
          score: '96%', 
          skills: ['React', 'Python', 'AI', 'Full Stack'], 
          experience: '4.2 Years',
          userId: currentUser.uid,
          createdAt: serverTimestamp()
        };
        
        // Add to candidates collection
        await addDoc(collection(db, 'candidates'), newCandidate);

        // Update Stats
        const statsRef = doc(db, 'stats', currentUser.uid);
        await setDoc(statsRef, {
          totalResumes: dashboardStats.totalResumes + count,
          shortlisted: dashboardStats.shortlisted + 1,
          avgMatchScore: (dashboardStats.avgMatchScore + 96) / 2, // simplified avg
          processingTime: '2.4s'
        }, { merge: true });

        setIsAnalyzing(false);
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 5000);
      } catch (error) {
        setIsAnalyzing(false);
        handleFirestoreError(error, OperationType.WRITE, 'candidates/stats');
      }
    }, 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-8 lg:p-12 max-w-[1600px] mx-auto min-h-screen relative"
    >
      <input 
        type="file" 
        multiple 
        hidden 
        ref={fileInputRef} 
        onChange={handleFileChange}
        accept=".pdf,.doc,.docx"
      />

      {/* Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-emerald-600 text-white rounded-full font-bold shadow-2xl flex items-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5" />
            Analysis Complete! Top candidate identified.
            <button onClick={() => setShowNotification(false)}>
              <X className="w-4 h-4 ml-2 opacity-60 hover:opacity-100" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-indigo-400 hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-bold uppercase tracking-widest">Back to Projects</span>
      </button>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
        <div className="max-w-2xl">
          <h4 className="text-indigo-500 text-xs font-bold tracking-[0.2em] uppercase mb-4">AI/ML Project</h4>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">AI Resume Screener</h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Al-powered resume screening system that analyzes resumes and ranks candidates based on job fit using NLP and Machine Learning.
          </p>
          <div className="flex flex-wrap gap-3">
            {['AI/ML', 'NLP', 'Scikit-learn', 'Python', 'Streamlit'].map(tag => (
              <span key={tag} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-slate-300 uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all">
                <Play className="w-4 h-4 fill-current" />
                Live Demo
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg font-bold transition-all">
                <Github className="w-4 h-4" />
                View on GitHub
              </button>
            </div>
            {currentUser ? (
               <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  Real-time Data Active
               </div>
            ) : (
               <button 
                 onClick={handleLogin}
                 className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/20 transition-all"
               >
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                 Connect to Database
               </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        {/* Left Column Content */}
        <div className="lg:col-span-4 space-y-12">
          {/* Overview */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-500/10 rounded-lg">
                <Target className="w-5 h-5 text-indigo-400" />
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wider">Overview</h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              An advanced resume screening system that analyzes resumes and ranks candidates based on job description matching using NLP and Machine Learning.
            </p>
            <ul className="space-y-4">
              {[
                'Resume parsing and text extraction',
                'NLP based skill extraction',
                'Job description matching',
                'Candidate ranking and scoring',
                'Interactive dashboard'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-500/10 rounded-lg">
                <Layers className="w-5 h-5 text-indigo-400" />
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wider">Tech Stack</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {techStack.map((tech, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors">
                  {tech.icon}
                  <span className="text-sm font-bold text-slate-300 uppercase tracking-widest">{tech.name}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Dashboard Preview */}
        <div className="lg:col-span-8">
          <div className="bg-[#0b0c14] rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative min-h-[700px]">
             {/* Analyzing Overlay */}
             <AnimatePresence>
                {isAnalyzing && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-x-0 bottom-0 top-[60px] bg-[#0b0c14]/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-12 text-center"
                  >
                    <div className="relative mb-8">
                       <Loader2 className="w-16 h-16 text-indigo-500 animate-spin" />
                       <Cpu className="w-6 h-6 text-white absolute inset-0 m-auto" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 italic tracking-tight">AI Engine Analyzing Resumes...</h3>
                    <div className="w-full max-w-md h-1.5 bg-white/5 rounded-full overflow-hidden mb-6">
                       <motion.div 
                         initial={{ width: "0%" }}
                         animate={{ width: "100%" }}
                         transition={{ duration: 2.8 }}
                         className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,1)]"
                       />
                    </div>
                    <div className="flex flex-col gap-2 text-slate-500 font-mono text-[10px] uppercase font-bold tracking-[0.2em]">
                       <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>Extracting text with PDFMiner...</motion.span>
                       <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}>Tokenizing skills using Spacy NLP...</motion.span>
                       <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.5, delay: 1 }}>Calculating semantic similarity score...</motion.span>
                    </div>
                  </motion.div>
                )}
             </AnimatePresence>

            {/* Dashboard Header Bar */}
            <div className="bg-[#12141d] px-6 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="p-2 bg-white/5 rounded-md text-indigo-500">
                   <Target className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-slate-400 tracking-widest uppercase">Dashboard</span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleUploadClick}
                  disabled={!currentUser || isAnalyzing}
                  className="flex items-center gap-2 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 rounded-md text-xs font-bold text-white shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FileUp className="w-3 h-3" />
                  Upload Resumes
                </button>
                <Bell className="w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-8 space-y-8">
              {/* Top Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statsDisplay.map((stat, i) => (
                  <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{stat.label}</div>
                    <div className="flex items-end justify-between">
                      <div className="text-2xl font-bold text-white tracking-tight">{stat.value}</div>
                      <div className={`text-[10px] font-bold flex items-center gap-1 ${stat.up ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {stat.up ? '↑' : '↓'} {stat.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Donut Chart Mockup */}
                <div className="p-6 bg-white/5 border border-white/5 rounded-2xl col-span-1">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Match Score Distribution</h3>
                  <div className="relative w-40 h-40 mx-auto mb-6">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset="110" className="text-indigo-500" />
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset="240" className="text-indigo-300" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-white">{statsDisplay[0].value}</span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Total</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                     <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="flex items-center gap-2 text-indigo-400">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> 90-100%
                        </span>
                        <span className="text-slate-400">35%</span>
                     </div>
                     <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="flex items-center gap-2 text-indigo-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-300"></div> 70-89%
                        </span>
                        <span className="text-slate-400">45%</span>
                     </div>
                  </div>
                </div>

                {/* Line Chart Mockup */}
                <div className="p-6 bg-white/5 border border-white/5 rounded-2xl md:col-span-2">
                   <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Match Score Over Time</h3>
                      <div className="flex items-center gap-2 px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-slate-400 uppercase">
                        This Month <ChevronRight className="w-3 h-3 rotate-90" />
                      </div>
                   </div>
                   <div className="h-48 flex items-end justify-between gap-1">
                      {[40, 60, 45, 70, 65, 85, 75, 90].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                           <div style={{ height: `${h}%` }} className="w-full bg-indigo-500/20 border-t border-indigo-400/50 rounded-sm hover:bg-indigo-500/40 transition-colors"></div>
                        </div>
                      ))}
                   </div>
                   <div className="mt-4 flex justify-between text-[10px] font-bold text-slate-600 uppercase tracking-widest px-2">
                      <span>May 1</span>
                      <span>May 8</span>
                      <span>May 15</span>
                      <span>May 22</span>
                      <span>May 29</span>
                   </div>
                </div>
              </div>

              {/* Table Section */}
              <div className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Top Matched Candidates</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/[0.02] text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        <th className="px-6 py-3">Candidate</th>
                        <th className="px-6 py-3">Match Score</th>
                        <th className="px-6 py-3">Skills Matched</th>
                        <th className="px-6 py-3">Experience</th>
                        <th className="px-6 py-3 text-right">Resume</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-[10px]">
                      <AnimatePresence initial={false}>
                        {candidates.map((row) => (
                          <motion.tr 
                            key={row.id || row.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="font-bold group hover:bg-white/[0.02] transition-colors"
                          >
                            <td className="px-6 py-4 text-white uppercase tracking-wider">{row.name}</td>
                            <td className="px-6 py-4 text-indigo-400">{row.score}</td>
                            <td className="px-6 py-4">
                              <div className="flex gap-2">
                                {row.skills.map((s, j) => (
                                  <span key={j} className="px-1.5 py-0.5 bg-indigo-500/10 text-[8px] text-indigo-400 uppercase tracking-tighter rounded">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-slate-400">{row.exp}</td>
                            <td className="px-6 py-4 text-right">
                              <button className="px-3 py-1 bg-white/5 hover:bg-indigo-600 border border-white/10 hover:border-indigo-500 text-[10px] text-slate-400 hover:text-white rounded transition-all italic">
                                View
                              </button>
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Decorative Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <section className="mb-20">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-indigo-500/10 rounded-lg">
            <Target className="w-5 h-5 text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-wider italic">Key Features</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            { title: 'Resume Parsing', desc: 'Extract text and information accurately', icon: <FileText className="w-6 h-6" /> },
            { title: 'Skill Extraction', desc: 'NLP model extracts skills and key terms', icon: <Search className="w-6 h-6" /> },
            { title: 'Job Matching', desc: 'Semantic matching with job requirements', icon: <Target className="w-6 h-6" /> },
            { title: 'Candidate Ranking', desc: 'ML model ranks candidates by score', icon: <TrendingUp className="w-6 h-6" /> },
            { title: 'Analytics Dashboard', desc: 'Visual insights and recommendations', icon: <PieChart className="w-6 h-6" /> },
          ].map((feature, i) => (
            <div key={i} className="p-8 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all text-center">
              <div className="w-12 h-12 mx-auto bg-indigo-500/10 rounded-xl flex items-center justify-center mb-6 text-indigo-400">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-3 tracking-wide">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Nav Call to action */}
      <div className="flex justify-center border-t border-white/5 pt-12">
        <button 
          onClick={onBack}
          className="px-8 py-3 bg-[#080812] border border-white/5 hover:border-indigo-500/50 rounded-xl text-slate-400 hover:text-white font-bold tracking-widest uppercase transition-all"
        >
          Explore More Projects
        </button>
      </div>
    </motion.div>
  );
}

