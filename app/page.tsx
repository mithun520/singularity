'use client';
import Link from "next/link";
import { GlassPanel } from "@/components/GlassPanel";
import { Cpu, Brain, DownloadCloud, ChevronRight } from "lucide-react";
import { useState } from "react";
import { insforge } from "@/lib/insforge";

export default function LandingPage() {
  const [workspaceName, setWorkspaceName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");

  const handleInitialize = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Generating secure matrix...");
    
    // 1. Sign Up user
    const { data: authData, error: authError } = await insforge.auth.signUp({ 
      email, 
      password,
    });

    if (authError) {
      setStatus(`System Error: ${authError.message}`);
      return;
    }

    // 2. Initialize workspace conceptually if session allows (otherwise done post email-verification)
    if (authData?.requireEmailVerification) {
       setNeedsVerification(true);
       setStatus(`Enter the verification code sent to your email to unlock access.`);
    } else if (authData?.accessToken) {
      const { error: wsError } = await insforge.database.rpc('create_new_workspace', { workspace_name: workspaceName });
      if (wsError) {
        setStatus(`Workspace Generation Failed: ${wsError.message}`);
        return;
      }
      setStatus("Workspace Initialized! Entering dashboard...");
      window.location.href = "/app";
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Verifying OTP...");
    
    const { data: verifyData, error: verifyError } = await insforge.auth.verifyEmail({
      email,
      otp: verificationCode
    });

    if (verifyError) {
      setStatus(`Verification Failed: ${verifyError.message}`);
      return;
    }

    // Initialize workspace 
    const { error: wsError } = await insforge.database.rpc('create_new_workspace', { workspace_name: workspaceName });
    if (wsError) {
       setStatus(`Workspace Generation Failed: ${wsError.message}`);
       return;
    }

    setStatus("Workspace Initialized! Entering dashboard...");
    window.location.href = "/app";
  };

  return (
    <div className="relative min-h-[calc(100vh-6rem)] flex flex-col items-center justify-center overflow-hidden pb-12">
      {/* Video Background */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-40 mix-blend-screen"
      >
        <source src="/video/5534286-hd_1080_1920_30fps.mp4" type="video/mp4" />
      </video>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl px-6 pt-12 flex flex-col items-center">
        
        {/* Core Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-12 w-full">
          <GlassPanel className="flex flex-col items-center text-center gap-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="p-4 rounded-full bg-white/10 glow">
              <Cpu className="w-8 h-8 text-neon-light" />
            </div>
            <h3 className="font-orbitron font-bold text-lg text-glow">MULTI-MODEL AI</h3>
            <p className="text-white/60 text-sm">Switch seamlessly between top-tier AI capabilities.</p>
          </GlassPanel>

          <GlassPanel className="flex flex-col items-center text-center gap-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="p-4 rounded-full bg-white/10 glow">
              <Brain className="w-8 h-8 text-neon-light" />
            </div>
            <h3 className="font-orbitron font-bold text-lg text-glow">KNOWLEDGE ABSORPTION</h3>
            <p className="text-white/60 text-sm">Upload files or provide URLs; Singularity parses and retains the context.</p>
          </GlassPanel>

          <GlassPanel className="flex flex-col items-center text-center gap-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="p-4 rounded-full bg-white/10 glow">
              <DownloadCloud className="w-8 h-8 text-neon-light" />
            </div>
            <h3 className="font-orbitron font-bold text-lg text-glow">CONTENT GENERATION</h3>
            <p className="text-white/60 text-sm">Generate articles, code, and images at rapid speeds.</p>
          </GlassPanel>
        </div>

        {/* Headline Positioned Below Boxes */}
        <div className="mt-16 mb-8 w-full flex justify-center">
          <h1 className="text-4xl md:text-6xl font-orbitron font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-neon-light to-neon-dark text-center filter drop-shadow-[0_0_15px_rgba(182,229,237,0.8)]">
            SINGULARITY IS HERE
          </h1>
        </div>

        {/* CTA Button & Initialization Form Positioned Lower */}
        <div className="w-full max-w-sm flex flex-col gap-4 mt-4 relative">
          <GlassPanel className="p-6">
            <h3 className="font-orbitron font-bold text-lg text-glow mb-4 text-center tracking-widest text-[#B6E5ED]">INITIALIZE WORKSPACE</h3>
            <form onSubmit={needsVerification ? handleVerify : handleInitialize} className="flex flex-col gap-3">
              {!needsVerification ? (
                <>
                  <input 
                    type="text" 
                    placeholder="Workspace Name" 
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#B6E5ED] transition-colors text-sm"
                    value={workspaceName}
                    onChange={e => setWorkspaceName(e.target.value)}
                    required
                  />
                  <input 
                    type="email" 
                    placeholder="Admin Email" 
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#B6E5ED] transition-colors text-sm"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                  <input 
                    type="password" 
                    placeholder="Secure Password" 
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#B6E5ED] transition-colors text-sm"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                </>
              ) : (
                <input 
                  type="text" 
                  placeholder="Verification Code (OTP)" 
                  className="w-full bg-black/40 border border-[#B6E5ED] shadow-[0_0_10px_rgba(182,229,237,0.3)] rounded-lg px-4 py-3 text-white focus:outline-none focus:shadow-[0_0_20px_rgba(182,229,237,0.6)] transition-all font-orbitron tracking-widest text-center"
                  value={verificationCode}
                  onChange={e => setVerificationCode(e.target.value)}
                  required
                />
              )}
              {status && <div className="mt-1 text-center text-xs text-[#9ebaff] bg-black/40 p-2 rounded-lg border border-white/10">{status}</div>}

              <button 
                type="submit" 
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 hover:border-[#1877F2]/50 transition-colors font-bold text-sm tracking-widest text-white mt-1 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
              >
                {needsVerification ? "VERIFY OTP" : "INITIALIZE"} <ChevronRight className="w-4 h-4 text-[#B6E5ED]" />
              </button>
            </form>
          </GlassPanel>

          <Link href="/app" className="w-full text-center py-4 rounded-xl bg-primary-gradient text-black font-orbitron font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(182,229,237,0.3)] hover:shadow-[0_0_30px_rgba(182,229,237,0.6)] hover:-translate-y-1 transition-all mt-2">
            Enter Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
}
