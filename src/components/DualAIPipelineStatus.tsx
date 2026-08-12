import React from 'react';
import { Loader2, CheckCircle2, Search, BookOpen, TrendingUp, ShieldAlert, Cpu } from 'lucide-react';

interface DualAIPipelineStatusProps {
  currentStage: number; // 1 to 5
}

export const DualAIPipelineStatus: React.FC<DualAIPipelineStatusProps> = ({ currentStage }) => {
  const stages = [
    { step: 1, label: 'AI Input Sanitizer', desc: 'Claim extraction & hype detection', icon: Search },
    { step: 2, label: 'arXiv Scientific Retrieval', desc: 'Academic preprints & IP check', icon: BookOpen },
    { step: 3, label: 'Yahoo Finance Comps', desc: 'Market caps & public multiples', icon: TrendingUp },
    { step: 4, label: 'Core VC Analyst Agent', desc: 'Multidimensional evaluation', icon: Cpu },
    { step: 5, label: 'Output Rigor Auditor', desc: 'Dual-AI quality & schema audit', icon: ShieldAlert }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl my-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Cpu className="w-4 h-4 text-emerald-400 animate-pulse" />
          Autonomous Diligence Pipeline Progress
        </h3>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
          Stage {Math.min(currentStage, 5)} of 5
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {stages.map((st) => {
          const Icon = st.icon;
          const isDone = currentStage > st.step;
          const isCurrent = currentStage === st.step;

          return (
            <div
              key={st.step}
              className={`p-3 rounded-lg border transition-all ${
                isDone
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                  : isCurrent
                  ? 'bg-slate-800 border-cyan-500/60 text-slate-100 shadow-md ring-1 ring-cyan-500/30'
                  : 'bg-slate-950/40 border-slate-800/80 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <Icon className={`w-4 h-4 ${isDone ? 'text-emerald-400' : isCurrent ? 'text-cyan-400 animate-bounce' : 'text-slate-600'}`} />
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                ) : (
                  <span className="text-[10px] text-slate-600 font-mono">#{st.step}</span>
                )}
              </div>
              <p className="text-xs font-bold truncate">{st.label}</p>
              <p className="text-[10px] text-slate-400 truncate mt-0.5">{st.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
