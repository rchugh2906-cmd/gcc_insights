import React from 'react';
import { BarChart3, Building2, Bot, RefreshCw, CheckCircle2, ShieldCheck, Sparkles, Layers } from 'lucide-react';

interface SidebarProps {
  activeTab: 'dashboard' | 'intelligence' | 'copilot';
  setActiveTab: (tab: 'dashboard' | 'intelligence' | 'copilot') => void;
  onOpenWorkflow: () => void;
  isSyncing?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenWorkflow,
  isSyncing = false,
}) => {
  return (
    <aside id="app-sidebar" className="w-64 bg-[#151921] border-r border-slate-800 flex flex-col h-full shrink-0 select-none z-20">
      {/* Brand Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20 border border-blue-400/30">
            <span className="text-sm tracking-wider">AI</span>
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-white uppercase block leading-none">
              GCC Intel
            </span>
            <span className="text-[11px] text-blue-400 font-medium tracking-wide">
              India Intelligence Suite
            </span>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="space-y-1.5">
          <button
            id="nav-tab-dashboard"
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-blue-600/15 text-blue-400 font-semibold border border-blue-500/30 shadow-md shadow-blue-900/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BarChart3 className={`w-5 h-5 ${activeTab === 'dashboard' ? 'text-blue-400' : 'text-slate-400'}`} />
            <span className="text-sm font-medium">Executive Dashboard</span>
          </button>

          <button
            id="nav-tab-intelligence"
            onClick={() => setActiveTab('intelligence')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 cursor-pointer ${
              activeTab === 'intelligence'
                ? 'bg-blue-600/15 text-blue-400 font-semibold border border-blue-500/30 shadow-md shadow-blue-900/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Building2 className={`w-5 h-5 ${activeTab === 'intelligence' ? 'text-blue-400' : 'text-slate-400'}`} />
            <span className="text-sm font-medium">GCC Intelligence</span>
          </button>

          <button
            id="nav-tab-copilot"
            onClick={() => setActiveTab('copilot')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 cursor-pointer ${
              activeTab === 'copilot'
                ? 'bg-blue-600/15 text-blue-400 font-semibold border border-blue-500/30 shadow-md shadow-blue-900/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Bot className={`w-5 h-5 ${activeTab === 'copilot' ? 'text-blue-400' : 'text-slate-400'}`} />
            <span className="text-sm font-medium flex items-center justify-between flex-1">
              <span>AI Copilot</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 font-bold px-1.5 py-0.5 rounded border border-blue-500/30">
                Gemini
              </span>
            </span>
          </button>
        </nav>
      </div>

      {/* Pipeline & System Status Container */}
      <div className="mt-auto p-5 space-y-3 border-t border-slate-800/80">
        {/* Pipeline Trigger Box */}
        <div
          id="sidebar-workflow-trigger"
          onClick={onOpenWorkflow}
          className="bg-slate-800/50 hover:bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/70 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              AI Data Pipeline
            </span>
            <span className="text-[10px] bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/20 group-hover:border-blue-500/40">
              Inspect
            </span>
          </div>
          <p className="text-xs text-slate-300 font-medium">5 Stages Active</p>
          <p className="text-[11px] text-slate-400 mt-0.5">NASSCOM & Zinnov feeds synced</p>
        </div>

        {/* Real-time Status */}
        <div className="bg-[#1a1f29] p-3 rounded-xl border border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Live Sync Active</p>
              <p className="text-[10px] text-slate-400">98% Data Confidence</p>
            </div>
          </div>
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        </div>
      </div>
    </aside>
  );
};
