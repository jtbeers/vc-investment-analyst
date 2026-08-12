import React from 'react';
import type { DiligenceResult } from '../types/vc';
import { History, Trash2, ArrowRight } from 'lucide-react';

interface DealHistoryViewProps {
  history: DiligenceResult[];
  onSelectDeal: (deal: DiligenceResult) => void;
  onClearHistory: () => void;
}

export const DealHistoryView: React.FC<DealHistoryViewProps> = ({
  history,
  onSelectDeal,
  onClearHistory
}) => {
  if (history.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center shadow-xl space-y-4">
        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-500">
          <History className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-200">No Historical Deal Diligence Runs</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Evaluated candidate deals will be archived here for easy retrieval, comparison, and IC memo exports.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-400" />
            Historical Deal Flow Archive ({history.length})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Previously analyzed candidate companies and Pre-IC screening memos
          </p>
        </div>

        <button
          onClick={onClearHistory}
          className="px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-lg text-xs font-semibold border border-rose-800 transition-colors flex items-center space-x-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Archive</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {history.map((deal, idx) => {
          const memo = deal.memo;
          return (
            <div
              key={idx}
              onClick={() => onSelectDeal(deal)}
              className="bg-slate-950 border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                    {memo.company_name}
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${
                    memo.recommendation === 'Escalate to Partner'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : memo.recommendation === 'Monitor'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                  }`}>
                    {memo.recommendation}
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-xs font-mono text-slate-400 mb-3">
                  <span>Conviction: <strong className="text-slate-200">{memo.conviction_score}/10</strong></span>
                  <span>Fit: <strong className={memo.thesis_fit ? 'text-emerald-400' : 'text-rose-400'}>{memo.thesis_fit ? 'PASS' : 'HARD PASS'}</strong></span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 italic font-serif bg-slate-900 p-2 rounded border border-slate-800/80 mb-3">
                  "{memo.bull_case}"
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
                <span>Model: {deal.model_used}</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Open Memo</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
