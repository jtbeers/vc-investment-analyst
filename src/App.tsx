import { useState, useEffect } from 'react';
import type { FundThesis, StartupData, DiligenceResult } from './types/vc';
import { DEFAULT_FUND_THESIS } from './data/sampleStartups';
import { searchArxivPapers } from './services/arxivService';
import { fetchMarketComps } from './services/marketDataService';
import { executeFullVCDiligencePipeline } from './services/aiAgentService';

import { Header } from './components/Header';
import { FundThesisPanel } from './components/FundThesisPanel';
import { StartupIngestionPanel } from './components/StartupIngestionPanel';
import { DualAIPipelineStatus } from './components/DualAIPipelineStatus';
import { PreICMemoView } from './components/PreICMemoView';
import { ScientificMarketExplorer } from './components/ScientificMarketExplorer';
import { DealHistoryView } from './components/DealHistoryView';

export function App() {
  const [activeTab, setActiveTab] = useState<'diligence' | 'explorer' | 'history' | 'thesis'>('diligence');
  const [thesis, setThesis] = useState<FundThesis>(() => {
    const saved = localStorage.getItem('vc_fund_thesis');
    return saved ? JSON.parse(saved) : DEFAULT_FUND_THESIS;
  });

  const [showThesisModal, setShowThesisModal] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [pipelineStage, setPipelineStage] = useState<number>(0);
  const [currentResult, setCurrentResult] = useState<DiligenceResult | null>(null);

  const [dealHistory, setDealHistory] = useState<DiligenceResult[]>(() => {
    const saved = localStorage.getItem('vc_deal_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('vc_fund_thesis', JSON.stringify(thesis));
  }, [thesis]);

  useEffect(() => {
    localStorage.setItem('vc_deal_history', JSON.stringify(dealHistory));
  }, [dealHistory]);

  const handleRunDiligence = async (startup: StartupData) => {
    setIsAnalyzing(true);
    setCurrentResult(null);

    try {
      // Stage 1: Input Evaluation
      setPipelineStage(1);
      await new Promise(r => setTimeout(r, 400));

      // Stage 2: arXiv Scientific Fetch
      setPipelineStage(2);
      const arxivQuery = `${startup.sector} ${startup.core_technology_claims.substring(0, 60)}`;
      const arxivPapers = await searchArxivPapers(arxivQuery);
      await new Promise(r => setTimeout(r, 500));

      // Stage 3: Yahoo Finance Comps Fetch
      setPipelineStage(3);
      const marketComps = await fetchMarketComps(startup.sector);
      await new Promise(r => setTimeout(r, 500));

      // Stage 4 & 5: Core VC Agent & Output Audit Pipeline
      setPipelineStage(4);
      const result = await executeFullVCDiligencePipeline(thesis, startup, arxivPapers, marketComps);

      setPipelineStage(5);
      await new Promise(r => setTimeout(r, 400));

      setCurrentResult(result);
      setDealHistory(prev => [result, ...prev]);
    } catch (err) {
      console.error("Diligence execution failed:", err);
      alert("Error executing diligence pipeline. Please try again.");
    } finally {
      setIsAnalyzing(false);
      setPipelineStage(0);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        dealHistoryCount={dealHistory.length}
        onOpenThesisModal={() => setShowThesisModal(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Diligence Workflow Tab */}
        {activeTab === 'diligence' && (
          <div className="space-y-6">
            {!currentResult && (
              <StartupIngestionPanel
                thesis={thesis}
                onAnalyze={handleRunDiligence}
                isAnalyzing={isAnalyzing}
              />
            )}

            {isAnalyzing && (
              <DualAIPipelineStatus currentStage={pipelineStage} />
            )}

            {currentResult && !isAnalyzing && (
              <PreICMemoView
                result={currentResult}
                onNewAnalysis={() => setCurrentResult(null)}
              />
            )}
          </div>
        )}

        {/* Live arXiv & Market Explorer Tab */}
        {activeTab === 'explorer' && <ScientificMarketExplorer />}

        {/* Deal Flow Archive History Tab */}
        {activeTab === 'history' && (
          <DealHistoryView
            history={dealHistory}
            onSelectDeal={(deal) => {
              setCurrentResult(deal);
              setActiveTab('diligence');
            }}
            onClearHistory={() => setDealHistory([])}
          />
        )}
      </main>

      {/* Fund Thesis Config Modal */}
      {showThesisModal && (
        <FundThesisPanel
          thesis={thesis}
          onSave={setThesis}
          onClose={() => setShowThesisModal(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Autonomous VC Investment Analyst Agent &copy; {new Date().getFullYear()}</span>
          <span className="font-mono text-slate-400">
            Path: <strong className="text-slate-300">/home/hans/dev/vc-investment-analyst</strong> | Repo: <a href="https://github.com/jtbeers/vc-investment-analyst" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">jtbeers/vc-investment-analyst</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
