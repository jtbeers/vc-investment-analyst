import React from 'react';
import { ShieldCheck, Cpu, Database, FileText, Search, History, GitBranch } from 'lucide-react';

interface HeaderProps {
  activeTab: 'diligence' | 'explorer' | 'history' | 'thesis';
  setActiveTab: (tab: 'diligence' | 'explorer' | 'history' | 'thesis') => void;
  dealHistoryCount: number;
  onOpenThesisModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  dealHistoryCount,
  onOpenThesisModal
}) => {
  const geminiActive = Boolean(import.meta.env.VITE_GEMINI_API_KEY);
  const groqActive = Boolean(import.meta.env.VITE_GROQ_API_KEY);
  const openrouterActive = Boolean(import.meta.env.VITE_OPENROUTER_API_KEY);

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('diligence')}>
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-bold text-slate-100 tracking-tight">VC Investment Analyst Agent</h1>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-medium border border-emerald-500/30">
                  Dual-AI v2.0
                </span>
              </div>
              <p className="text-xs text-slate-400">Autonomous Pre-IC Screening & Diligence Platform</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('diligence')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 ${
                activeTab === 'diligence'
                  ? 'bg-slate-800 text-emerald-400 border border-slate-700'
                  : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Deal Diligence</span>
            </button>

            <button
              onClick={() => setActiveTab('explorer')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 ${
                activeTab === 'explorer'
                  ? 'bg-slate-800 text-emerald-400 border border-slate-700'
                  : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>arXiv & Market Sources</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 ${
                activeTab === 'history'
                  ? 'bg-slate-800 text-emerald-400 border border-slate-700'
                  : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Deal History</span>
              {dealHistoryCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-xs bg-emerald-500 text-slate-950 font-bold">
                  {dealHistoryCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenThesisModal}
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white transition-colors flex items-center space-x-2"
            >
              <Database className="w-4 h-4 text-cyan-400" />
              <span>Fund Thesis Config</span>
            </button>
          </nav>

          {/* API Status Badges */}
          <div className="flex items-center space-x-2">
            <div className="hidden lg:flex items-center space-x-2 bg-slate-950/70 border border-slate-800 px-3 py-1.5 rounded-lg text-xs">
              <Cpu className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-400">Models:</span>
              <span className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${geminiActive ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-slate-800 text-slate-500'}`}>
                Gemini 2.0
              </span>
              <span className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${groqActive ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-slate-800 text-slate-500'}`}>
                Groq Llama
              </span>
              <span className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${openrouterActive ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-slate-800 text-slate-500'}`}>
                DeepSeek R1
              </span>
            </div>

            <a
              href="https://github.com/jtbeers/vc-investment-analyst"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs"
              title="View on GitHub"
            >
              <GitBranch className="w-4 h-4" />
              <span className="hidden sm:inline font-mono">GitHub Repo</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
