import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { TOOLS } from '../../constants';
import { ToolCategory } from '../../types';
import { Zap, ArrowRight, Star } from 'lucide-react';

const PrimeSuite: React.FC = () => {
  const primeTools = TOOLS.filter(tool => tool.category === ToolCategory.PRIME_SUITE);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto w-full pb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                    <Zap className="text-gold-500" fill="currentColor" /> Prime AI Suite
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2">
                    Exclusive, high-performance tools powered by our advanced Prime API Engine.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-2">
            {primeTools.map((tool) => (
                <Link 
                    key={tool.id} 
                    to={tool.route}
                    className="glass-card p-6 rounded-2xl bg-gradient-to-br from-gold-500/5 to-transparent hover:from-gold-500/10 transition-all border border-gold-500/20 hover:border-gold-500/50 group relative overflow-hidden shadow-lg"
                >
                    <div className="absolute top-0 right-0 bg-gold-500 text-white text-[9px] font-bold px-2 py-1 rounded-bl-lg z-10 flex items-center gap-1">
                        <Star size={8} fill="currentColor"/> PRIME
                    </div>
                    
                    <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-500/20 flex items-center justify-center text-gold-600 dark:text-gold-400 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                            <tool.icon size={28} />
                        </div>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-gold-500 transition-colors text-lg">{tool.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">{tool.description}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gold-500/10 flex items-center text-xs font-semibold text-gold-600 dark:text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        Launch Prime Tool <ArrowRight size={12} className="ml-1" />
                    </div>
                </Link>
            ))}
        </div>
        
        {primeTools.length === 0 && (
             <div className="text-center py-20 text-gray-500">
                <p>No Prime Tools configured yet.</p>
            </div>
        )}
      </div>
    </Layout>
  );
};

export default PrimeSuite;