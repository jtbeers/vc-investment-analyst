import React, { useState } from 'react';
import type { FundThesis } from '../types/vc';
import { X, Check, DollarSign, Globe, Layers, Target } from 'lucide-react';

interface FundThesisPanelProps {
  thesis: FundThesis;
  onSave: (updated: FundThesis) => void;
  onClose: () => void;
}

export const FundThesisPanel: React.FC<FundThesisPanelProps> = ({ thesis, onSave, onClose }) => {
  const [formData, setFormData] = useState<FundThesis>(thesis);
  const [sectorInput, setSectorInput] = useState('');
  const [geoInput, setGeoInput] = useState('');

  const handleAddSector = () => {
    if (sectorInput.trim() && !formData.sectors.includes(sectorInput.trim())) {
      setFormData({ ...formData, sectors: [...formData.sectors, sectorInput.trim()] });
      setSectorInput('');
    }
  };

  const handleRemoveSector = (sec: string) => {
    setFormData({ ...formData, sectors: formData.sectors.filter(s => s !== sec) });
  };

  const handleAddGeo = () => {
    if (geoInput.trim() && !formData.geo_mandates.includes(geoInput.trim())) {
      setFormData({ ...formData, geo_mandates: [...formData.geo_mandates, geoInput.trim()] });
      setGeoInput('');
    }
  };

  const handleRemoveGeo = (g: string) => {
    setFormData({ ...formData, geo_mandates: formData.geo_mandates.filter(item => item !== g) });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-2xl w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">Fund Investment Thesis Mandate</h2>
            <p className="text-xs text-slate-400">Strict criteria used by VC Investment Analyst Agent for Pass/Fail alignment</p>
          </div>
        </div>

        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          {/* Fund Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Fund Name
            </label>
            <input
              type="text"
              value={formData.fund_name}
              onChange={e => setFormData({ ...formData, fund_name: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Stage */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              Target Stage Mandate
            </label>
            <select
              value={formData.stage}
              onChange={e => setFormData({ ...formData, stage: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option value="Pre-Seed">Pre-Seed</option>
              <option value="Seed">Seed</option>
              <option value="Series A">Series A</option>
              <option value="Series B">Series B</option>
              <option value="Growth">Growth</option>
            </select>
          </div>

          {/* Check Size Limits */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                Min Check Size ($)
              </label>
              <input
                type="number"
                value={formData.min_check_size}
                onChange={e => setFormData({ ...formData, min_check_size: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                Max Check Size ($)
              </label>
              <input
                type="number"
                value={formData.max_check_size}
                onChange={e => setFormData({ ...formData, max_check_size: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Sectors */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Target Sectors
            </label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                placeholder="e.g. AI/DeepTech, Biotech"
                value={sectorInput}
                onChange={e => setSectorInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddSector())}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="button"
                onClick={handleAddSector}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {formData.sectors.map(sec => (
                <span
                  key={sec}
                  className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-medium"
                >
                  <span>{sec}</span>
                  <button onClick={() => handleRemoveSector(sec)} className="hover:text-rose-400">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Geo Mandates */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              Geographic Mandates
            </label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                placeholder="e.g. North America, Europe"
                value={geoInput}
                onChange={e => setGeoInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddGeo())}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="button"
                onClick={handleAddGeo}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {formData.geo_mandates.map(g => (
                <span
                  key={g}
                  className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 text-xs font-medium"
                >
                  <span>{g}</span>
                  <button onClick={() => handleRemoveGeo(g)} className="hover:text-rose-400">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onSave(formData);
              onClose();
            }}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg text-sm font-bold transition-colors flex items-center space-x-2"
          >
            <Check className="w-4 h-4" />
            <span>Save Fund Thesis</span>
          </button>
        </div>
      </div>
    </div>
  );
};
