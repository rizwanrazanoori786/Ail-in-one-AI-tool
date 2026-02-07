
import React, { useState, useEffect } from 'react';
import { Sidebar, BottomNav } from './Navigation';
import { Search, Sun, Moon, User, Menu, X, Globe, ArrowLeft, ChevronDown, Zap, Mail, Twitter, Instagram, Linkedin, Github, Heart, Send } from 'lucide-react';
import { APP_NAME, LANGUAGES, APP_LOGO } from '../constants';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const NewsTicker: React.FC = () => {
  const ads = [
    "🚀 New: Veo 3 Video Generator Ab Available Hai!",
    "🕌 Islamic AI Assistant - Accurate Guidance.",
    "⚡ Prime AI Suite - Fast & Powerful.",
    "🎙️ Studio Voice TTS Updated - Try Now.",
    "🎨 Text to Image - Ultra HD Results.",
    "📄 PDF Generator Tool Ab Live Hai."
  ];

  return (
    <div className="fixed top-16 left-0 right-0 z-20 h-7 bg-slate-900/95 dark:bg-black/90 backdrop-blur-md border-b border-emerald-500/20 flex items-center overflow-hidden">
      <div className="ticker-track">
        {[...ads, ...ads].map((ad, i) => (
          <div key={i} className="ticker-item">
            <Zap size={10} className="text-emerald-500 fill-emerald-500" />
            <span>{ad}</span>
          </div>
        ))}
      </div>
      <style>{`
        .ticker-track { display: flex; align-items: center; gap: 3rem; width: max-content; animation: ticker-scroll 45s linear infinite; }
        .ticker-item { display: flex; align-items: center; gap: 0.5rem; white-space: nowrap; font-size: 10px; font-weight: 800; color: #e2e8f0; text-transform: uppercase; letter-spacing: 0.05em; }
        @keyframes ticker-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      `}</style>
    </div>
  );
};

const Header: React.FC<{ toggleSidebar: () => void, isDark: boolean, toggleTheme: () => void }> = ({ toggleSidebar, isDark, toggleTheme }) => {
  const [langOpen, setLangOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const currentLangObj = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];
  const isHome = location.pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/90 dark:bg-dark-950/90 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 flex items-center justify-between px-4 md:px-6 z-[100] shadow-sm">
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="p-2 text-slate-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-all">
          <Menu size={24} />
        </button>
        {!isHome && (
           <button onClick={() => navigate(-1)} className="p-2 text-slate-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-all">
             <ArrowLeft size={24} />
           </button>
        )}
        <Link to="/" className="flex items-center gap-2 group">
           <img src={APP_LOGO} alt="Iqra AI" className="w-9 h-9 object-contain group-hover:scale-110 transition-transform" />
           <span className="font-black text-xl text-slate-900 dark:text-white tracking-tighter hidden xs:block">
             IQRA <span className="text-emerald-500">DIGITAL</span>
           </span>
        </Link>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="relative">
          <button 
            onClick={() => setLangOpen(!langOpen)} 
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all text-[10px] font-black uppercase tracking-widest border ${
                langOpen ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-gray-100 dark:bg-white/5 text-slate-700 dark:text-gray-300 border-transparent'
            }`}
          >
            <Globe size={14} />
            <span>{currentLangObj.code}</span>
            <ChevronDown size={12} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`}/>
          </button>
          
          {langOpen && (
            <>
              <div className="fixed inset-0 z-[110]" onClick={() => setLangOpen(false)}></div>
              <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-dark-900 border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl z-[120] py-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
                {LANGUAGES.map(lang => (
                  <button 
                    key={lang.code} 
                    onClick={() => { setLanguage(lang.code); setLangOpen(false); }} 
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between hover:bg-emerald-500/10 transition-colors ${language === lang.code ? 'text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/5' : 'text-slate-700 dark:text-gray-300'}`}
                  >
                    <span>{lang.native}</span>
                    {language === lang.code && <Zap size={12} className="fill-emerald-500 text-emerald-500" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        
        <button onClick={toggleTheme} className="p-2.5 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-all">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <Link to="/profile" className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-emerald-700 p-[2px] ml-1">
          <div className="w-full h-full rounded-[10px] bg-white dark:bg-dark-900 flex items-center justify-center">
            <User size={18} className="text-emerald-500" />
          </div>
        </Link>
      </div>
    </header>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const location = useLocation();

  useEffect(() => { setSidebarOpen(false); }, [location]);
  
  const toggleTheme = () => {
    const isNowDark = !isDark;
    document.documentElement.classList.toggle('dark', isNowDark);
    setIsDark(isNowDark);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 flex flex-col transition-colors duration-300">
      <Header toggleSidebar={() => setSidebarOpen(true)} isDark={isDark} toggleTheme={toggleTheme} />
      <NewsTicker />
      
      {sidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[150] backdrop-blur-sm transition-opacity" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-72 bg-white dark:bg-dark-950 z-[160] transform transition-transform duration-300 ease-out shadow-2xl">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </>
      )}

      {/* Full Width Layout Container */}
      <main className="flex-1 pt-24 pb-20 px-3 md:px-6 w-full">
          {children}
      </main>

      <BottomNav />
    </div>
  );
};
