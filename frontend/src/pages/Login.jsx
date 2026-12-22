import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, UserCheck, ArrowRight, Building2, AlertCircle } from 'lucide-react';

// Local dev uses the local API; production points to the deployed Render service.
const API_BASE = import.meta.env.VITE_API_URL
  || (import.meta.env.PROD ? 'https://hr-portal-api.onrender.com' : 'http://localhost:5000');

const Login = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('employee');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Form submit handler with strict required validations
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Strict validation
    if (isRegister && !name.trim()) {
      setError('Full name is strictly required.');
      return;
    }
    if (!email.trim()) {
      setError('Email address is strictly required.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid work email address (e.g. name@company.com).');
      return;
    }
    if (!password) {
      setError('Password is strictly required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      const endpoint = isRegister ? 'register' : 'login';
      const payload = isRegister
        ? { name: name.trim(), email: email.trim().toLowerCase(), password, role }
        : { email: email.trim().toLowerCase(), password };
      const response = await fetch(`${API_BASE}/api/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
        if (onLoginSuccess) onLoginSuccess(data);
        return;
      }
      
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || 'Invalid email or password');
    } catch (err) {
      setError(err.message || 'Unable to reach the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Quick 1-Click Demo Logins
  const handleQuickFill = (type) => {
    setError('');
    if (type === 'hr') {
      setEmail('admin@company.com');
      setPassword('admin123');
    } else {
      setEmail('rahul@company.com');
      setPassword('password123');
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-slate-800 flex flex-col justify-between relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top Animated Light Blue Gradient Transition Bar */}
      <div className="w-full h-1.5 bg-gradient-to-r from-sky-400 via-blue-600 to-indigo-500 animate-top-glow" />

      {/* Subtle Ambient Background Gradient */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-50/70 via-sky-50/40 to-transparent pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Center Container */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10 py-12">
        <div className="w-full max-w-md">
          
          {/* Brand Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-500 text-white shadow-xl shadow-blue-500/20 mb-4 ring-4 ring-white">
              <Building2 className="w-8 h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              HRMS & Employee Portal
            </h1>
            <p className="text-slate-500 text-sm mt-1.5 font-medium">
              {isRegister ? 'Create an account to join your organization' : 'Sign in to manage your workplace & organization'}
            </p>
          </div>

          {/* White Card with Top Border Highlight */}
          <div className="bg-white border border-slate-200/90 rounded-3xl p-7 sm:p-8 shadow-xl shadow-slate-200/50 relative overflow-hidden">
            
            {/* Inner Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-sky-400" />

            {/* Error Message Box */}
            {error && (
              <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Login / Register Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {isRegister && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Account Type
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['employee', 'hr'].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            role === r
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-400'
                          }`}
                        >
                          {r === 'hr' ? 'HR / Admin' : 'Employee'}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Work Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <a href="#forgot" className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-11 pr-11 py-3 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between py-1">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs font-medium text-slate-600">Remember this device</span>
                </label>
                <span className="text-xs font-semibold text-slate-400">256-bit SSL</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{isRegister ? 'Create Account & Continue' : 'Sign In to Dashboard'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => { setIsRegister(!isRegister); setError(''); }}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                {isRegister ? 'Already have an account? Sign in' : 'New here? Create your own account'}
              </button>
            </div>

            {!isRegister && (
            <div className="mt-7 pt-6 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-500 text-center mb-3">
                ⚡ Quick sign-in with accounts in the database:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleQuickFill('hr')}
                  className="py-2.5 px-3 bg-[#fdfbf7] hover:bg-blue-50/80 border border-[#e8e2d8] hover:border-blue-400 rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>HR Admin</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickFill('emp')}
                  className="py-2.5 px-3 bg-[#fdfbf7] hover:bg-indigo-50/80 border border-[#e8e2d8] hover:border-indigo-400 rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <UserCheck className="w-4 h-4 text-indigo-600" />
                  <span>Employee</span>
                </button>
              </div>
            </div>
            )}

          </div>

          {/* Footer Info */}
          <p className="text-center text-xs text-slate-400 mt-6 font-medium">
            Protected Enterprise Portal &bull; Designed in Clean White & Beige Theme
          </p>

        </div>
      </div>

      {/* Bottom subtle edge */}
      <div className="w-full h-1 bg-slate-200/50" />
    </div>
  );
};

export default Login;
