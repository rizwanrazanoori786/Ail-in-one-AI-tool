
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../firebase';
import { APP_NAME, APP_LOGO } from '../../constants';
import { Mail, Lock, User, AlertCircle, ArrowRight, Chrome } from 'lucide-react';
import { Button } from '../../components/Button';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    
    if (password.length < 6) {
        return setError('Password must be at least 6 characters.');
    }

    setLoading(true);
    try {
      const userCredential = await auth.createUserWithEmailAndPassword(email.trim(), password);
      if (userCredential.user) {
        await userCredential.user.updateProfile({ displayName: name });
      }
      navigate('/');
    } catch (err: any) {
      setError(err.message.includes('email-already-in-use') 
        ? 'This email is already registered.' 
        : 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (loading) return;
    setError('');
    setLoading(true);
    
    try {
      const result = await auth.signInWithPopup(googleProvider);
      if (result.user) {
         navigate('/');
      }
    } catch (err: any) {
      console.error("Google Auth Error:", err.code);
      if (err.code === 'auth/unauthorized-domain') {
        setError('Domain Unauthorized. Please add this URL to Firebase Console > Authentication > Settings > Authorized Domains.');
      } else if (err.code === 'auth/popup-blocked') {
        setError('Auth Popup Blocked! Please allow popups.');
      } else if (err.code !== 'auth/popup-closed-by-user') {
        setError(`Google Sign-In Failed: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full"></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
           <Link to="/" className="inline-block mb-6">
              <div className="w-16 h-16 glass rounded-2xl p-2.5 border border-white/20 shadow-xl mx-auto">
                <img src={APP_LOGO} alt="Iqra AI" className="w-full h-full object-contain" />
              </div>
           </Link>
           <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">JOIN THE HUB</h1>
           <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">Step into the future of Digital AI</p>
        </div>

        <div className="glass-card bg-white/80 dark:bg-dark-900/80 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-gray-200 dark:border-white/10 shadow-2xl">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-600 dark:text-red-400 text-sm font-bold">
              <AlertCircle size={18} /> {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  required 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-dark-950 border border-gray-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-all font-medium" 
                  placeholder="e.g. Rizwan Raza" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-dark-950 border border-gray-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-all font-medium" 
                  placeholder="name@example.com" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input 
                  type="password" 
                  required 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-dark-950 border border-gray-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-all font-medium" 
                  placeholder="Min. 6 characters" 
                />
              </div>
            </div>

            <Button type="submit" isLoading={loading} className="w-full py-4 text-xs font-black bg-emerald-600 shadow-xl shadow-emerald-500/20 active:scale-95 transition-all">
              INITIALIZE ACCOUNT <ArrowRight size={16} className="ml-2" />
            </Button>
          </form>

          <div className="mt-6 flex items-center gap-4">
            <div className="h-px bg-gray-200 dark:bg-white/10 flex-1"></div>
            <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">OR</span>
            <div className="h-px bg-gray-200 dark:bg-white/10 flex-1"></div>
          </div>

          <button 
            onClick={handleGoogleSignIn} 
            disabled={loading}
            className="w-full mt-6 py-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-slate-700 dark:text-white rounded-2xl font-black text-[10px] uppercase shadow-md hover:bg-gray-100 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <Chrome size={18} className="text-emerald-500" /> Google Ecosystem
          </button>
        </div>

        <p className="text-center mt-10 text-sm font-medium text-gray-500">
          Already have an ID? <Link to="/login" className="text-emerald-600 dark:text-emerald-400 font-black hover:underline">SIGN IN</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
