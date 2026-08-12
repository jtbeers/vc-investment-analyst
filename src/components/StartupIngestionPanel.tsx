import React, { useState } from 'react';
import type { StartupData, FundThesis } from '../types/vc';
import { SAMPLE_STARTUPS } from '../data/sampleStartups';
import { Upload, Sparkles, AlertCircle, Building2, DollarSign, Globe, Award } from 'lucide-react';

interface StartupIngestionPanelProps {
  thesis: FundThesis;
  onAnalyze: (startup: StartupData) => void;
  isAnalyzing: boolean;
}

export const StartupIngestionPanel: React.FC<StartupIngestionPanelProps> = ({
  thesis,
  onAnalyze,
  isAnalyzing
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('quantum-flow');
  const [startup, setStartup] = useState<StartupData>(SAMPLE_STARTUPS[0].data);
  const [dragActive, setDragActive] = useState<boolean>(false);

  const handleSelectPreset = (id: string) => {
    setSelectedPresetId(id);
    const found = SAMPLE_STARTUPS.find(s => s.id === id);
    if (found) {
      setStartup(found.data);
    }
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string || '';
      setStartup(prev => ({
        ...prev,
        company_name: file.name.replace(/\.[^/.]+$/, "").replace(/[^a-zA-Z0-9\s]/g, " "),
        raw_transcript_deck_text: text || prev.raw_transcript_deck_text,
        executive_summary: text.substring(0, 400) || prev.executive_summary
      }));
    };
    reader.readAsText(file);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      {/* Top Banner & Sample Preset Selector */}
      <div className="border-b border-slate-800 pb-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-emerald-400" />
              Startup Deal Ingestion Hub
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Ingest unstructured pitch materials, decks, and transcripts for autonomous VC evaluation
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:inline">
              Presets:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_STARTUPS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSelectPreset(sample.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedPresetId === sample.id
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
                      : 'bg-slate-950 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Ingestion Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Basic Parameters */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={startup.company_name}
              onChange={e => setStartup({ ...startup, company_name: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
              placeholder="e.g. QuantumFlow AI"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Stage
              </label>
              <select
                value={startup.stage}
                onChange={e => setStartup({ ...startup, stage: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              >
                <option value="Pre-Seed">Pre-Seed</option>
                <option value="Seed">Seed</option>
                <option value="Series A">Series A</option>
                <option value="Series B">Series B</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Sector
              </label>
              <input
                type="text"
                value={startup.sector}
                onChange={e => setStartup({ ...startup, sector: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Globe className="w-3 h-3 text-indigo-400" />
                Geo
              </label>
              <input
                type="text"
                value={startup.geography}
                onChange={e => setStartup({ ...startup, geography: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-emerald-400" />
                Check Ask ($)
              </label>
              <input
                type="number"
                value={startup.ask_amount}
                onChange={e => setStartup({ ...startup, ask_amount: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-amber-400" />
                Valuation Ask ($)
              </label>
              <input
                type="number"
                value={startup.valuation_ask}
                onChange={e => setStartup({ ...startup, valuation_ask: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                TAM Claim ($B)
              </label>
              <input
                type="number"
                step="0.1"
                value={startup.tam_claim_billions}
                onChange={e => setStartup({ ...startup, tam_claim_billions: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Current Revenue ARR ($)
              </label>
              <input
                type="number"
                value={startup.revenue_arr}
                onChange={e => setStartup({ ...startup, revenue_arr: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-cyan-400" />
              Founder & Team Background
            </label>
            <input
              type="text"
              value={startup.team_background}
              onChange={e => setStartup({ ...startup, team_background: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Right Column: Deck Text / File Upload */}
        <div className="space-y-4 flex flex-col justify-between">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Core Technology Claims (Checked vs arXiv / Patents)
            </label>
            <textarea
              rows={3}
              value={startup.core_technology_claims}
              onChange={e => setStartup({ ...startup, core_technology_claims: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Raw Pitch Deck Text / Meeting Transcript
            </label>
            <textarea
              rows={5}
              value={startup.raw_transcript_deck_text}
              onChange={e => setStartup({ ...startup, raw_transcript_deck_text: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-100 font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* File Upload Zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={e => {
              e.preventDefault();
              setDragActive(false);
              if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0]);
            }}
            className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors cursor-pointer ${
              dragActive ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
            }`}
          >
            <input
              type="file"
              accept=".txt,.pdf,.json"
              onChange={e => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              className="hidden"
              id="deck-file-upload"
            />
            <label htmlFor="deck-file-upload" className="cursor-pointer flex flex-col items-center">
              <Upload className="w-5 h-5 text-slate-400 mb-1" />
              <span className="text-xs text-slate-300 font-medium">Upload Pitch Deck / Transcript (.txt, .pdf, .json)</span>
              <span className="text-[10px] text-slate-500 mt-0.5">Drag and drop file or click to browse</span>
            </label>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs text-slate-400">
          <AlertCircle className="w-4 h-4 text-cyan-400" />
          <span>Active Thesis: <strong className="text-slate-200">{thesis.stage}</strong> | Max Check: <strong className="text-slate-200">${(thesis.max_check_size/1e6).toFixed(1)}M</strong></span>
        </div>

        <button
          type="button"
          disabled={isAnalyzing}
          onClick={() => onAnalyze(startup)}
          className={`px-6 py-3 rounded-lg font-bold text-sm transition-all flex items-center space-x-2 shadow-lg ${
            isAnalyzing
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/10 active:scale-98'
          }`}
        >
          <Sparkles className={`w-5 h-5 ${isAnalyzing ? 'animate-spin' : ''}`} />
          <span>{isAnalyzing ? 'Running Dual-AI Evaluation...' : 'Analyze Deal with DIRK Agent'}</span>
        </button>
      </div>
    </div>
  );
};
