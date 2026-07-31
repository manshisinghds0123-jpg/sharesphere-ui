import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LogIn, Mail, Lock, Loader2, CheckCircle2, AlertCircle, User, LogOut } from 'lucide-react';
import { loginUser } from '../services/api';

interface LoginSectionProps {
  currentUser: { name: string; email: string } | null;
  onLoginSuccess: (user: { name: string; email: string }) => void;
  onLogout: () => void;
  showToast: (type: 'success' | 'error' | 'info', title: string, msg: string) => void;
}

export const LoginSection: React.FC<LoginSectionProps> = ({
  currentUser,
  onLoginSuccess,
  onLogout,
  showToast
}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);

    try {
      const response = await loginUser(formData);
      setLoading(false);

      if (response.success) {
        setSuccessMsg(response.message);
        showToast('success', 'Welcome Back!', response.message);
        if (response.data) {
          onLoginSuccess(response.data);
        } else {
          onLoginSuccess({ name: formData.email.split('@')[0], email: formData.email });
        }
        setFormData({ email: '', password: '' });
      } else {
        setError(response.message);
        showToast('error', 'Login Failed', response.message);
      }
    } catch (err: any) {
      setLoading(false);
      setError('Network error connecting to live backend server.');
      showToast('error', 'Login Error', 'Failed to communicate with authentication server.');
    }
  };

  return (
    <section id="login" className="py-20 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden glow-border">
          <div className="absolute top-0 left-0 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-md mx-auto space-y-8">
            {/* Header */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-pink-500/20 border border-pink-500/30 text-pink-300">
                <LogIn className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Account Login
              </h2>
              <p className="text-xs sm:text-sm text-gray-300">
                Access your ShareSphere account to manage donations and track item requests.
              </p>
            </div>

            {/* Currently Logged In State */}
            {currentUser ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-2xl bg-violet-950/40 border border-violet-500/30 space-y-4 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-violet-600 to-pink-500 mx-auto flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{currentUser.name}</h3>
                  <p className="text-xs text-violet-300">{currentUser.email}</p>
                </div>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Session Active
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-rose-200 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 transition-all flex items-center justify-center gap-2 mt-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out of ShareSphere</span>
                </button>
              </motion.div>
            ) : (
              /* Login Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}

                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>{successMsg}</span>
                  </motion.div>
                )}

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@college.edu"
                      disabled={loading}
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      disabled={loading}
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-pink-600 via-violet-600 to-pink-500 hover:opacity-95 transition-all shadow-xl shadow-pink-600/25 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Authenticating with Backend...</span>
                    </>
                  ) : (
                    <span>Sign In</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
