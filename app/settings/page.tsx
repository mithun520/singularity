'use client';
import { GlassPanel } from "@/components/GlassPanel";
import { User, Bell, Shield, Keyboard } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 h-full pt-12 flex gap-8">
      {/* Sidebar Nav */}
      <GlassPanel className="w-64 h-fit hidden md:block">
        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/10 rounded-lg text-neon-light border border-white/5">
            <User className="w-4 h-4" /> Account
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-lg text-white/70 transition-colors">
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-lg text-white/70 transition-colors">
            <Shield className="w-4 h-4" /> Security
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-lg text-white/70 transition-colors">
            <Keyboard className="w-4 h-4" /> Shortcuts
          </button>
        </nav>
      </GlassPanel>

      {/* Main Settings */}
      <div className="flex-1 space-y-6">
        <GlassPanel>
          <h2 className="text-xl font-orbitron font-bold text-white mb-6 border-b border-white/10 pb-4">Account Calibration</h2>
          
          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-widest text-neon-light font-bold mb-2 block">Display Name</label>
              <input type="text" defaultValue="Admin_01" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-dark transition-colors" />
            </div>
            
            <div>
              <label className="text-xs uppercase tracking-widest text-neon-light font-bold mb-2 block">System Theme</label>
              <div className="flex gap-4">
                <button className="px-6 py-2 rounded-lg bg-primary-gradient text-black font-bold">Terminal Dark</button>
                <button className="px-6 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white/80">Cyber Light</button>
              </div>
            </div>
          </div>
        </GlassPanel>

        <GlassPanel>
          <h2 className="text-xl font-orbitron font-bold text-white mb-6 border-b border-white/10 pb-4">Data Persistence</h2>
          <div className="flex justify-between items-center bg-white/5 p-4 rounded-lg border border-white/5">
            <div>
              <h4 className="font-semibold text-white">Save Chat History</h4>
              <p className="text-xs text-white/50">Store neural transcripts in InsForge</p>
            </div>
            {/* Toggle mock */}
            <div className="w-12 h-6 bg-neon-light rounded-full relative shadow-[0_0_10px_rgba(182,229,237,0.5)] cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-black rounded-full"></div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
