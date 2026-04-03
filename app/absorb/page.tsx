'use client';
import { GlassPanel } from "@/components/GlassPanel";
import { UploadCloud, Link as LinkIcon, Database } from "lucide-react";

export default function AbsorbPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 h-full flex flex-col items-center pt-8">
      <h1 className="text-4xl font-orbitron font-bold text-glow mb-2 text-center">KNOWLEDGE ABSORPTION</h1>
      <p className="text-white/60 mb-12 text-center max-w-lg">Inject unstructured data into the Singularity. The system will parse and index it for future interactions.</p>

      <GlassPanel className="w-full mb-8">
        <label className="text-sm font-semibold text-neon-light mb-4 block tracking-wider">URL EXTRACTION</label>
        <div className="relative flex items-center">
          <LinkIcon className="absolute left-4 text-white/40 w-5 h-5" />
          <input 
            className="w-full bg-black/40 border border-neon-dark/30 rounded-lg pl-12 pr-6 py-4 text-white placeholder-white/40 focus:outline-none focus:border-neon-light focus:shadow-[0_0_15px_rgba(182,229,237,0.3)] transition-all"
            placeholder="https://..."
          />
          <button className="absolute right-2 px-6 py-2 rounded bg-white/10 hover:bg-white/20 text-neon-light transition-colors font-semibold text-sm">
            ABSORB
          </button>
        </div>
      </GlassPanel>

      <GlassPanel className="w-full border-2 border-dashed border-neon-light/30 hover:border-neon-light/60 transition-colors flex flex-col items-center justify-center py-20 cursor-pointer">
        <UploadCloud className="w-16 h-16 text-neon-light mb-4 opacity-80" />
        <h3 className="text-lg font-bold text-white mb-2 font-orbitron">DRAG & DROP FILES HRE</h3>
        <p className="text-sm text-white/50">Supports PDF, TXT, CSV, MD</p>
      </GlassPanel>

      <div className="w-full mt-12">
        <h3 className="font-orbitron font-bold text-lg mb-6 flex items-center gap-2 border-b border-white/10 pb-2">
          <Database className="w-5 h-5 text-neon-dark" /> 
          ABSORBED CONTEXTS
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {/* Mock Insight Cards */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-light/30 transition-colors shadow-lg">
            <h4 className="font-semibold text-white mb-2">Q4 Financial Report.pdf</h4>
            <p className="text-xs text-white/60 line-clamp-2">Overview of Q4 2023 financial performance including revenue spikes in the software division...</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-light/30 transition-colors shadow-lg">
            <h4 className="font-semibold text-white mb-2">https://react.dev/blog/</h4>
            <p className="text-xs text-white/60 line-clamp-2">Latest updates from the React team detailing React 19 features, Server Components...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
