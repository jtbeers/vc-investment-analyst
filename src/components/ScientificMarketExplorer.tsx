import React, { useState, useEffect } from 'react';
import { searchArxivPapers } from '../services/arxivService';
import { fetchMarketComps } from '../services/marketDataService';
import type { ArxivPaper, MarketComp } from '../types/vc';
import { BookOpen, TrendingUp, Search, ExternalLink, Loader2 } from 'lucide-react';

export const ScientificMarketExplorer: React.FC = () => {
  const [arxivQuery, setArxivQuery] = useState<string>('quantum tensor simulation');
  const [papers, setPapers] = useState<ArxivPaper[]>([]);
  const [loadingArxiv, setLoadingArxiv] = useState<boolean>(false);

  const [marketSector, setMarketSector] = useState<string>('AI/DeepTech');
  const [comps, setComps] = useState<MarketComp[]>([]);
  const [loadingMarket, setLoadingMarket] = useState<boolean>(false);

  const handleSearchArxiv = async () => {
    if (!arxivQuery.trim()) return;
    setLoadingArxiv(true);
    const results = await searchArxivPapers(arxivQuery);
    setPapers(results);
    setLoadingArxiv(false);
  };

  const handleFetchComps = async () => {
    setLoadingMarket(true);
    const results = await fetchMarketComps(marketSector);
    setComps(results);
    setLoadingMarket(false);
  };

  useEffect(() => {
    handleSearchArxiv();
    handleFetchComps();
  }, []);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          Live Scientific & Market Sources Explorer
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Query arXiv preprint server and Yahoo Finance public market valuation multiples directly
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: arXiv Scientific Paper Querying */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              arXiv Academic Preprint Search
            </h3>
            <span className="text-xs text-slate-400 font-mono">export.arxiv.org</span>
          </div>

          <div className="flex space-x-2">
            <input
              type="text"
              value={arxivQuery}
              onChange={e => setArxivQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearchArxiv()}
              placeholder="e.g. quantum tensor, generative peptide"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
            />
            <button
              onClick={handleSearchArxiv}
              disabled={loadingArxiv}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1"
            >
              {loadingArxiv ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
              <span>Search arXiv</span>
            </button>
          </div>

          <div className="space-y-3">
            {papers.map(p => (
              <div key={p.id} className="bg-slate-950 border border-slate-800/80 rounded-lg p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-cyan-400 font-mono">
                  <span>{p.id}</span>
                  <a href={p.pdfUrl} target="_blank" rel="noreferrer" className="hover:underline flex items-center gap-1">
                    <span>PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <h4 className="text-xs font-bold text-slate-200">{p.title}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2">{p.summary}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                  <span>Authors: {p.authors.slice(0, 2).join(', ')}</span>
                  <span>Published: {p.published}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Yahoo Finance Market Comps */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Yahoo Finance Public Sector Comps
            </h3>
            <span className="text-xs text-slate-400 font-mono">query1.finance.yahoo.com</span>
          </div>

          <div className="flex space-x-2">
            <select
              value={marketSector}
              onChange={e => {
                setMarketSector(e.target.value);
                fetchMarketComps(e.target.value).then(setComps);
              }}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="AI/DeepTech">AI / DeepTech (NVDA, PLTR, PATH)</option>
              <option value="Enterprise SaaS">Enterprise SaaS (MSFT, SNOW, DDOG)</option>
              <option value="Biotech">Biotech (MRNA, RXRX, CRSP)</option>
              <option value="FinTech">FinTech (NU, SQ, MELI)</option>
            </select>
            <button
              onClick={handleFetchComps}
              disabled={loadingMarket}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1"
            >
              {loadingMarket ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
              <span>Fetch Comps</span>
            </button>
          </div>

          <div className="space-y-3">
            {comps.map(comp => (
              <div key={comp.symbol} className="bg-slate-950 border border-slate-800/80 rounded-lg p-3.5 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-cyan-400 font-mono">{comp.symbol}</span>
                    <span className="text-xs font-medium text-slate-200">{comp.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{comp.incumbentStatus}</p>
                </div>

                <div className="text-right font-mono">
                  <span className="text-xs text-emerald-400 font-bold block">{comp.evToRevenueMultiple}x EV/Rev</span>
                  <span className="text-[10px] text-slate-400">${comp.marketCapBillions}B Cap</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
