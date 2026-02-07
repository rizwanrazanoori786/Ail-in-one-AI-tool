
import React, { useState } from 'react';
import { Layout } from '../../components/Layout';
import { useAuth } from '../../contexts/AuthContext';
import { 
  User as UserIcon, Shield, CreditCard, LogOut, 
  Trash2, Edit3, Save, CheckCircle, AlertTriangle, 
  Mail, ShieldAlert, Zap, ArrowRight, UserCheck, 
  Globe, Fingerprint, Activity, Key, ShieldCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button';

const Profile: React.FC = () => {
  const { currentUser, logout, updateUser, removeAccount } = useAuth();
  const navigate = useNavigate();
  
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(currentUser?.displayName || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleLogout = async () => {
    if (window.confirm("Disconnect from Iqra Digital AI Studio?")) {
      await logout();
      navigate('/login');
    }
  };

  const handleUpdate = async () => {
    if (!newName.trim()) return;
    setIsSaving(true);
    try {
      await updateUser(newName);
      setIsEditing(false);
    } catch (e) {
      alert("Neural sync error: Profile update failed.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmation = prompt("DANGER: To confirm irreversible account deletion, type 'DELETE' in all caps.");
    if (confirmation === 'DELETE') {
      try {
        await removeAccount();
        navigate('/signup');
      } catch (e) {
        alert("Security protocol: Please sign out and sign back in to verify ownership before deletion.");
      }
    }
  };

  return (
    <Layout>
      <div className="w-full px-2 py-8 md:py-14 animate-in fade-in slide-in-from-bottom-6 duration-1000">
        
        {/* Profile Identity Hero */}
        <div className="relative overflow-hidden rounded-[3.5rem] bg-slate-950 p-10 md:p-16 mb-12 shadow-[0_60px_100px_-25px_rgba(0,0,0,0.6)] border border-white/5 group">
           <div className="absolute top-0 right-0 p-12 opacity-5 text-emerald-500 group-hover:scale-110 transition-transform duration-1000 pointer-events-none">
             <UserIcon size={300} />
           </div>
           <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none"></div>
           
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
              <div className="relative">
                <div className="w-32 h-32 md:w-44 md:h-44 rounded-[3rem] bg-gradient-to-tr from-emerald-500 to-emerald-800 p-[4px] shadow-2xl shadow-emerald-500/10 animate-float">
                  <div className="w-full h-full rounded-[2.8rem] bg-dark-900 flex items-center justify-center text-5xl font-black text-white overflow-hidden">
                    {currentUser?.photoURL ? (
                      <img src={currentUser.photoURL} alt="User Avatar" className="w-full h-full object-cover" />
                    ) : (
                      currentUser?.displayName?.charAt(0) || 'U'
                    )}
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-12 h-12 bg-emerald-500 border-4 border-slate-950 rounded-2xl flex items-center justify-center text-white shadow-xl">
                  <UserCheck size={20} />
                </div>
              </div>

              <div className="flex-1 space-y-4">
                 <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-[0.9]">
                    {currentUser?.displayName || 'Neural Entity'}
                 </h1>
                 <p className="flex items-center justify-center md:justify-start gap-2 text-emerald-400 font-black text-sm uppercase tracking-widest">
                    <Mail size={16} /> {currentUser?.email}
                 </p>
                 <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6">
                    <span className="px-5 py-2 bg-emerald-500/10 backdrop-blur-3xl rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 border border-emerald-500/20 shadow-lg">
                      Certified User
                    </span>
                    <span className="px-5 py-2 bg-indigo-500/10 backdrop-blur-3xl rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 border border-indigo-500/20 shadow-lg">
                      Elite Status
                    </span>
                 </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* Column: Settings & Manager */}
           <div className="lg:col-span-7 space-y-6">
              <div className="glass-card bg-white/95 dark:bg-dark-900/90 p-8 md:p-12 rounded-[3rem] border border-gray-200 dark:border-white/10 shadow-2xl relative overflow-hidden">
                 <div className="flex items-center justify-between mb-10">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-[0.3em] flex items-center gap-3">
                       <Fingerprint size={20} className="text-emerald-600" /> Identity Dashboard
                    </h3>
                    {!isEditing ? (
                      <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 dark:bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 transition-all border border-transparent hover:border-emerald-500/20">
                        <Edit3 size={14} /> Update Handle
                      </button>
                    ) : (
                      <button onClick={handleUpdate} disabled={isSaving} className="flex items-center gap-2 px-8 py-2.5 bg-emerald-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 hover:scale-105 transition-all">
                        <Save size={14} /> Commit Sync
                      </button>
                    )}
                 </div>

                 <div className="space-y-8">
                    <div className="space-y-3 group">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1 group-focus-within:text-emerald-500 transition-colors">Neural Display Name</label>
                       <div className="relative">
                          <UserIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input 
                            type="text" 
                            value={newName} 
                            disabled={!isEditing}
                            onChange={(e) => setNewName(e.target.value)}
                            className={`w-full bg-gray-50 dark:bg-dark-950/50 border rounded-3xl py-5 pl-16 pr-6 text-slate-900 dark:text-white transition-all font-black text-lg ${isEditing ? 'border-emerald-500 ring-4 ring-emerald-500/10 bg-white dark:bg-black' : 'border-gray-200 dark:border-white/5 cursor-not-allowed opacity-70'}`} 
                          />
                       </div>
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Verified Studio Email</label>
                       <div className="relative">
                          <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <div className="w-full bg-gray-50/50 dark:bg-dark-950/30 border border-gray-100 dark:border-white/5 rounded-3xl py-5 pl-16 pr-6 text-gray-400 font-bold text-base truncate">
                             {currentUser?.email}
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Ecosystem Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="glass-card p-8 rounded-[2.5rem] bg-emerald-500/5 border border-emerald-500/10 shadow-lg group hover:bg-emerald-500/10 transition-all duration-500">
                    <div className="flex items-center justify-between mb-4">
                        <Globe className="text-emerald-500 group-hover:rotate-45 transition-transform duration-700" size={24} />
                        <span className="px-3 py-1 bg-emerald-500/10 rounded-full text-[9px] font-black text-emerald-500 uppercase tracking-widest">Global</span>
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Ecosystem Tier</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">PRO ELITE</p>
                 </div>
                 <div className="glass-card p-8 rounded-[2.5rem] bg-indigo-500/5 border border-indigo-500/10 shadow-lg group hover:bg-indigo-500/10 transition-all duration-500">
                    <div className="flex items-center justify-between mb-4">
                        <Activity className="text-indigo-500 animate-pulse" size={24} />
                        <span className="px-3 py-1 bg-indigo-500/10 rounded-full text-[9px] font-black text-indigo-500 uppercase tracking-widest">Active</span>
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Studio Credits</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">UNLIMITED</p>
                 </div>
              </div>
           </div>

           {/* Column: Security Zones */}
           <div className="lg:col-span-5 space-y-6">
              
              {/* Account Management */}
              <div className="glass-card bg-white/95 dark:bg-dark-900/90 p-10 rounded-[3rem] border border-gray-200 dark:border-white/10 shadow-2xl space-y-4">
                 <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4 text-center">Security Access</h3>
                 
                 <button onClick={handleLogout} className="w-full py-5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/5 rounded-3xl font-black text-[11px] uppercase tracking-[0.2em] text-slate-700 dark:text-white flex items-center justify-center gap-4 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all shadow-sm active:scale-95 group">
                    <LogOut size={18} className="text-emerald-600 group-hover:text-white transition-colors" /> EXIT NEURAL NODE
                 </button>
                 
                 <div className="pt-2">
                    <p className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-widest">Linked to Google ecosystem</p>
                 </div>
              </div>

              {/* THE DANGER ZONE */}
              <div className="glass-card bg-red-600/5 border border-red-600/20 p-10 rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(220,38,38,0.1)] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-6 opacity-5 text-red-600 group-hover:rotate-12 transition-transform duration-1000 pointer-events-none">
                    <ShieldAlert size={140} />
                 </div>
                 
                 <div className="relative z-10">
                    <h3 className="text-red-600 font-black uppercase text-xs tracking-[0.4em] mb-6 flex items-center gap-3">
                       <AlertTriangle size={20} /> CRITICAL WARNING
                    </h3>
                    <p className="text-[11px] text-red-500/70 font-black mb-10 leading-relaxed uppercase tracking-widest">
                       Deletion will permanently purge all identity records, assets, and metadata from the neural nodes. 
                    </p>
                    
                    <button onClick={handleDeleteAccount} className="w-full py-5 bg-red-600/10 hover:bg-red-600 text-red-600 hover:text-white border border-red-600/20 rounded-3xl font-black text-[11px] uppercase tracking-[0.2em] transition-all shadow-lg hover:shadow-red-600/40 flex items-center justify-center gap-3 active:scale-95">
                       <Trash2 size={18} /> PURGE STUDIO ID
                    </button>
                 </div>
              </div>
           </div>
        </div>

        <div className="mt-20 text-center space-y-4">
           <div className="inline-flex items-center gap-3 px-6 py-2 bg-dark-900 rounded-full border border-white/10">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em]">System Secure • Nomimal Status</span>
           </div>
           <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.6em]">IQRA DIGITAL NEURAL INFRASTRUCTURE • v3.0.0</p>
        </div>
      </div>
      
      <style>{`
        .animate-float { animation: float 8s ease-in-out infinite; }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
      `}</style>
    </Layout>
  );
};

export default Profile;
