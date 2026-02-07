import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { TOOLS, APP_LOGO } from '../constants';
import { ToolCategory } from '../types';
import { Sparkles, ArrowRight, Star, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Home: React.FC = () => {
  const { t } = useLanguage();
  
  // Filter only Specific "Khas-Khas" (Popular) Tools for the Home Screen
  const popularToolIds = [
    'ai-chat', 
    'islamic-assistant',
    'image-gen',
    'text-to-video',
    'resume-builder',
    'text-to-voice',
    'code-gen'
  ];

  const popularTools = TOOLS.filter(t => popularToolIds.includes(t.id));
  const displayTools = popularTools.length > 0 ? popularTools : TOOLS.slice(0, 6);

  // Fix: Explicitly cast enum values to string array
  const categories = Object.values(ToolCategory).slice(0, 8) as string[];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto w-full space-y-10 pb-8">
        
        {/* Welcome Banner with Robot Mascot */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 to-dark-900 border border-white/5 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-8">
          
          {/* Background Effects */}
          <div className="absolute top-0 right-0 p-12 opacity-10 animate-pulse pointer-events-none">
            <Sparkles size={200} className="text-emerald-400" />
          </div>
          
          {/* Text Content */}
          <div className="relative z-10 max-w-2xl flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/20 mb-4">
              <Star size={12} fill="currentColor" /> #1 Islamic AI Platform
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {t('welcome_title')} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-gold-400">{t('welcome_subtitle')}</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg mx-auto md:mx-0">
              {t('welcome_desc')}
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link 
                to="/chat" 
                className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-1 flex items-center gap-2"
              >
                <Zap size={18} fill="currentColor" /> {t('start_creating')}
              </Link>
              <Link 
                to="/tools" 
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold backdrop-blur-md border border-white/10 transition-all"
              >
                {t('view_all_tools')}
              </Link>
            </div>
          </div>

          {/* Robot Mascot Image */}
          <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0 animate-in slide-in-from-right-10 duration-1000">
             <div className="absolute inset-0 bg-emerald-500/30 blur-2xl rounded-full animate-pulse"></div>
             <img 
               src={APP_LOGO} 
               alt="AI Mascot" 
               className="w-full h-full object-contain relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-500"
             />
          </div>
        </div>

        {/* Quick Categories */}
        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{t('browse_categories')}</h2>
            <Link to="/tools" className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1">
              {t('see_all')} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar px-2 snap-x">
            {categories.map((cat) => (
              <Link 
                key={cat} 
                to={`/tools?category=${encodeURIComponent(cat as string)}`}
                className="flex-shrink-0 snap-start px-6 py-3 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 hover:border-emerald-500 transition-all text-center shadow-sm whitespace-nowrap"
              >
                <span className="text-sm font-medium text-slate-700 dark:text-gray-300">{cat}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular / Featured Tools Only */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 px-2 flex items-center gap-2">
            <Star size={20} className="text-gold-500" fill="currentColor" /> {t('popular_tools')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-2">
            {displayTools.map((tool) => (
              <Link 
                key={tool.id} 
                to={tool.route}
                className="glass-card p-6 rounded-2xl bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 transition-all border border-gray-200 dark:border-white/5 hover:border-emerald-500/50 group relative overflow-hidden shadow-md"
              >
                {tool.isPremium && (
                  <div className="absolute top-0 right-0 bg-gold-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-xl">
                    {t('premium')}
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                    <tool.icon size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-emerald-500 transition-colors">{tool.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{tool.description}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/5 flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {t('open_tool')} <ArrowRight size={12} className="ml-1" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Promo - Islamic Focus */}
        <div className="px-2">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10"></div>
             <div className="relative z-10">
               <h3 className="text-2xl font-bold text-white mb-2">{t('islamic_assistant')}</h3>
               <p className="text-emerald-100 mb-6 max-w-lg mx-auto">Get guidance from Quran & Hadith, generate Duas, and more in a respectful environment.</p>
               <Link to="/tool/islamic-assistant" className="inline-block px-8 py-3 bg-white text-emerald-900 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                 {t('see_all')}
               </Link>
             </div>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default Home;