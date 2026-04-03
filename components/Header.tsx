'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { insforge } from '@/lib/insforge';

export function Header() {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await insforge.auth.getCurrentUser();
      setIsAuth(!!data?.user);
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    await insforge.auth.signOut();
    window.location.href = '/';
  };

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50">
      <div className="glass rounded-full px-8 py-4 flex items-center justify-between border-glow">
        <Link href="/" className="text-2xl font-orbitron font-bold text-glow tracking-widest">
          SINGULARITY
        </Link>
        <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wider text-white/80">
          <Link href="/app" className="hover:text-neon-light transition-colors">DASHBOARD</Link>
          <Link href="/absorb" className="hover:text-neon-light transition-colors">ABSORB</Link>
          <Link href="/models" className="hover:text-neon-light transition-colors">MODELS</Link>
        </nav>
        {isAuth ? (
          <button 
            onClick={handleLogout}
            className="px-6 py-2 rounded-full bg-red-500/20 text-red-500 border border-red-500/30 font-bold text-sm tracking-wide hover:bg-red-500/30 transition-all uppercase"
          >
            LOGOUT
          </button>
        ) : (
          <Link href="/auth" className="px-6 py-2 rounded-full bg-primary-gradient text-black font-bold text-sm tracking-wide shadow-[0_0_15px_rgba(182,229,237,0.5)] hover:shadow-[0_0_25px_rgba(182,229,237,0.8)] transition-all">
            SYSTEM LOGIN
          </Link>
        )}
      </div>
    </header>
  );
}
