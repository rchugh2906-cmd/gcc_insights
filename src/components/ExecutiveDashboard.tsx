import React, { useState } from 'react';
import { Sparkles, TrendingUp, Users, Building, DollarSign, Brain, ArrowUpRight, ChevronRight, Layers, ShieldCheck, ArrowRight, Activity, ExternalLink, BarChart2, MapPin } from 'lucide-react';
import { GccKpi, CityGccData, DashboardResponse, ExecutiveInsight } from '../types/gcc';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid, Legend } from 'recharts';
import { IndiaGccMap } from './IndiaGccMap';

interface ExecutiveDashboardProps {
  data: DashboardResponse;
  onSelectKpi: (kpi: GccKpi) => void;
  onSelectCity: (city: CityGccData) => void;
  onOpenWorkflow: () => void;
  onNavigateToIntel: (filterCompanyOrCity?: string, subTab?: 'companies' | 'directory' | 'cities' | 'benchmark') => void;
  onSelectCompanyFromMap?: (companyId: string) => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  data,
  onSelectKpi,
  onSelectCity,
  onOpenWorkflow,
  onNavigateToIntel,
  onSelectCompanyFromMap,
}) => {
  const [trendMetric, setTrendMetric] = useState<'both' | 'revenue' | 'talent'>('both');
  const [expandedInsightId, setExpandedInsightId] = useState<string | null>(null);

  // Top 4 primary KPIs
  const primaryKpis = data.kpis.slice(0, 4);

  return (
    <div className="space-y-6 pb-8 animate-fadeIn">
      {/* Executive Summary Banner */}
      <div className="bg-gradient-to-r from-[#1a1f29] via-[#1e2533] to-[#1a1f29] p-5 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-blue-600/10 to-transparent pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                {data.summary.reportingPeriod}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                • 2,117+ Operational GCCs • 1,200+ AI CoEs • 46% Office Leasing Share
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              India GCC Ecosystem Outlook: Accelerating High-Value Engineering, GenAI & Commercial Real Estate
            </h2>
            <p className="text-xs md:text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">
              India commands over 70% of the worldwide capability centers installed base, generating $98.4B in economic output with 2.36M top-tier professionals. GCCs now absorb 46% of total Grade A commercial office leasing across major Indian metros.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              id="view-intel-btn"
              onClick={() => onNavigateToIntel()}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg shadow-blue-900/30 cursor-pointer"
            >
              <span>Explore GCC Profiles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Primary KPI Cards (Sleek Interface Style) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {primaryKpis.map((kpi) => {
          let progressBg = 'bg-blue-500';
          let borderAccent = 'hover:border-blue-500/50';
          let tagColor = 'text-blue-400';

          if (kpi.id === 'employees') {
            progressBg = 'bg-emerald-500';
            borderAccent = 'hover:border-emerald-500/50';
            tagColor = 'text-emerald-400';
          } else if (kpi.id === 'market-size') {
            progressBg = 'bg-indigo-500';
            borderAccent = 'hover:border-indigo-500/50';
            tagColor = 'text-indigo-400';
          } else if (kpi.id === 'ai-readiness') {
            progressBg = 'bg-yellow-500';
            borderAccent = 'hover:border-yellow-500/50';
            tagColor = 'text-yellow-400';
          }

          return (
            <div
              key={kpi.id}
              id={`kpi-card-${kpi.id}`}
              onClick={() => onSelectKpi(kpi)}
              className={`bg-[#1a1f29] p-5 rounded-2xl border border-slate-800 shadow-xl transition-all duration-200 cursor-pointer group ${borderAccent}`}
            >
              <div className="flex items-center justify-between mb-1">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{kpi.title}</p>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
              </div>
              
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-2xl font-bold text-white tracking-tight">{kpi.value}</span>
                <span className={`text-xs font-semibold ${tagColor}`}>{kpi.change}</span>
              </div>

              {/* Progress bar line from design theme */}
              <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${progressBg} transition-all duration-700`}
                  style={{ width: `${kpi.progressPercent || 70}%` }}
                ></div>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400">
                <span>{kpi.target || 'NASSCOM Validated'}</span>
                <span className="text-blue-400 group-hover:underline">Click for Drilldown →</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main Analytical Grid: Trend Chart + Top Cities */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left (2 Cols): GCC Growth Trend */}
        <div className="lg:col-span-2 bg-[#1a1f29] rounded-2xl border border-slate-800 p-6 flex flex-col shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white uppercase text-sm tracking-wider">GCC Growth Trend (YoY)</h3>
                <span className="text-[10px] bg-blue-500/10 text-blue-400 font-semibold px-2 py-0.5 rounded border border-blue-500/20">
                  11.4% CAGR
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Economic Output ($B USD) & Direct High-Skill Workforce (000s)
              </p>
            </div>

            {/* Metric toggles */}
            <div className="flex items-center gap-2 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 text-xs">
              <button
                onClick={() => setTrendMetric('both')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  trendMetric === 'both' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All Metrics
              </button>
              <button
                onClick={() => setTrendMetric('revenue')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  trendMetric === 'revenue' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Revenue ($B)
              </button>
              <button
                onClick={() => setTrendMetric('talent')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  trendMetric === 'talent' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Talent (k)
              </button>
            </div>
          </div>

          {/* Recharts Multi-Year Area/Bar Visual */}
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.growthTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="talentGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '10px', fontSize: '12px' }}
                  labelStyle={{ color: '#f8fafc', fontWeight: 'bold' }}
                />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
                {(trendMetric === 'both' || trendMetric === 'revenue') && (
                  <Area
                    type="monotone"
                    name="Economic Output ($B USD)"
                    dataKey="revenueBnUsd"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#revenueGrad)"
                  />
                )}
                {(trendMetric === 'both' || trendMetric === 'talent') && (
                  <Area
                    type="monotone"
                    name="Workforce (k Talent)"
                    dataKey="talentK"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#talentGrad)"
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Source: Zinnov-NASSCOM India GCC Landscape 2026 Report
            </span>
            <span className="text-slate-400 font-medium">$98.4B Actual (2026 Benchmark)</span>
          </div>
        </div>

        {/* Right (1 Col): Top Cities Breakdown */}
        <div className="bg-[#1a1f29] rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white uppercase text-sm tracking-wider">Top GCC Cities (2026)</h3>
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                Share %
              </span>
            </div>

            <div className="space-y-2.5">
              {data.cities.slice(0, 5).map((city, idx) => (
                <div
                  key={city.id}
                  id={`city-row-${city.id}`}
                  onClick={() => onSelectCity(city)}
                  className="p-3 bg-slate-800/40 hover:bg-slate-800/80 rounded-xl border border-slate-700/60 hover:border-blue-500/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-200 group-hover:text-blue-400 transition-colors">
                      {idx + 1}. {city.city}
                    </span>
                    <span className="text-sm font-mono font-bold text-blue-400">{city.sharePercent}%</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{city.gccCount} Centers</span>
                    <span>{city.employeeFormatted} Talent</span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-1.5 h-1 w-full bg-slate-700/60 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500"
                      style={{ width: `${city.sharePercent * 2}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigateToIntel(undefined, 'cities')}
            className="mt-4 w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 hover:text-white rounded-xl transition-all border border-slate-700 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>View All City Ecosystems</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Dynamic India GCC Geospatial Intelligence Map */}
      <section className="space-y-3">
        <IndiaGccMap
          onSelectCompany={(companyId) => {
            if (onSelectCompanyFromMap) {
              onSelectCompanyFromMap(companyId);
            } else {
              onNavigateToIntel(companyId, 'companies');
            }
          }}
          onSelectCity={(city) => {
            onNavigateToIntel(city, 'companies');
          }}
        />
      </section>

      {/* Commercial Real Estate Intelligence (Colliers 2026 Report Section) */}
      {data.realEstateIntelligence && (
        <section className="bg-[#1a1f29] rounded-2xl border border-slate-800 p-6 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white uppercase text-sm tracking-wider">
                    Commercial Real Estate & Grade A Office Leasing
                  </h3>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-semibold px-2 py-0.5 rounded border border-emerald-500/20">
                    Colliers 2026 Benchmark
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  GCCs drive 46% of all Grade A office space absorption in India, with annual demand hitting 30–35 msf.
                </p>
              </div>
            </div>
            <span className="text-xs text-slate-400 shrink-0 font-medium">
              Source: {data.realEstateIntelligence.source}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Metric 1 */}
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Grade A Demand Share</p>
                <div className="text-2xl font-bold text-blue-400 mt-1">
                  {data.realEstateIntelligence.gradeADemandShare}
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  GCCs accounted for 16.6 msf out of 35.7 msf total Grade A office leasing across top 6 Indian metros in H1 2026.
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                <span>Annual Run Rate:</span>
                <span className="font-semibold text-slate-200">{data.realEstateIntelligence.projectedAnnualLeasing}</span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Flex Space Absorption</p>
                <div className="text-2xl font-bold text-emerald-400 mt-1">
                  {data.realEstateIntelligence.flexSpaceAdoption.yoyGrowth}
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {data.realEstateIntelligence.flexSpaceAdoption.flexVolumeMsf} leased by GCCs to support agile project deployments and Tier-2 satellite offices.
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                <span>Primary Driver:</span>
                <span className="font-semibold text-slate-200">Rapid 4-6 Wk Scaling</span>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">ESG & Green Buildings</p>
                <div className="text-2xl font-bold text-yellow-400 mt-1">
                  88%+ Leases
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Over 88% of all enterprise GCC leases are concentrated in LEED Platinum / Gold or IGBC green certified campuses.
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                <span>Key Metros:</span>
                <span className="font-semibold text-slate-200">Bengaluru & Hyderabad (48%)</span>
              </div>
            </div>
          </div>

          {/* Top Leasing Hubs & Sector Demand Breakdowns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                Top Leasing Hubs by GCC Share (H1 2026)
              </h4>
              <div className="space-y-2.5">
                {data.realEstateIntelligence.topLeasingHubs.slice(0, 5).map((hub, hIdx) => (
                  <div key={hIdx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-400">{hIdx + 1}.</span>
                      <span className="font-medium text-slate-200">{hub.city}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">{hub.volumeMsf}</span>
                      <span className="font-mono font-bold text-blue-400 w-10 text-right">{hub.sharePercent}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                Sector Office Space Demand Breakdown
              </h4>
              <div className="space-y-2.5">
                {data.realEstateIntelligence.sectorDemandBreakdown.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">{sec.sector}</span>
                      <span className="font-mono font-bold text-emerald-400">{sec.percent}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-700/60 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500"
                        style={{ width: `${sec.percent * 2}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* AI Processing Pipeline Footer Banner (Sleek Interface Style) */}
      <footer className="bg-[#1a1f29] border border-slate-800 rounded-2xl p-4 shadow-2xl">
        <div className="flex items-center justify-between mb-3 px-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              AI Processing Pipeline
            </span>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
              5/5 Stages Complete
            </span>
          </div>
          <button
            id="inspect-pipeline-btn"
            onClick={onOpenWorkflow}
            className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span>Inspect Live Pipeline Logs</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1">
          <div className="flex-1 min-w-[90px] h-12 bg-slate-800/50 rounded-lg flex items-center justify-center border border-blue-500/20">
            <div className="text-center">
              <p className="text-[10px] text-blue-400 font-bold tracking-wider">COLLECT</p>
              <p className="text-[9px] text-slate-400">100% Verified</p>
            </div>
          </div>

          <div className="w-3 h-px bg-slate-700 shrink-0"></div>

          <div className="flex-1 min-w-[90px] h-12 bg-slate-800/50 rounded-lg flex items-center justify-center border border-blue-500/20">
            <div className="text-center">
              <p className="text-[10px] text-blue-400 font-bold tracking-wider">CLEAN</p>
              <p className="text-[9px] text-slate-400">100% De-duped</p>
            </div>
          </div>

          <div className="w-3 h-px bg-slate-700 shrink-0"></div>

          <div className="flex-1 min-w-[90px] h-12 bg-slate-800/50 rounded-lg flex items-center justify-center border border-blue-500/20">
            <div className="text-center">
              <p className="text-[10px] text-blue-400 font-bold tracking-wider">VALIDATE</p>
              <p className="text-[9px] text-slate-400">98% Confidence</p>
            </div>
          </div>

          <div className="w-3 h-px bg-slate-700 shrink-0"></div>

          <div className="flex-1 min-w-[90px] h-12 bg-blue-600/20 rounded-lg flex items-center justify-center border border-blue-500/50">
            <div className="text-center">
              <p className="text-[10px] text-blue-300 font-bold uppercase tracking-wider">AI ANALYSIS</p>
              <p className="text-[9px] text-blue-400">Gemini 3.7 Flash</p>
            </div>
          </div>

          <div className="w-3 h-px bg-slate-700 shrink-0"></div>

          <div className="flex-1 min-w-[90px] h-12 bg-emerald-600/20 rounded-lg flex items-center justify-center border border-emerald-500/40">
            <div className="text-center">
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">INSIGHTS</p>
              <p className="text-[9px] text-emerald-300">Live Delivery</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Executive Strategic Insights Stream */}
      <section className="bg-[#1a1f29] rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <h3 className="font-bold text-white uppercase text-sm tracking-wider">
              Executive AI Insights & Strategic Briefing
            </h3>
          </div>
          <span className="text-xs text-slate-400">Updated August 2024</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.insights.map((insight) => {
            const isExpanded = expandedInsightId === insight.id;
            return (
              <div
                key={insight.id}
                className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 uppercase tracking-wider">
                      {insight.category}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-semibold">
                      {insight.confidence}% Confidence
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white leading-snug mb-2">
                    {insight.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {insight.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-slate-700 space-y-2 text-xs text-slate-300 animate-fadeIn">
                      <p className="leading-relaxed">{insight.detailedAnalysis}</p>
                      <div className="mt-2 space-y-1">
                        <p className="font-semibold text-blue-400 text-[11px]">Key Takeaways:</p>
                        {insight.strategicTakeaways.map((takeaway, tIdx) => (
                          <div key={tIdx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                            <span className="text-blue-400 font-bold">•</span>
                            <span>{takeaway}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">{insight.sources[0]}</span>
                  <button
                    onClick={() => setExpandedInsightId(isExpanded ? null : insight.id)}
                    className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
                  >
                    {isExpanded ? 'Show Less' : 'Read Full Analysis →'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
