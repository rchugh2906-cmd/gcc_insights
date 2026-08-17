import React from 'react';
import { X, Sparkles, TrendingUp, ShieldCheck, CheckCircle, ArrowRight, ExternalLink, Activity } from 'lucide-react';
import { GccKpi } from '../types/gcc';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

interface KpiDetailModalProps {
  kpi: GccKpi | null;
  onClose: () => void;
}

export const KpiDetailModal: React.FC<KpiDetailModalProps> = ({ kpi, onClose }) => {
  if (!kpi) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div
        id="kpi-detail-modal"
        className="bg-[#151921] border border-slate-700/80 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-[#1a1f29]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase text-blue-400 tracking-wider">KPI Deep Dive</span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Live Backend API Connected
                </span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">{kpi.title}</h2>
            </div>
          </div>
          <button
            id="close-kpi-modal-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 custom-scrollbar">
          {/* Key Metrics Row */}
          <div className="grid grid-cols-3 gap-3 bg-[#1a1f29] p-4 rounded-xl border border-slate-800">
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">Current Value</p>
              <p className="text-2xl font-bold text-white mt-0.5">{kpi.value}</p>
              <span className="text-xs text-emerald-400 font-medium">{kpi.change}</span>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">AI Confidence</p>
              <div className="flex items-center gap-1.5 mt-1">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span className="text-lg font-bold text-white">{kpi.confidence}%</span>
              </div>
              <span className="text-[11px] text-slate-400">Validated Cross-Source</span>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">Last Verified</p>
              <p className="text-sm font-semibold text-slate-200 mt-1">{kpi.lastUpdated}</p>
              <span className="text-[11px] text-slate-400">Continuous Pipeline Sync</span>
            </div>
          </div>

          {/* Historical Trend Area Chart */}
          <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Multi-Year Trajectory (2020 - 2026 Forecast)
              </h3>
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                Unit: {kpi.id === 'market-size' ? '$ Billion USD' : kpi.id === 'employees' ? 'Million Talent' : kpi.id === 'ai-readiness' ? '% Index' : 'Units'}
              </span>
            </div>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={kpi.historicalData}>
                  <defs>
                    <linearGradient id="kpiModalGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#kpiModalGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Executive Insight */}
          <div className="bg-gradient-to-r from-blue-950/40 to-slate-900/60 p-4 rounded-xl border border-blue-900/40">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-300">AI Executive Insight</h4>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{kpi.executiveInsight}</p>
          </div>

          {/* Future Prediction & Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Future Prediction (2026)</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{kpi.futurePrediction}</p>
            </div>

            <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-amber-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">AI Recommendation</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{kpi.recommendation}</p>
            </div>
          </div>

          {/* Primary Sources & Provenance */}
          <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Primary Sourced References</h4>
            <div className="flex flex-wrap gap-2">
              {kpi.primarySources.map((source, index) => (
                <span
                  key={index}
                  className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-lg border border-slate-700 flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  {source}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#1a1f29] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors cursor-pointer"
          >
            Close Drilldown
          </button>
        </div>
      </div>
    </div>
  );
};
