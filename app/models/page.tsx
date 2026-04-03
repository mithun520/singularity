'use client';
import { GlassPanel } from "@/components/GlassPanel";
import { Zap, DollarSign } from "lucide-react";

export default function ModelsPage() {
  const models = [
    {
      name: "GPT-4o",
      speed: "Fast",
      cost: "Moderate",
      strengths: "General reasoning, multi-modal.",
      glow: "neon-light",
    },
    {
      name: "Claude 3.5 Sonnet",
      speed: "Very Fast",
      cost: "Moderate",
      strengths: "Coding, nuance, large context.",
      glow: "neon-dark",
    },
    {
      name: "Gemini 1.5 Pro",
      speed: "Moderate",
      cost: "Low",
      strengths: "Massive context, deep research.",
      glow: "purple-300",
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 h-full pt-12">
      <h1 className="text-4xl font-orbitron font-bold text-glow mb-2 text-center">AI CORE MODELS</h1>
      <p className="text-white/60 mb-16 text-center max-w-xl mx-auto">Select the appropriate intelligence matrix for your workload.</p>

      <div className="grid md:grid-cols-3 gap-8">
        {models.map(m => (
          <GlassPanel key={m.name} className="relative overflow-hidden group">
            {/* Soft glow background based on model */}
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors"></div>
            
            <h3 className="font-orbitron text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">{m.name}</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-neon-light" />
                <div className="flex-1">
                  <div className="text-xs text-white/50 mb-1">Inference Speed</div>
                  <div className="text-sm font-semibold">{m.speed}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-neon-dark" />
                <div className="flex-1">
                  <div className="text-xs text-white/50 mb-1">Compute Cost</div>
                  <div className="text-sm font-semibold">{m.cost}</div>
                </div>
              </div>

              <div className="flex flex-col gap-1 pt-2">
                <div className="text-xs text-white/50">Core Strengths</div>
                <div className="text-sm">{m.strengths}</div>
              </div>
            </div>
            
            <button className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] border border-white/10 transition-all text-sm font-bold tracking-wider text-neon-light">
              ACTIVATE MODEL
            </button>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
