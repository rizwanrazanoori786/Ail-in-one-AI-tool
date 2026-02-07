
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { TOOLS, APP_LOGO } from '../../constants';
import { ToolCategory } from '../../types';
import { 
  Sparkles, ArrowRight, Star, Zap, ChevronLeft, ChevronRight, 
  Play, ShieldCheck, Gem, Grid, Cpu, Layers, Rocket, 
  Twitter, Instagram, Linkedin, Github, Mail, Globe, Heart, Activity, Users, BarChart3
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const slides = [
  {
    id: 1,
    label: 'PREMIUM STUDIO',
    title: 'Experience Neural',
    highlight: 'Excellence',
    description: 'Unlock Enterprise-grade AI with Studio Voice, 4K Art, and high-speed processing logic.',
    buttonText: 'Get Pro Access',
    buttonLink: '/pricing',
    bg: 'from-[#064e3b] to-black',
    accent: 'text-amber-400',
    icon: <Gem size={18} className="text-amber-400" />
  },
  {
    id: 2,
    label: 'CINEMATIC ENGINE',
    title: 'Text to High-End',
    highlight: '3D Video',
    description: 'Generate stunning 720p cinematic animations and 3D media assets instantly.',
    buttonText: 'Launch Studio',
    buttonLink: '/tool/text-to-video',
    bg: 'from-indigo-950 to-slate-950',
    accent: 'text-indigo-400',
    icon: <Play size={18} className="text-indigo-400" fill="currentColor" />
  },
  {
    id: 3,
    label: 'FAITH & WISDOM',
    title: 'Authentic Islamic',
    highlight: 'Guidance',
    description: 'Verified Quranic knowledge combined with advanced productivity tools for the modern Ummah.',
    buttonText: 'Explore Now',
    buttonLink: '/tool/islamic-assistant',
    bg: 'from-emerald-900 to-[#022c22]',
    accent: 'text-emerald-400',
    icon: <ShieldCheck size={18} className="text-emerald-400" />
  }
];

const Home: React.FC = () => {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const timerRef = useRef<any>(null);

  // Auto-slide Logic
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      handleNext();
    }, 6000);
  };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [current]);

  const handleNext = () => setCurrent((prev) => (prev + 1) % slides.length);
  const handlePrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // Touch/Swipe Handlers
  const minSwipeDistance = 50;
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrev();
  };

  const popularToolIds = ['ai-chat', 'islamic-assistant', 'image-gen', 'text-to-video', 'smart-pdf-gen', 'text-to-voice'];
  const displayTools = TOOLS.filter(t => popularToolIds.includes(t.id));
  const categories = Object.values(ToolCategory).slice(0, 8) as string[];

  return (
    <Layout>
      <div className="w-full space-y-16 pb-12">
        
        {/* HARD-DISPLAY 3D GLASS CAROUSEL - Full Width */}
        <section 
          className="relative w-full h-[550px] md:h-[500px] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] bg-black group select-none"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {slides.map((slide, index) => (
            <div 
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col md:flex-row items-center justify-between p-8 md:p-20 bg-gradient-to-br ${slide.bg} ${
                index === current ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-105 translate-x-20 pointer-events-none'
              }`}
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>

              <div className="relative z-20 flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/20 mb-6 backdrop-blur-2xl transition-all duration-700 delay-300 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                  {slide.icon}
                  <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${slide.accent}`}>
                    {slide.label}
                  </span>
                </div>
                
                <h1 className={`text-4xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tighter transition-all duration-700 delay-500 ${index === current ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
                  {slide.title} <br/>
                  <span className={`${slide.accent} filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]`}>{slide.highlight}</span>
                </h1>
                
                <p className={`text-sm md:text-lg text-gray-400 mb-10 max-w-2xl font-medium leading-relaxed transition-all duration-700 delay-700 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                  {slide.description}
                </p>

                <div className={`flex flex-wrap gap-4 justify-center md:justify-start transition-all duration-700 delay-900 ${index === current ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
                  <Link to={slide.buttonLink} className="px-12 py-4.5 bg-white text-black rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl active:scale-95">
                    {slide.buttonText}
                  </Link>
                  <Link to="/tools" className="px-12 py-4.5 glass border border-white/20 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-xl">
                    Discovery
                  </Link>
                </div>
              </div>

              <div className={`relative w-48 h-48 md:w-[480px] md:h-[480px] flex-shrink-0 transition-all duration-1000 delay-300 ${index === current ? 'scale-100 opacity-100 rotate-0 translate-x-0' : 'scale-50 opacity-0 rotate-12 translate-x-20'}`}>
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl rounded-[4rem] border border-white/10 shadow-[inset_0_0_60px_rgba(255,255,255,0.1)] -rotate-6 transform scale-105"></div>
                  <div className="absolute inset-4 border-2 border-emerald-500/20 rounded-[3.5rem] animate-spin-slow pointer-events-none"></div>
                  <div className="relative z-10 w-full h-full p-10 flex items-center justify-center animate-float">
                    <img src={APP_LOGO} alt="Iqra Mascot" className="w-full h-full object-contain filter drop-shadow-[0_40px_60px_rgba(0,0,0,0.9)]" />
                  </div>
              </div>
            </div>
          ))}
        </section>

        {/* 3D GLASS DISCOVERY CATEGORIES */}
        <section className="px-1">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <Grid size={22} />
              </div> 
              {t('browse_categories')}
            </h2>
            <Link to="/tools" className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest hover:text-emerald-500 transition-colors flex items-center gap-2 group">
              {t('see_all')} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-8 pt-4 no-scrollbar snap-x perspective-1000">
            {categories.map((cat, idx) => (
              <Link 
                key={cat} 
                to={`/tools?category=${encodeURIComponent(cat as string)}`}
                className={`flex-shrink-0 snap-center px-10 py-6 rounded-[2.5rem] bg-white dark:bg-dark-900/50 backdrop-blur-2xl border border-gray-200 dark:border-white/10 shadow-lg hover:shadow-2xl hover:-translate-y-3 hover:border-emerald-500 transition-all duration-500 group animate-in zoom-in`}
                style={{ animationDelay: `${idx * 150}ms`, animationFillMode: 'both' }}
              >
                <div className="flex flex-col items-center gap-3">
                   <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                      <Sparkles size={20} />
                   </div>
                   <span className="text-xs font-black text-slate-800 dark:text-gray-200 uppercase tracking-[0.2em] group-hover:text-emerald-500 transition-colors">
                     {cat}
                   </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Tools Grid */}
        <section className="px-1">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
               <Rocket size={24} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{t('popular_tools')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayTools.map((tool) => (
              <Link 
                key={tool.id} 
                to={tool.route}
                className="glass-card p-8 rounded-[2.5rem] bg-white dark:bg-dark-900/40 hover:bg-gray-50 dark:hover:bg-dark-900 transition-all border border-gray-200 dark:border-white/5 hover:border-emerald-500/50 group relative overflow-hidden shadow-2xl"
              >
                {tool.isPremium && (
                  <div className="absolute top-0 right-0 bg-amber-500 text-white text-[9px] font-black px-4 py-2 rounded-bl-3xl shadow-xl z-10 flex items-center gap-1">
                    <Zap size={10} fill="currentColor" /> {t('premium')}
                  </div>
                )}
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner">
                    <tool.icon size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black text-slate-900 dark:text-white mb-1 group-hover:text-emerald-500 transition-colors text-xl leading-none">{tool.name}</h3>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">{tool.category}</p>
                  </div>
                </div>
                <p className="mt-6 text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2 min-h-[40px]">{tool.description}</p>
                <div className="mt-8 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 text-emerald-500">
                  <span className="text-[9px] font-black uppercase tracking-widest">Execute Neural Command</span>
                  <ArrowRight size={18} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3D NEURAL ANALYTICS SECTION - LIGHT MODE FRIENDLY */}
        <section className="relative w-full perspective-2000 py-10">
          <div className="relative z-10 p-1 bg-gradient-to-r from-emerald-500/20 via-white/10 to-emerald-500/20 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)]">
             {/* Use bg-white for light mode opacity, dark-950/80 for dark */}
             <div className="bg-white dark:bg-dark-950/80 backdrop-blur-3xl rounded-[2.9rem] p-10 md:p-14 border border-white/20 dark:border-white/5 flex flex-col md:flex-row items-center justify-around gap-12 overflow-hidden transform rotate-x-6 hover:rotate-x-0 transition-all duration-1000">
                {/* Visualizer Background */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>

                {/* Stat 1: Live Nodes */}
                <div className="relative group text-center flex flex-col items-center gap-4 hover:-translate-y-4 transition-transform duration-500">
                   <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-500 shadow-2xl relative">
                      <Activity size={32} className="animate-pulse" />
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full animate-ping"></div>
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">4,289</h4>
                      <p className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.3em]">Neural Nodes Active</p>
                   </div>
                </div>

                {/* Divider Line */}
                <div className="hidden md:block w-px h-24 bg-gradient-to-b from-transparent via-gray-300 dark:via-white/10 to-transparent"></div>

                {/* Stat 2: Global Reach */}
                <div className="relative group text-center flex flex-col items-center gap-4 hover:-translate-y-4 transition-transform duration-500">
                   <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-2xl">
                      <Globe size={32} className="animate-spin-slow" />
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">1.2M+</h4>
                      <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.3em]">Worldwide Users</p>
                   </div>
                </div>

                {/* Divider Line */}
                <div className="hidden md:block w-px h-24 bg-gradient-to-b from-transparent via-gray-300 dark:via-white/10 to-transparent"></div>

                {/* Stat 3: App Rating */}
                <div className="relative group text-center flex flex-col items-center gap-4 hover:-translate-y-4 transition-transform duration-500">
                   <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shadow-2xl">
                      <Star size={32} fill="currentColor" />
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">4.9/5</h4>
                      <p className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-[0.3em]">User Satisfaction</p>
                   </div>
                </div>

                {/* Divider Line */}
                <div className="hidden md:block w-px h-24 bg-gradient-to-b from-transparent via-gray-300 dark:via-white/10 to-transparent"></div>

                {/* Stat 4: Popularity */}
                <div className="relative group text-center flex flex-col items-center gap-4 hover:-translate-y-4 transition-transform duration-500">
                   <div className="w-16 h-16 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-500 shadow-2xl">
                      <BarChart3 size={32} />
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">TOP #1</h4>
                      <p className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.3em]">Islamic Tech Rank</p>
                   </div>
                </div>
             </div>
          </div>
          
          {/* Section Heading Tag */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-emerald-600 rounded-full border border-white/20 shadow-2xl z-20">
             <span className="text-[9px] font-black text-white uppercase tracking-[0.5em]">Global Ecosystem Status</span>
          </div>
        </section>

        {/* PREMIUM 3D GLASS FOOTER - RESTORED */}
        <footer className="relative w-full perspective-2000 mt-20 px-1">
            <div className="relative z-10 p-12 md:p-16 rounded-[4rem] glass-footer-plank border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-700 hover:rotate-x-0">
                {/* 3D Glowing Elements */}
                <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full"></div>
                <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-20">
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-1 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 glass rounded-3xl p-3 border border-white/20 shadow-2xl animate-float">
                                <img src={APP_LOGO} alt="Iqra AI" className="w-full h-full object-contain" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-white tracking-tighter">IQRA AI</h3>
                                <p className="text-[10px] text-emerald-400 uppercase font-black tracking-widest">Digital Platform</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed font-medium">
                            Architecting the future of ethical Intelligence. Bridging ancient wisdom with modern neural engines.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-all active:scale-90">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Systems */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-black text-white uppercase tracking-[0.3em] border-b border-white/10 pb-4">AI Ecosystem</h4>
                        <ul className="space-y-4">
                            {['Studio Voice Labs', 'Cinematic Video', 'Vision AI OCR', 'PDF Architect'].map((item, i) => (
                                <li key={i}>
                                    <Link to="/tools" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-2 group">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/30 group-hover:bg-emerald-500 transition-colors"></div>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Community */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-black text-white uppercase tracking-[0.3em] border-b border-white/10 pb-4">Community</h4>
                        <ul className="space-y-4">
                            {['Islamic Guidance', 'Developer Zone', 'FAQ & Support', 'Pricing Plans'].map((item, i) => (
                                <li key={i}>
                                    <Link to="/faq" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-2 group">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/30 group-hover:bg-indigo-500 transition-colors"></div>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-black text-white uppercase tracking-[0.3em] border-b border-white/10 pb-4">Neural Updates</h4>
                        <div className="glass p-1 rounded-2xl flex items-center border border-white/10 focus-within:border-emerald-500/50 transition-all">
                            <input 
                                type="email" 
                                placeholder="Neural ID (Email)" 
                                className="bg-transparent border-none focus:ring-0 text-sm p-3 w-full text-white placeholder-gray-500"
                            />
                            <button className="p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition-all">
                                <Mail size={18} />
                            </button>
                        </div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase leading-tight">
                            Get weekly logs on new neural models & studio features.
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <p className="text-[11px] font-black text-gray-500 uppercase tracking-widest">
                            © 2025 IQRA DIGITAL. ALL SYSTEMS NOMINAL.
                        </p>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full glass border border-emerald-500/20 text-emerald-500 animate-pulse">
                            <Activity size={10} />
                            <span className="text-[9px] font-black uppercase tracking-widest">Neural Link: ONLINE</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-500 text-[11px] font-black uppercase tracking-widest">
                        <span>MADE WITH</span>
                        <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
                        <span>FOR THE UMMAH</span>
                        <div className="w-1 h-1 rounded-full bg-gray-700"></div>
                        <Globe size={14} className="hover:text-white transition-colors cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>

      </div>
      
      <style>{`
        .perspective-2000 { perspective: 2000px; }
        .glass-footer-plank {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(2, 6, 23, 0.95));
            backdrop-filter: blur(40px);
            transform: rotateX(8deg);
            transform-origin: bottom;
            transition: transform 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .glass-footer-plank:hover {
            transform: rotateX(0deg);
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .rotate-x-6 {
           transform: rotateX(6deg);
        }
      `}</style>
    </Layout>
  );
};

export default Home;
