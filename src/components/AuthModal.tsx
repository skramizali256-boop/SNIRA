import React, { useState } from 'react';
import { 
  X, 
  User, 
  Lock, 
  Mail, 
  Phone, 
  Sparkles, 
  ShieldCheck, 
  Check 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, login, signup } = useApp();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  
  const [email, setEmail] = useState('ananya.sen@example.com');
  const [password, setPassword] = useState('••••••••');
  const [name, setName] = useState('Ananya Sen');
  const [phone, setPhone] = useState('+91 98765 43210');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      login(email, name);
    } else {
      signup(name, email, phone);
    }
  };

  const handleDemoLogin = (demoName: string, demoEmail: string) => {
    login(demoEmail, demoName);
  };

  return (
    <div 
      id="auth-modal-backdrop"
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsAuthModalOpen(false)}
    >
      <div 
        id="auth-modal-container"
        onClick={e => e.stopPropagation()}
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-stone-200"
      >
        {/* Header */}
        <div className="p-6 bg-stone-900 text-stone-100 relative">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 text-stone-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-serif text-xl tracking-[0.2em] font-bold text-amber-400">
              SNIRA
            </span>
            <span className="text-[10px] tracking-widest uppercase px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300">
              AUTHENTICATION
            </span>
          </div>
          <p className="text-xs text-stone-400">
            {mode === 'login' ? 'Sign in to access your saved wishlist and orders' : 'Create your SNIRA jewellery account'}
          </p>
        </div>

        {/* Auth Mode Toggle */}
        <div className="flex border-b border-stone-200 text-xs font-semibold">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-3 text-center border-b-2 ${
              mode === 'login'
                ? 'border-amber-700 text-amber-950 font-bold bg-amber-50/50'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-3 text-center border-b-2 ${
              mode === 'signup'
                ? 'border-amber-700 text-amber-950 font-bold bg-amber-50/50'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {mode === 'signup' && (
            <div>
              <label className="block text-stone-700 font-semibold mb-1">Full Name</label>
              <div className="relative">
                <input
                  required
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full p-2.5 pl-9 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                  placeholder="e.g. Ananya Sen"
                />
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-stone-700 font-semibold mb-1">Email Address</label>
            <div className="relative">
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full p-2.5 pl-9 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                placeholder="name@example.com"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-stone-700 font-semibold mb-1">Phone Number (For Tracking)</label>
              <div className="relative">
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full p-2.5 pl-9 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600"
                  placeholder="+91 98765 43210"
                />
                <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-stone-700 font-semibold mb-1">Password</label>
            <div className="relative">
              <input
                required
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full p-2.5 pl-9 rounded-lg border border-stone-300 focus:outline-none focus:border-amber-600 font-mono"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            id="auth-submit-btn"
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-bold rounded-xl shadow-sm transition-all"
          >
            {mode === 'login' ? 'Sign In Securely' : 'Create Account'}
          </button>

          {/* 1-Click Quick Demo Accounts */}
          <div className="pt-3 border-t border-stone-200">
            <span className="text-[11px] text-stone-500 block mb-2 font-medium text-center">
              Or 1-click Demo Sign In:
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('Ananya Sen', 'ananya.sen@example.com')}
                className="flex-1 py-1.5 px-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 text-[11px] font-medium transition-colors"
              >
                Ananya (VIP Buyer)
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('Ritika Bannerjee', 'ritika.b@example.com')}
                className="flex-1 py-1.5 px-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 text-[11px] font-medium transition-colors"
              >
                Ritika (New Member)
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[10px] text-stone-400 pt-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Encrypted Authentication • Zero Spam Guarantee</span>
          </div>
        </form>
      </div>
    </div>
  );
};
