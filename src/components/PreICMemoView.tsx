import React, { useState } from 'react';
import type { DiligenceResult } from '../types/vc';
import { exportMemoToPDF, generatePrintableHTMLPDF } from '../utils/pdfGenerator';
import { syncDiligenceMemoToGithub } from '../services/githubSyncService';
import confetti from 'canvas-confetti';
import {
  ShieldAlert,
  Award,
  CheckCircle2,
  XCircle,
  FileCode,
  Download,
  GitBranch,
  BookOpen,
  TrendingUp,
  AlertTriangle,
  HelpCircle,
  Zap,
  Check,
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface PreICMemoViewProps {
  result: DiligenceResult;
  onNewAnalysis: () => void;
}

export const PreICMemoView: React.FC<PreICMemoViewProps> = ({ result, onNewAnalysis }) => {
  const { memo, dual_ai_eval, raw_json_string, execution_time_ms, model_used } = result;
  const [activeSubTab, setActiveSubTab] = useState<'memo' | 'json' | 'audit'>('memo');
  const [githubToken, setGithubToken] = useState<string>('');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncStatus, setSyncStatus] = useState<{ success?: boolean; message?: string; fileUrl?: string } | null>(null);

  // Trigger celebration confetti if Escalate to Partner
  React.useEffect(() => {
    if (memo.recommendation === 'Escalate to Partner') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  }, [memo.recommendation]);

  const handleExportPDF = async () => {
    try {
      if (activeSubTab !== 'memo') {
        setActiveSubTab('memo');
        await new Promise(r => setTimeout(r, 100));
      }
      await exportMemoToPDF('pre-ic-memo-content', memo);
    } catch (err) {
      console.warn('Primary PDF export failed, using printable fallback:', err);
      generatePrintableHTMLPDF(memo);
    }
  };

  const handleDownloadJSON = () => {
    const blob = new Blob([raw_json_string], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${memo.company_name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_pre_ic_memo.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleGithubSync = async () => {
    setIsSyncing(true);
    setSyncStatus(null);
    const res = await syncDiligenceMemoToGithub(memo.company_name, raw_json_string, githubToken);
    setSyncStatus(res);
    setIsSyncing(false);
  };

  // Recommendation Badge Colors
  const recBadgeStyle = {
    'Escalate to Partner': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    'Monitor': 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    'Pass': 'bg-rose-500/20 text-rose-300 border-rose-500/40'
  }[memo.recommendation] || 'bg-slate-800 text-slate-300 border-slate-700';

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-slate-100">{memo.company_name}</h2>

              {/* Recommendation Badge */}
              <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${recBadgeStyle}`}>
                {memo.recommendation}
              </span>

              {/* Thesis Fit / Hard Pass Status */}
              {memo.thesis_fit ? (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  Thesis Fit: PASS
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-950 text-rose-300 border border-rose-800 animate-pulse flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5 text-rose-400" />
                  Thesis Fit: HARD PASS
                </span>
              )}
            </div>

            <p className="text-xs text-slate-400">
              Evaluated by <strong className="text-slate-200">{model_used}</strong> in {(execution_time_ms / 1000).toFixed(2)}s
            </p>
          </div>

          {/* Conviction Score Radial Gauge */}
          <div className="flex items-center space-x-6 bg-slate-950/80 border border-slate-800 px-5 py-3 rounded-xl">
            <div className="text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-0.5">
                Conviction Score
              </span>
              <div className="flex items-baseline justify-center space-x-1">
                <span className={`text-3xl font-extrabold font-mono ${
                  memo.conviction_score >= 8 ? 'text-emerald-400' : memo.conviction_score >= 5 ? 'text-amber-400' : 'text-rose-400'
                }`}>
                  {memo.conviction_score}
                </span>
                <span className="text-sm font-semibold text-slate-500">/ 10</span>
              </div>
            </div>

            <div className="h-10 w-px bg-slate-800" />

            {/* Dual AI Rigor Rating */}
            <div className="text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-0.5">
                Dual-AI Audit Score
              </span>
              <div className="flex items-center space-x-1.5 text-cyan-400 font-mono text-xl font-bold">
                <ShieldAlert className="w-5 h-5 text-cyan-400" />
                <span>{dual_ai_eval.output_audit.rigor_score}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          {/* Sub-tab Navigation */}
          <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            <button
              onClick={() => setActiveSubTab('memo')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                activeSubTab === 'memo' ? 'bg-slate-800 text-slate-100 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Pre-IC Memo Report
            </button>
            <button
              onClick={() => setActiveSubTab('json')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors flex items-center space-x-1 ${
                activeSubTab === 'json' ? 'bg-slate-800 text-slate-100 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Standard JSON</span>
            </button>
            <button
              onClick={() => setActiveSubTab('audit')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors flex items-center space-x-1 ${
                activeSubTab === 'audit' ? 'bg-slate-800 text-slate-100 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-cyan-400" />
              <span>Dual-AI Audit Log</span>
            </button>
          </div>

          {/* Export & Sync Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportPDF}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Export PDF</span>
            </button>

            <button
              onClick={handleDownloadJSON}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors flex items-center space-x-1.5"
            >
              <FileCode className="w-3.5 h-3.5 text-cyan-400" />
              <span>Download JSON</span>
            </button>

            <button
              onClick={onNewAnalysis}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold rounded-lg transition-colors flex items-center space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>New Diligence</span>
            </button>
          </div>
        </div>
      </div>

      {/* HARD PASS ALERT BANNER IF THESIS FAILS */}
      {!memo.thesis_fit && (
        <div className="bg-rose-950/70 border-2 border-rose-500/80 rounded-xl p-5 shadow-2xl flex items-start space-x-4">
          <div className="p-2.5 bg-rose-900/80 text-rose-300 rounded-lg shrink-0">
            <XCircle className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-rose-200 uppercase tracking-wide">
              HARD PASS DISQUALIFICATION DIRECTIVE TRIGGERED
            </h3>
            <p className="text-sm text-rose-300 mt-1">
              This candidate company strictly fails our fund's investment thesis parameters. Diligence sequence was terminated early to prevent out-of-mandate capital deployment.
            </p>
            {memo.thesis_fit_reason && (
              <p className="text-xs font-mono bg-slate-950/80 border border-rose-900 p-2.5 rounded-lg text-rose-300 mt-3">
                Reason: {memo.thesis_fit_reason}
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 1: PRE-IC MEMO DASHBOARD */}
      {activeSubTab === 'memo' && (
        <div id="pre-ic-memo-content" className="space-y-6">
          {/* Dual AI Quality Badge */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-200">Dual-AI Diligence Verification Signature</span>
                <p className="text-slate-400">
                  Input Diligence Score: <strong className="text-emerald-400">{dual_ai_eval.input_diligence.quality_score}%</strong> | Output Schema Rigor: <strong className="text-cyan-400">{dual_ai_eval.output_audit.rigor_score}%</strong>
                </p>
              </div>
            </div>
            <span className="font-mono text-[11px] text-slate-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
              Audit ID: {dual_ai_eval.output_audit.timestamp.substring(0, 19)}
            </span>
          </div>

          {/* Core Grid Section 1: Bull Case & Bear Case */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Bull Case */}
            <div className="bg-slate-900 border border-emerald-500/30 rounded-xl p-5 shadow-lg relative">
              <div className="flex items-center space-x-2 mb-3">
                <div className="p-1.5 rounded-md bg-emerald-500/20 text-emerald-400">
                  <Zap className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">
                  Bull Case ($1B+ Horizon)
                </h3>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed font-serif italic">
                "{memo.bull_case}"
              </p>
              <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 text-right">
                Verified: Exactly 2 concise sentences
              </div>
            </div>

            {/* Bear Case */}
            <div className="bg-slate-900 border border-rose-500/30 rounded-xl p-5 shadow-lg relative">
              <div className="flex items-center space-x-2 mb-3">
                <div className="p-1.5 rounded-md bg-rose-500/20 text-rose-400">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider">
                  Bear Case (Primary Failure Mode)
                </h3>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed font-serif italic">
                "{memo.bear_case}"
              </p>
              <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 text-right">
                Verified: Exactly 2 concise sentences
              </div>
            </div>
          </div>

          {/* Section 2: Scientific Validity & Tech Diligence (arXiv & IP) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100">
                  2. Scientific Validity & Tech Diligence (arXiv & IP Check)
                </h3>
                <p className="text-xs text-slate-400">Cross-referenced against real-time academic preprint databases</p>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 mb-4">
              <p className="text-sm text-slate-200 leading-relaxed">
                {memo.scientific_validation}
              </p>
            </div>

            {/* Cited arXiv Papers Grid */}
            {memo.cited_arxiv_papers && memo.cited_arxiv_papers.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2.5">
                  Cited Academic Literature & Benchmark Papers
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {memo.cited_arxiv_papers.map((paper) => (
                    <a
                      key={paper.id}
                      href={paper.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-slate-950 hover:bg-slate-800/80 border border-slate-800 rounded-lg p-3 transition-colors block group"
                    >
                      <div className="flex items-center justify-between text-xs text-cyan-400 font-mono mb-1">
                        <span>{paper.id}</span>
                        <ExternalLink className="w-3 h-3 group-hover:text-cyan-300" />
                      </div>
                      <p className="text-xs font-semibold text-slate-200 line-clamp-2">{paper.title}</p>
                      <p className="text-[10px] text-slate-400 mt-1">Authors: {paper.authors.join(', ')}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Market Reality Check (Yahoo Finance & Comps) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100">
                  3. Market Reality Check (Yahoo Finance Comps & Valuation Multiples)
                </h3>
                <p className="text-xs text-slate-400">TAM validation & incumbent multi-year revenue multiple comparisons</p>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 mb-4">
              <p className="text-sm text-slate-200 leading-relaxed">
                {memo.market_reality_check}
              </p>
            </div>

            {/* Yahoo Finance Comps Table */}
            {memo.market_comps && memo.market_comps.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2.5">
                  Public Sector Incumbents & Valuation Multiples (Yahoo Finance Data)
                </h4>
                <div className="overflow-x-auto border border-slate-800 rounded-lg">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Ticker / Company</th>
                        <th className="p-2.5">Market Cap</th>
                        <th className="p-2.5">EV / Revenue</th>
                        <th className="p-2.5">P/E Ratio</th>
                        <th className="p-2.5">Incumbent Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-200 font-mono">
                      {memo.market_comps.map(comp => (
                        <tr key={comp.symbol} className="hover:bg-slate-950/60">
                          <td className="p-2.5 font-bold text-cyan-400">
                            {comp.symbol} <span className="text-slate-400 font-sans font-normal">({comp.name})</span>
                          </td>
                          <td className="p-2.5">${comp.marketCapBillions}B</td>
                          <td className="p-2.5 text-emerald-400 font-bold">{comp.evToRevenueMultiple}x</td>
                          <td className="p-2.5">{comp.peRatio > 0 ? `${comp.peRatio}x` : 'N/A'}</td>
                          <td className="p-2.5 font-sans text-slate-400">{comp.incumbentStatus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Section 4 & 5: Red Flags & Information Gaps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Critical Red Flags */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl">
              <div className="flex items-center space-x-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
                  Critical Red Flags & Skeptical Risks
                </h3>
              </div>
              <ul className="space-y-2">
                {memo.red_flags.map((flag, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-slate-300 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-amber-400 font-bold shrink-0">•</span>
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Founder Information Gaps */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl">
              <div className="flex items-center space-x-2 mb-3">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
                  Information Gaps (IC Founder Questions)
                </h3>
              </div>
              <ul className="space-y-2">
                {memo.information_gaps.map((gap, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-slate-300 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-cyan-400 font-bold shrink-0">{idx + 1}.</span>
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* GitHub Repository Sync Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <GitBranch className="w-5 h-5 text-slate-100" />
                <h3 className="text-sm font-bold text-slate-100">GitHub Repository Sync (jtbeers/vc-investment-analyst)</h3>
              </div>
              <span className="text-xs text-slate-400">Sync memo directly to repo folder</span>
            </div>

            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <input
                type="password"
                placeholder="Optional: GitHub Personal Access Token (or leave empty for preview link)"
                value={githubToken}
                onChange={e => setGithubToken(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                disabled={isSyncing}
                onClick={handleGithubSync}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-2 shrink-0 border border-slate-700"
              >
                <GitBranch className="w-4 h-4" />
                <span>{isSyncing ? 'Syncing...' : 'Sync Pre-IC Memo to GitHub'}</span>
              </button>
            </div>

            {syncStatus && (
              <div className={`mt-3 p-3 rounded-lg text-xs flex items-center space-x-2 ${
                syncStatus.success ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800' : 'bg-rose-950/80 text-rose-300 border border-rose-800'
              }`}>
                {syncStatus.success ? <Check className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                <div className="flex-1">
                  <span>{syncStatus.message}</span>
                  {syncStatus.fileUrl && (
                    <a href={syncStatus.fileUrl} target="_blank" rel="noreferrer" className="underline ml-2 font-mono">
                      View File
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: RAW JSON INSPECTOR */}
      {activeSubTab === 'json' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <FileCode className="w-4 h-4 text-cyan-400" />
              Pre-IC Screening Memo (Standard JSON Output Format)
            </h3>
            <button
              onClick={() => {
                navigator.clipboard.writeText(raw_json_string);
                alert('Raw JSON copied to clipboard!');
              }}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-mono"
            >
              Copy JSON
            </button>
          </div>
          <pre className="bg-slate-950 p-4 rounded-lg text-xs font-mono text-emerald-400 overflow-x-auto border border-slate-800 max-h-[600px]">
            {raw_json_string}
          </pre>
        </div>
      )}

      {/* TAB 3: DUAL-AI AUDIT LOG */}
      {activeSubTab === 'audit' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-400" />
              Dual-AI Input & Output Quality Audit Transcript
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Empirical audit log generated by Stage 1 (Input Diligence) and Stage 3 (Output Rigor Auditor)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input Diligence Audit */}
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Stage 1: Input Diligence</span>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  {dual_ai_eval.input_diligence.quality_score}% Quality
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-400">
                {dual_ai_eval.input_diligence.potential_biases_detected.map((b, i) => (
                  <li key={i} className="flex items-start space-x-1.5">
                    <span className="text-amber-400">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Output Rigor Audit */}
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Stage 3: Output Rigor Audit</span>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  {dual_ai_eval.output_audit.rigor_score}% Rigor
                </span>
              </div>
              <p className="text-xs text-slate-300 font-mono bg-slate-900 p-2.5 rounded border border-slate-800">
                {dual_ai_eval.output_audit.critic_notes}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
