
import React from 'react';
import { 
  Home, Grid, Settings, FileText, 
  ChevronRight, Crown,
  MessageSquare, Image as ImageIcon, Video, Mic,
  BookOpen, Code, FileCheck, FileDigit,
  Music, ScanText, Film, Sparkles, UserCircle, Zap, HelpCircle
} from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { APP_LOGO } from '../constants';

interface SidebarProps {
  onClose: () => void;
}

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { icon: Home, label: t('home'), path: '/' },
    { icon: Grid, label: t('tools'), path: '/tools' },
    { icon: MessageSquare, label: t('chat'), path: '/chat' },
    { icon: Settings, label: t('settings'), path: '/settings' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-dark-950/95 backdrop-blur-xl border-t border-gray-200 dark:border-white/10 pb-safe pt-2 md:hidden shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.label} 
              to={item.path}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'}`}
            >
              <item.icon size={22} className={`mb-1 transition-transform ${isActive ? 'scale-110' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ onClose }) => {
  const location = useLocation();
  const { t } = useLanguage();
  
  const groups = [
    {
      title: t('menu_main'),
      items: [
        { icon: Home, label: t('home'), path: '/' },
        { icon: Grid, label: t('tools'), path: '/tools' },
        { icon: MessageSquare, label: t('chat'), path: '/chat' },
        { icon: BookOpen, label: t('islamic_assistant'), path: '/tool/islamic-assistant' },
      ]
    },
    {
      title: t('menu_special'),
      items: [
        { icon: Zap, label: t('prime_suite'), path: '/prime-suite' },
      ]
    },
    {
      title: t('menu_pdf'),
      items: [
        { icon: FileDigit, label: 'Universal PDF Gen', path: '/tool/smart-pdf-gen' },
        { icon: FileCheck, label: 'PDF Summarizer', path: '/tool/pdf-summary' },
        { icon: FileText, label: 'PDF to Text', path: '/tool/pdf-to-text' },
        { icon: UserCircle, label: 'Resume Builder', path: '/tool/resume-builder' },
      ]
    },
    {
      title: t('menu_image'),
      items: [
        { icon: ImageIcon, label: 'Image Generator', path: '/tool/image-gen' },
        { icon: Sparkles, label: 'Image to Image', path: '/tool/image-to-image' },
        { icon: ScanText, label: 'Image to Text (OCR)', path: '/tool/image-to-text' },
        { icon: UserCircle, label: '3D Cartoon Gen', path: '/tool/3d-cartoon' },
        { icon: Video, label: 'Video Generator', path: '/tool/text-to-video' },
        { icon: Film, label: 'Image to Video', path: '/tool/image-to-video' },
      ]
    },
    {
      title: t('menu_audio'),
      items: [
        { icon: Mic, label: 'Voice AI (TTS)', path: '/tool/text-to-voice' },
        { icon: Music, label: 'Music Generator', path: '/tool/text-to-music' },
        { icon: FileText, label: 'Speech to Text', path: '/tool/speech-to-text' },
      ]
    },
    {
      title: t('menu_dev'),
      items: [
        { icon: Code, label: 'Pro Code Generator', path: '/tool/code-gen' },
      ]
    },
    {
      title: t('menu_system'),
      items: [
        { icon: Crown, label: t('upgrade_plan'), path: '/pricing' },
        { icon: Settings, label: t('settings'), path: '/settings' },
        { icon: HelpCircle, label: 'FAQ & Support', path: '/faq' },
        { icon: FileText, label: t('legal'), path: '/legal' },
      ]
    }
  ];

  return (
    <div className="h-full flex flex-col bg-white dark:bg-dark-950">
      {/* SIDEBAR LOGO AREA */}
      <div className="h-24 flex-shrink-0 flex items-center px-6 border-b border-gray-200 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 relative drop-shadow-xl hover:scale-105 transition-transform">
             <img src={APP_LOGO} alt="Iqra AI" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="block text-xl font-bold text-slate-900 dark:text-white leading-none tracking-tight">Iqra AI</span>
            <span className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">Digital Platform</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-8 no-scrollbar">
        {groups.map((group, idx) => (
          <div key={idx}>
            <h3 className="px-4 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">{group.title}</h3>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                      isActive 
                        ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold' 
                        : 'text-slate-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} className={isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 group-hover:text-slate-900 dark:group-hover:text-white'} />
                      <span className="text-sm">{item.label}</span>
                    </div>
                    {isActive && <ChevronRight size={16} />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 flex-shrink-0 border-t border-gray-200 dark:border-white/5">
        <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-900/40 to-dark-900 border border-emerald-500/10 relative overflow-hidden group">
          <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors"></div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 relative z-10">Premium Access</h3>
          <p className="text-xs text-gray-500 dark:text-emerald-200/70 mb-3 relative z-10">Unlock all 35+ Tools</p>
          <Link 
            to="/pricing" 
            onClick={onClose}
            className="block w-full text-center py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors relative z-10 shadow-lg shadow-emerald-500/20"
          >
            {t('upgrade_plan')}
          </Link>
        </div>
      </div>
    </div>
  );
};
