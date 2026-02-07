
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { TOOLS } from '../../constants';
import { ToolCategory } from '../../types';
import { Search, ArrowRight, Grid, Filter, ChevronDown, Check, Sparkles, Zap } from 'lucide-react';

const AllTools: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const [searchQuery, setSearchQuery] = useState('');
  
  const activeCategory = searchParams.get('category') || 'All';
  const categories = ['All', ...Object.values(ToolCategory)];

  const filteredTools = TOOLS.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCategorySelect = (category: string) => {
    navigate({ search: `?category=${category}` });
  };

  return (
    <Layout>
      <div className="w-full pb-10">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
                <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                    Discovery <span className="text-emerald-500">Center</span>
                </h1>
                <p className="text-gray-500 dark:text-gray-400 font-medium">Explore our ecosystem of {TOOLS.length} production AI tools.</p>
            </div>
            
            <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search tools..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-dark-900 border border-gray-200 dark:border-white/10 rounded-2xl py-3.5 pl-12 pr-6 text-sm focus:outline-none focus:border-emerald-500/50 shadow-xl transition-all"
                />
            </div>
        </div>

        {/* Category Filter Chips */}
        <div className="mb-8 flex gap-2 overflow-x-auto no-scrollbar pb-2 sticky top-[4.5rem] z-30 bg-gray-50/50 dark:bg-dark-950/50 backdrop-blur-md py-2 -mx-4 px-4">
            {categories.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`flex-shrink-0 px-5 py-2 rounded-full text-xs font-bold transition-all border flex items-center gap-2 ${
                    activeCategory === cat 
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-500/20' 
                    : 'bg-white dark:bg-white/5 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-white/5 hover:border-emerald-500/30'
                  }`}
                >
                  {cat}
                </button>
            ))}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTools.map((tool) => (
                <Link 
                    key={tool.id} 
                    to={tool.route}
                    className="group glass-card bg-white dark:bg-dark-900/40 rounded-[2rem] border border-gray-200 dark:border-white/5 p-6 flex flex-col hover:border-emerald-500/50 hover:shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
                >
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                            <tool.icon size={28} />
                        </div>
                        {tool.isPremium ? (
                          <div className="bg-gold-500 text-white text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-gold-500/20">
                             <Sparkles size={10} /> PRO
                          </div>
                        ) : (
                          <div className="bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-500 text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-tighter">
                             FREE
                          </div>
                        )}
                    </div>
                    
                    <div className="flex-1 mb-6">
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg group-hover:text-emerald-500 transition-colors mb-2">{tool.name}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">{tool.description}</p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{tool.category}</span>
                        <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-600 group-hover:text-white transition-all transform group-hover:translate-x-1">
                           <ArrowRight size={16} />
                        </div>
                    </div>
                </Link>
            ))}
        </div>

        {filteredTools.length === 0 && (
            <div className="py-32 text-center">
                <Grid size={48} className="mx-auto text-gray-300 dark:text-gray-800 mb-4" />
                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">No neural paths found for "{searchQuery}"</p>
            </div>
        )}
      </div>
    </Layout>
  );
};

export default AllTools;
