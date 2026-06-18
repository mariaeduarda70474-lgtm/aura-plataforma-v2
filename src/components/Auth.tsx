import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Shield, Mail, Lock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Auth() {
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = isSignUp
        ? await supabase.auth.signUp({
            email,
            password,
          })
        : await supabase.auth.signInWithPassword({
            email,
            password,
          });

      if (error) throw error;
      setSuccess(true);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gold-500/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-blue-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and title */}
        <div className="text-center mb-8 animate-slide-in-up">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 mb-6 shadow-2xl shadow-gold-500/40 relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 animate-pulse-glow" />
            <Shield className="w-10 h-10 text-white relative z-10" />
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-gold-300 animate-float" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-white via-gold-200 to-white bg-clip-text text-transparent">
            Aura
          </h1>
          <p className="text-gray-400 animate-slide-in-up stagger-1">Your AI-Powered Consumer Advocate</p>
        </div>

        {/* Main auth card */}
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10 relative overflow-hidden card-shine hover:border-gold-500/30 transition-all duration-500 animate-fade-scale-in">
          <h2 className="text-2xl font-semibold text-white mb-6 relative z-10">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h2>

          <form onSubmit={handleAuth} className="space-y-5 relative z-10">
            {/* Email field */}
            <div className={`transition-all duration-300 ${focusedField === 'email' ? 'translate-x-1' : ''}`}>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <div className="relative group">
                <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-all duration-300 ${focusedField === 'email' ? 'text-gold-400 scale-110' : 'text-gray-400'}`}>
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-12 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-gold-500/50 focus:bg-white/15 transition-all duration-300 hover:border-white/30"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div className={`transition-all duration-300 ${focusedField === 'password' ? 'translate-x-1' : ''}`}>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative group">
                <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-all duration-300 ${focusedField === 'password' ? 'text-gold-400 scale-110' : 'text-gray-400'}`}>
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-12 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-gold-500/50 focus:bg-white/15 transition-all duration-300 hover:border-white/30"
                  placeholder="Create a strong password"
                  required
                />
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-gray-900 font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-gold-500/30 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group press-effect hover:shadow-2xl hover:shadow-gold-500/40 hover:scale-[1.02] active:scale-100"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />
                  <span className="animate-pulse">Authenticating...</span>
                </div>
              ) : success ? (
                <div className="flex items-center gap-2 animate-success-bounce">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>Success!</span>
                </div>
              ) : (
                <>
                  <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Toggle */}
          <div className="mt-6 text-center relative z-10">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-gold-400 hover:text-gold-300 transition-all duration-300 text-sm font-medium relative group"
            >
              <span className="relative z-10">
                {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </span>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 group-hover:w-full transition-all duration-300" />
            </button>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-6 text-center animate-slide-in-up stagger-2">
          <div className="flex items-center justify-center gap-6 text-gray-500 text-xs">
            <div className="flex items-center gap-1">
              <Shield className="w-4 h-4 text-gold-500" />
              <span>Secured</span>
            </div>
            <div className="flex items-center gap-1">
              <Lock className="w-4 h-4 text-gold-500" />
              <span>Encrypted</span>
            </div>
            <div className="flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-gold-500" />
              <span>AI Protected</span>
            </div>
          </div>
          <p className="text-center text-gray-500 text-xs mt-3">
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>

        {/* Social proof */}
        <div className="mt-6 pt-6 border-t border-white/10 animate-slide-in-up stagger-3">
          <p className="text-center text-gray-400 text-sm">
            Join <span className="text-gold-400 font-semibold">12,847</span> users who've recovered
            <span className="text-green-400 font-semibold"> $2.8M</span> this month
          </p>
        </div>
      </div>
    </div>
  );
}
