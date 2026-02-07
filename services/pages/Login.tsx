
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { auth, googleProvider } from '../firebase';
import { APP_NAME, APP_LOGO } from '../../constants';
import { Mail, Lock, AlertCircle, ArrowRight, Chrome, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/Button';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/';

  // Catch results from redirect or background popups
  useEffect(() => {
    const checkAuthResult = async () => {
      try {
        const result = await auth.getRedirectResult();
        if (result?.user) {
          navigate(from, { replace: true });
        }
      } catch (err: any) {
        console.error("Redirect Auth Error:", err);
      }
    };
    checkAuthResult();
  }, [navigate, from]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setLoading(true);

    try {
      await auth.signInWithEmailAndPassword(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password'
        ? 'Neural ID or Access Code incorrect.' 
        : 'Authentication gateway timeout. Retry required.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (loading) return;
    setError('');
    setLoading(true);
    
    try {
      const result = await auth.signInWithPopup(googleProvider);
      if (result.user) {
         navigate(from, { replace: true });
      }
    } catch (err: any) {
      console.error("Google Auth Sync Error:", err.code);
      if (err.code === 'auth/popup-blocked') {
        setError('Auth Popup Blocked! Please allow popups for this portal.');
      } else if (err.code === 'auth/unauthorized-domain') {
        setError('Domain Unauthorized. Please add this URL to Firebase Console > Authentication > Settings > Authorized Domains.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        // Just reset loading, no error needed for user cancellation
      } else {
        setError(`Global Auth Sync failed: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Neural Background */}
      <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] bg-indigo-500/10 blur-[120px] rounded-full animate-pulse"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
           <Link to="/" className="inline-block mb-6 group">
              <div className="w-20 h-20 glass rounded-3xl p-3 border border-white/20 shadow-2xl mx-auto group-hover:scale-110 transition-transform">
                <img src={APP_LOGO} alt="Iqra AI" className="w-full h-full object-contain" />
              </div>
           </Link>
           <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase tracking-[0.1em]">{APP_NAME}</h1>
           <p className="text-[10px] text-emerald-500 font-black uppercase tracking-[0.5em] mt-2 flex items-center justify-center gap-2">
             <ShieldCheck size={12} /> Digital Identity Vault
           </p>
        </div>

        <div className="glass-card bg-white/90 dark:bg-dark-900/90 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-gray-200 dark:border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] animate-in fade-in zoom-in duration-500">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-600 dark:text-red-400 text-xs font-black animate-shake">
              <AlertCircle size={18} /> {error}
            </div>
          )}

          <form onSubmit={handleEmailLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Studio Identifier</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-100 dark:bg-dark-950/50 border border-gray-200 dark:border-white/5 rounded-2xl py-4 pl-12 pr-4 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-all font-bold placeholder:font-medium" 
                  placeholder="neural-id@example.com" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Access Code</label>
                {/* Fixed: Removed invalid 'size' prop from Link component */}
                <Link to="/forgot-password" className="text-[10px] font-black text-emerald-600 hover:text-emerald-500 uppercase tracking-tighter">Recover Access</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input 
                  type="password" 
                  required 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-100 dark:bg-dark-950/50 border border-gray-200 dark:border-white/5 rounded-2xl py-4 pl-12 pr-4 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-all font-bold" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            <Button type="submit" isLoading={loading} className="w-full py-4 text-xs font-black bg-emerald-600 shadow-xl shadow-emerald-500/20 active:scale-95 transition-all">
              INITIALIZE PORTAL <ArrowRight size={16} className="ml-2" />
            </Button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px bg-gray-200 dark:bg-white/10 flex-1"></div>
            <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Neural Sync</span>
            <div className="h-px bg-gray-200 dark:bg-white/10 flex-1"></div>
          </div>

          <button 
            onClick={handleGoogleLogin} 
            disabled={loading}
            className="w-full mt-6 py-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-slate-700 dark:text-white rounded-2xl font-black text-[10px] uppercase shadow-md hover:bg-gray-100 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <Chrome size={18} className="text-emerald-500" /> Google Ecosystem
          </button>
        </div>

        <p className="text-center mt-10 text-xs font-black text-gray-400 uppercase tracking-widest">
          New to the Studio? <Link to="/signup" className="text-emerald-600 dark:text-emerald-400 hover:underline">Register Hub ID</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
