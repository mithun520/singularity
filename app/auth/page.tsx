'use client';
import { GlassPanel } from "@/components/GlassPanel";
import { Fingerprint } from "lucide-react";
import { useState } from "react";
import { insforge } from "@/lib/insforge";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Processing authentication request...');
    
    // Uses InsForge SDK logic
    const { data, error } = isLogin 
      ? await insforge.auth.signInWithPassword({ email, password })
      : await insforge.auth.signUp({ email, password });
      
    if(error) {
      setStatus(`System Error: ${error.message}`);
    } else {
      setStatus('Authentication confirmed. Initializing session...');
      // Small timeout to allow the user to see the success state
      setTimeout(() => {
        window.location.href = "/app";
      }, 800);
    }
  };

  const handleOAuth = async (provider: 'facebook') => {
    setStatus(`Processing ${provider} authentication...`);
    const { data, error } = await insforge.auth.signInWithOAuth({ provider });
    if(error) {
      setStatus(`System Error: ${error.message}`);
    } else {
      setStatus('Redirecting to OAuth provider...');
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex items-center justify-center px-4">
      <GlassPanel className="w-full max-w-md p-8 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-neon-light/20 rounded-full blur-[50px]"></div>
        
        <div className="flex justify-center mb-8">
          <div className="p-4 rounded-full bg-white/5 border border-neon-dark shadow-[0_0_20px_rgba(158,186,255,0.4)]">
            <Fingerprint className="w-12 h-12 text-neon-light" strokeWidth={1} />
          </div>
        </div>

        <h2 className="text-2xl font-orbitron font-bold text-center mb-2 tracking-widest text-glow">
          {isLogin ? 'SYSTEM LOGIN' : 'NEW REGISTRATION'}
        </h2>
        <p className="text-center text-white/50 text-sm mb-8">Identify yourself to the Singularity matrix.</p>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <input 
              type="email" 
              placeholder="operator@domain.com"
              className="w-full bg-black/40 border border-white/10 border-b-neon-dark rounded-t-lg px-4 py-3 text-white focus:outline-none focus:bg-white/5 transition-colors"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="••••••••••••••"
              className="w-full bg-black/40 border border-white/10 rounded-b-lg px-4 py-3 text-white focus:outline-none focus:bg-white/5 transition-colors"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="w-full py-4 rounded-lg bg-primary-gradient text-black font-bold tracking-widest mt-4 hover:shadow-[0_0_25px_rgba(182,229,237,0.7)] transition-all uppercase">
            {isLogin ? 'Authenticate' : 'Initialize Account'}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs text-white/40 uppercase tracking-widest font-orbitron font-bold">
            <span className="bg-[#0b0c10] px-4 rounded-full">Or connect with</span>
          </div>
        </div>

        <button 
          onClick={() => handleOAuth('facebook')}
          className="w-full flex items-center justify-center gap-3 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-[#1877F2]/20 hover:border-[#1877F2]/50 text-white transition-all font-semibold tracking-wider text-sm shadow-[0_0_15px_rgba(0,0,0,0.5)]"
        >
          <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd" clipRule="evenodd" />
          </svg>
          Facebook
        </button>

        {status && <p className="mt-6 text-center text-xs text-neon-light font-medium bg-black/40 p-2 rounded-lg border border-neon-light/20">{status}</p>}

        <div className="mt-6 text-center">
          <button onClick={() => setIsLogin(!isLogin)} className="text-sm text-white/60 hover:text-white transition-colors">
            {isLogin ? 'Request access (Sign Up)' : 'Existing operator? (Login)'}
          </button>
        </div>
      </GlassPanel>
    </div>
  );
}
