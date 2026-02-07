import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { loginWithEmail, loginWithGoogle } from '../services/authService';
import { APP_NAME, APP_LOGO } from '../constants';
import { Mail, Lock, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const formatFirebaseError = (err: any) => {
    const code = err.code || '';
    if (code === 'auth/popup-closed-by-user') return 'Sign-in cancelled.';
    if (code === 'auth/invalid-credential') return 'Invalid email or password.';
    if (code === 'auth/network-request-failed') return 'Network error.';
    return err.message || 'An unexpected error occurred.';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    try {
      setError('');
      setLoading(true);
      await loginWithEmail(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(formatFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (loading) return;

    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(formatFirebaseError(err));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-8">
           <img src={APP_LOGO} alt="Logo" className="w-16 h-16 mx-auto mb-4" />
           <h1 className="text-2xl font-bold">{APP_NAME} Login</h1>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500 text-sm">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase mb-2">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-50 dark:bg-dark-900 border rounded-xl py-3 px-4" placeholder="email@example.com" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase mb-2">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-gray-50 dark:bg-dark-900 border rounded-xl py-3 px-4" placeholder="••••••••" />
          </div>
          <Button type="submit" isLoading={loading} className="w-full">Sign In</Button>
        </form>

        <button onClick={handleGoogleSignIn} className="w-full mt-6 py-3 border rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50">
          Continue with Google
        </button>

        <p className="text-center mt-6 text-sm">
          Don't have an account? <Link to="/signup" className="text-emerald-500 font-bold">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;