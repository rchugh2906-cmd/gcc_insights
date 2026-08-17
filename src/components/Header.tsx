import React, { useState, useEffect } from 'react';
import { Clock, ShieldCheck, Search, Sparkles, RefreshCw, Download, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  activeTab: 'dashboard' | 'intelligence' | 'copilot';
  onSearchClick?: () => void;
  onRefreshData?: () => void;
  isRefreshing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSearchClick,
  onRefreshData,
  isRefreshing = false,
}) => {
  const { theme, toggleTheme } = useTheme();
  const [countdown, setCountdown] = useState(15129); // seconds: ~04:12:09

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 14400));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return {
          title: 'Executive Overview',
          subtitle: "Strategic intelligence analysis of India's Global Capability Centers (GCCs)",
        };
      case 'intelligence':
        return {
          title: 'GCC Intelligence & Profiles',
          subtitle: 'Granular footprints, hiring trends, AI adoption, and cross-company benchmarking',
        };
      case 'copilot':
        return {
          title: 'AI GCC Copilot',
          subtitle: "Natural language query engine grounded in real NASSCOM & Zinnov intelligence",
        };
      default:
        return {
          title: 'Executive Overview',
          subtitle: "Intelligence analysis of India's Global Capability Centers",
        };
    }
  };

  const { title, subtitle } = getTitle();

  return (
    <header id="app-header" className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-slate-800/80">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            India GCC Ecosystem
          </span>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Verified Source Backed
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          {title}
        </h1>
        <p className="text-sm text-slate-400 mt-0.5 max-w-2xl">
          {subtitle}
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {/* Dark / Light Theme Toggle */}
        <button
          id="theme-toggle-btn"
          onClick={toggleTheme}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-700 rounded-xl transition-all cursor-pointer shadow-sm"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Dark Mode</span>
            </>
          )}
        </button>

        {/* Refresh button */}
        {onRefreshData && (
          <button
            id="header-refresh-btn"
            onClick={onRefreshData}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-800/60 hover:bg-slate-800 border border-slate-700 rounded-xl transition-all cursor-pointer disabled:opacity-50"
            title="Sync live GCC feeds"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-blue-400 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isRefreshing ? 'Syncing...' : 'Sync Feeds'}</span>
          </button>
        )}

        {/* Data Refresh Timer Box */}
        <div className="text-right bg-[#1a1f29] px-3.5 py-2 rounded-xl border border-slate-800 shadow-sm">
          <div className="flex items-center justify-end gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <Clock className="w-3 h-3 text-slate-400" />
            <span className="hidden sm:inline">Data Refresh In</span>
          </div>
          <p className="text-blue-400 font-mono font-bold text-sm tracking-wider">
            {formatCountdown(countdown)}
          </p>
        </div>
      </div>
    </header>
  );
};
