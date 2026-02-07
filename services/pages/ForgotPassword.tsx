import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { resetPassword } from '../authService';
import { APP_NAME, APP_LOGO } from '../../constants';
import { Mail, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/Button';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setMessage('');
      setError('');
      setLoading(true);
      await resetPassword(email);
      setMessage('Check your inbox for further instructions.');
    } catch (err: any) {
      setError('Failed to reset password. ' + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="text-center mb-8">
           <div className="w-16 h-16 mx-auto mb-4 relative">
             <div className="absolute inset-0 bg-emerald-500/30 blur-xl rounded-full"></div>
             <img src={APP_LOGO} alt="Logo" className="w-full h-full object-contain relative z-10" />
           </div>
           <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reset Password</h1>
           <p className="text-gray-500 dark:text-gray-400 mt-2">Enter your email to receive reset instructions.</p>
        </div>

        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-md">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500 text-sm">
              <AlertCircle size={18} />
              {error}
            </div>
          )}
          {message && (
             <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-500 text-sm">
              <CheckCircle size={18} />
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-dark-900/50 border border-gray-200 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50 transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <Button type="submit" isLoading={loading} className="w-full rounded-xl">
              Reset Password
            </Button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/login" className="text-sm text-gray-500 dark:text-gray-400 hover:text-emerald-500 transition-colors flex items-center justify-center gap-2">
               <ArrowLeft size={16} /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;