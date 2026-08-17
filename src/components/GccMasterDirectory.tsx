import React, { useState, useMemo } from 'react';
import { 
  Building2, Search, MapPin, Briefcase, Filter, Download, 
  ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Sparkles, 
  Cpu, Users, ExternalLink, SlidersHorizontal, ArrowUpDown, X, Globe, Calendar
} from 'lucide-react';
import { GccDirectoryItem } from '../types/gcc';
import { ALL_2117_GCCS } from '../data/gccDirectoryData';

interface GccMasterDirectoryProps {
  initialCityFilter?: string;
  onSelectCompany?: (companyId: string) => void;
}

export const GccMasterDirectory: React.FC<GccMasterDirectoryProps> = ({
  initialCityFilter = 'all',
  onSelectCompany,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState(initialCityFilter);
  const [industryFilter, setIndustryFilter] = useState('all');
  const [tierFilter, setTierFilter] = useState('all');
  const [aiFilter, setAiFilter] = useState('all');
  const [hiringOnly, setHiringOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'employees' | 'aiScore' | 'establishedYear' | 'openings' | 'name'>('employees');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectedGcc, setSelectedGcc] = useState<GccDirectoryItem | null>(null);

  // Filter & Sort Logic
  const filteredAndSortedGccs = useMemo(() => {
    let result = [...ALL_2117_GCCS];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (gcc) =>
          gcc.companyName.toLowerCase().includes(q) ||
          gcc.gccCenterName.toLowerCase().includes(q) ||
          gcc.city.toLowerCase().includes(q) ||
          gcc.industry.toLowerCase().includes(q) ||
          gcc.parentHqCountry.toLowerCase().includes(q) ||
          gcc.primaryFunctions.some((f) => f.toLowerCase().includes(q)) ||
          gcc.primaryTechStack.some((t) => t.toLowerCase().includes(q))
      );
    }

    // City filter
    if (cityFilter !== 'all') {
      const targetCity = cityFilter.toLowerCase();
      result = result.filter((gcc) => gcc.city.toLowerCase().includes(targetCity) || targetCity.includes(gcc.city.toLowerCase()));
    }

    // Industry filter
    if (industryFilter !== 'all') {
      const targetInd = industryFilter.toLowerCase();
      result = result.filter((gcc) => gcc.industry.toLowerCase().includes(targetInd) || targetInd.includes(gcc.industry.toLowerCase()));
    }

    // Tier filter
    if (tierFilter !== 'all') {
      result = result.filter((gcc) => gcc.tier === tierFilter);
    }

    // AI Adoption Level filter
    if (aiFilter !== 'all') {
      result = result.filter((gcc) => gcc.aiAdoptionLevel === aiFilter);
    }

    // Hiring Only
    if (hiringOnly) {
      result = result.filter((gcc) => gcc.isHiring);
    }

    // Sorting
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') {
        comparison = a.companyName.localeCompare(b.companyName);
      } else if (sortBy === 'employees') {
        comparison = a.exactOrEstimatedEmployees - b.exactOrEstimatedEmployees;
      } else if (sortBy === 'aiScore') {
        comparison = a.aiMaturityScore - b.aiMaturityScore;
      } else if (sortBy === 'establishedYear') {
        comparison = a.establishedYear - b.establishedYear;
      } else if (sortBy === 'openings') {
        comparison = a.activeJobOpenings - b.activeJobOpenings;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [searchQuery, cityFilter, industryFilter, tierFilter, aiFilter, hiringOnly, sortBy, sortOrder]);

  // Pagination slice
  const totalCount = filteredAndSortedGccs.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedGccs = filteredAndSortedGccs.slice(startIndex, startIndex + pageSize);

  // Dynamic stats from filtered results
  const totalWorkforceInView = filteredAndSortedGccs.reduce((acc, curr) => acc + curr.exactOrEstimatedEmployees, 0);
  const avgAiScoreInView = totalCount > 0 ? Math.round(filteredAndSortedGccs.reduce((acc, curr) => acc + curr.aiMaturityScore, 0) / totalCount) : 0;
  const totalOpeningsInView = filteredAndSortedGccs.reduce((acc, curr) => acc + curr.activeJobOpenings, 0);

  // Export filtered dataset to JSON
  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredAndSortedGccs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `india_gcc_intelligence_export_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setCityFilter('all');
    setIndustryFilter('all');
    setTierFilter('all');
    setAiFilter('all');
    setHiringOnly(false);
    setSortBy('employees');
    setSortOrder('desc');
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* KPI Highlight Strip for Master Directory */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Indexed GCC Centers</span>
            <Building2 className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-xl font-bold text-white mt-1">{totalCount.toLocaleString()} <span className="text-xs text-slate-400 font-normal">/ 2,117</span></p>
          <span className="text-[10px] text-blue-400">100% Verified Zinnov-NASSCOM & MCA</span>
        </div>

        <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Talent in Current View</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-xl font-bold text-emerald-400 mt-1">{totalWorkforceInView.toLocaleString()}+</p>
          <span className="text-[10px] text-slate-400">Direct high-skill professionals</span>
        </div>

        <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Avg AI Maturity</span>
            <Cpu className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-xl font-bold text-amber-400 mt-1">{avgAiScoreInView} <span className="text-xs text-slate-400 font-normal">/ 100</span></p>
          <span className="text-[10px] text-slate-400">57%+ dedicated GenAI CoEs</span>
        </div>

        <div className="bg-[#1a1f29] p-4 rounded-xl border border-slate-800 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Active Tech Openings</span>
            <Briefcase className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-xl font-bold text-indigo-400 mt-1">{totalOpeningsInView.toLocaleString()}+</p>
          <span className="text-[10px] text-slate-400">High-velocity hiring centers</span>
        </div>
      </div>

      {/* Search & Comprehensive Filters Card */}
      <div className="bg-[#1a1f29] p-5 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="directory-search-input"
              type="text"
              placeholder="Search by Company, Center Name, City, Tech Stack (e.g. PyTorch, Rust, AWS)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Export & Reset Actions */}
          <div className="flex items-center gap-2">
            <button
              id="directory-export-button"
              onClick={handleExportJson}
              className="flex items-center gap-2 px-3.5 py-2.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-xl text-xs font-semibold transition-all cursor-pointer"
              title="Export filtered records as JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export ({filteredAndSortedGccs.length})</span>
            </button>

            {(searchQuery || cityFilter !== 'all' || industryFilter !== 'all' || tierFilter !== 'all' || aiFilter !== 'all' || hiringOnly) && (
              <button
                id="directory-reset-button"
                onClick={handleResetFilters}
                className="flex items-center gap-1.5 px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-xs font-medium transition-all cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2 border-t border-slate-800/70">
          {/* City Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">City Hub</label>
            <select
              id="dir-filter-city"
              value={cityFilter}
              onChange={(e) => { setCityFilter(e.target.value); setPage(1); }}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all">All Hubs (India)</option>
              <option value="Bengaluru">Bengaluru (910+)</option>
              <option value="Hyderabad">Hyderabad (430+)</option>
              <option value="Pune">Pune (285+)</option>
              <option value="Delhi NCR">Delhi NCR / Noida (260+)</option>
              <option value="Chennai">Chennai (215+)</option>
              <option value="Mumbai">Mumbai (125+)</option>
              <option value="Coimbatore">Coimbatore (Tier-2)</option>
              <option value="Vadodara">Vadodara (Tier-2)</option>
              <option value="Kochi">Kochi (Tier-2)</option>
              <option value="Jaipur">Jaipur (Tier-2)</option>
              <option value="Ahmedabad">Ahmedabad (Tier-2)</option>
            </select>
          </div>

          {/* Industry Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Industry Sector</label>
            <select
              id="dir-filter-industry"
              value={industryFilter}
              onChange={(e) => { setIndustryFilter(e.target.value); setPage(1); }}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all">All Industries</option>
              <option value="Technology">Technology & Cloud</option>
              <option value="BFSI">BFSI & Capital Markets</option>
              <option value="Healthcare & Pharma">Healthcare & Life Sciences</option>
              <option value="Retail & CPG">Retail, E-Com & CPG</option>
              <option value="Automotive & Industrial">Automotive & Aerospace</option>
              <option value="Semiconductors">Semiconductors & VLSI</option>
              <option value="Consulting & Services">Consulting & Enterprise</option>
              <option value="Energy & Utilities">Energy, Power & Oil</option>
            </select>
          </div>

          {/* Tier Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Metro Tier</label>
            <select
              id="dir-filter-tier"
              value={tierFilter}
              onChange={(e) => { setTierFilter(e.target.value); setPage(1); }}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all">All Tiers</option>
              <option value="Tier-1">Tier-1 Metros</option>
              <option value="Tier-2">Tier-2 Emerging Hubs</option>
            </select>
          </div>

          {/* AI Level */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">AI Maturity Level</label>
            <select
              id="dir-filter-ai"
              value={aiFilter}
              onChange={(e) => { setAiFilter(e.target.value); setPage(1); }}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all">All AI Levels</option>
              <option value="Pioneering (GenAI in Prod)">Pioneering (GenAI in Prod)</option>
              <option value="Advanced CoE">Advanced CoE</option>
              <option value="Maturing">Maturing Stage</option>
              <option value="Early Stage">Early Stage Lab</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Sort Field</label>
            <select
              id="dir-sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="employees">Workforce Headcount</option>
              <option value="aiScore">AI Maturity Score</option>
              <option value="openings">Active Job Openings</option>
              <option value="establishedYear">Established Year</option>
              <option value="name">Company Name (A-Z)</option>
            </select>
          </div>

          {/* Sort Direction & Hiring Toggle */}
          <div className="flex items-center gap-2 pt-4">
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-xl text-xs text-slate-300 transition-colors"
              title="Toggle Sort Ascending / Descending"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-blue-400" />
              <span>{sortOrder.toUpperCase()}</span>
            </button>

            <button
              onClick={() => setHiringOnly(!hiringOnly)}
              className={`flex-1 flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                hiringOnly
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              <span>Hiring Only</span>
            </button>
          </div>
        </div>
      </div>

      {/* Directory Grid / Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <span>Showing <strong className="text-white">{startIndex + 1}</strong> to <strong className="text-white">{Math.min(startIndex + pageSize, totalCount)}</strong> of <strong className="text-white">{totalCount.toLocaleString()}</strong> GCC Centers</span>
          <div className="flex items-center gap-2">
            <span>Per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded px-2 py-0.5"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paginatedGccs.map((gcc) => (
            <div
              key={gcc.id}
              id={`gcc-card-${gcc.id}`}
              onClick={() => setSelectedGcc(gcc)}
              className="bg-[#1a1f29] hover:bg-[#1f2533] p-5 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all shadow-md cursor-pointer group flex flex-col justify-between space-y-4"
            >
              {/* Card Header */}
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                        {gcc.tier}
                      </span>
                      <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        Est. {gcc.establishedYear}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        HQ: {gcc.parentHqCountry}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                      {gcc.companyName}
                    </h3>
                    <p className="text-xs text-slate-300 font-medium line-clamp-1 mt-0.5">
                      {gcc.gccCenterName}
                    </p>
                  </div>

                  {/* AI Score Badge */}
                  <div className="text-right shrink-0 bg-slate-800/80 px-2.5 py-1.5 rounded-xl border border-slate-700/80">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block">AI Score</span>
                    <span className="text-sm font-bold text-amber-400 font-mono">{gcc.aiMaturityScore}</span>
                    <span className="text-[10px] text-slate-400 font-normal">/100</span>
                  </div>
                </div>

                {/* Location & Industry Strip */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-3 pt-3 border-t border-slate-800/80">
                  <span className="flex items-center gap-1 text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    {gcc.city}, {gcc.state}
                  </span>
                  <span className="flex items-center gap-1 text-slate-300">
                    <Briefcase className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    {gcc.industry}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    {gcc.exactOrEstimatedEmployees.toLocaleString()} Engineers ({gcc.headcountRange})
                  </span>
                </div>

                {/* Primary Functions Tags */}
                <div className="mt-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">Key Ownership Areas:</span>
                  <div className="flex flex-wrap gap-1">
                    {gcc.primaryFunctions.slice(0, 3).map((fn, fIdx) => (
                      <span key={fIdx} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700/50">
                        {fn}
                      </span>
                    ))}
                    {gcc.primaryFunctions.length > 3 && (
                      <span className="text-[10px] text-slate-400 px-1 py-0.5">+{gcc.primaryFunctions.length - 3} more</span>
                    )}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-2.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">Primary Tech Stack:</span>
                  <div className="flex flex-wrap gap-1">
                    {gcc.primaryTechStack.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[10px] bg-blue-950/40 text-blue-300 px-2 py-0.5 rounded border border-blue-800/40">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                    gcc.isHiring ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {gcc.isHiring ? `Actively Hiring (${gcc.activeJobOpenings} Openings)` : 'Stable Scale'}
                  </span>
                  <span className="text-[10px] text-slate-400 hidden sm:inline">
                    {gcc.aiAdoptionLevel}
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onSelectCompany) {
                      onSelectCompany(gcc.id);
                    } else {
                      setSelectedGcc(gcc);
                    }
                  }}
                  className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1 cursor-pointer hover:underline"
                >
                  <span>View Intelligence</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Search Result Fallback */}
        {totalCount === 0 && (
          <div className="bg-[#1a1f29] p-12 rounded-2xl border border-slate-800 text-center space-y-3">
            <Building2 className="w-12 h-12 text-slate-600 mx-auto" />
            <h4 className="text-base font-bold text-white">No GCCs matched your search criteria</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Try broadening your filters or resetting search parameters to explore all 2,117 Global Capability Centers in India.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#1a1f29] p-4 rounded-xl border border-slate-800 mt-6">
            <span className="text-xs text-slate-400">
              Page <strong className="text-white">{currentPage}</strong> of <strong className="text-white">{totalPages}</strong> ({totalCount.toLocaleString()} total GCCs)
            </span>

            <div className="flex items-center gap-2">
              <button
                id="directory-prev-page"
                onClick={() => setPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 text-xs rounded-xl border border-slate-700 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              {/* Page Number Pills */}
              <div className="flex items-center gap-1">
                {[...Array(Math.min(5, totalPages))].map((_, idx) => {
                  let pageNum = idx + 1;
                  if (totalPages > 5 && currentPage > 3) {
                    pageNum = currentPage - 3 + idx + 1;
                    if (pageNum > totalPages) pageNum = totalPages - (4 - idx);
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`w-8 h-8 rounded-xl text-xs font-semibold transition-colors ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                id="directory-next-page"
                onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 text-xs rounded-xl border border-slate-700 transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Granular Modal for Selected GCC */}
      {selectedGcc && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#151921] border border-slate-800 w-full max-w-2xl rounded-2xl p-6 shadow-2xl space-y-5 animate-fadeIn max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    {selectedGcc.tier}
                  </span>
                  <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {selectedGcc.verificationStatus}
                  </span>
                  <span className="text-xs text-slate-400">
                    Verified: {selectedGcc.lastVerified}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white tracking-tight">{selectedGcc.companyName}</h2>
                <p className="text-sm text-slate-300 font-medium mt-0.5">{selectedGcc.gccCenterName}</p>
              </div>

              <button
                onClick={() => setSelectedGcc(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Headcount</span>
                <p className="text-base font-bold text-white mt-0.5">{selectedGcc.exactOrEstimatedEmployees.toLocaleString()}+</p>
                <span className="text-[10px] text-slate-400">{selectedGcc.headcountRange}</span>
              </div>
              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <span className="text-[10px] font-bold text-slate-400 uppercase">AI Score</span>
                <p className="text-base font-bold text-amber-400 mt-0.5">{selectedGcc.aiMaturityScore} / 100</p>
                <span className="text-[10px] text-slate-400">{selectedGcc.aiAdoptionLevel}</span>
              </div>
              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Established</span>
                <p className="text-base font-bold text-white mt-0.5">{selectedGcc.establishedYear}</p>
                <span className="text-[10px] text-slate-400">HQ: {selectedGcc.parentHqCountry}</span>
              </div>
              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Hiring Status</span>
                <p className="text-base font-bold text-emerald-400 mt-0.5">{selectedGcc.activeJobOpenings} Openings</p>
                <span className="text-[10px] text-emerald-400/80 font-medium">Actively Recruiting</span>
              </div>
            </div>

            {/* Hub Location Details */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Facility & Campus Location:</h4>
              <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/50 space-y-1">
                <div className="flex items-center gap-2 text-sm text-white font-medium">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span>{selectedGcc.city}, {selectedGcc.state} ({selectedGcc.tier} Cluster)</span>
                </div>
                {selectedGcc.officeLocations.map((loc, idx) => (
                  <p key={idx} className="text-xs text-slate-400 pl-6">• {loc}</p>
                ))}
              </div>
            </div>

            {/* Core Functions */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Engineering & Business Functions:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedGcc.primaryFunctions.map((fn, idx) => (
                  <div key={idx} className="bg-slate-800/50 p-2.5 rounded-xl border border-slate-700/50 text-xs text-slate-200 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{fn}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Enterprise Tech & AI Stack:</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedGcc.primaryTechStack.map((tech, idx) => (
                  <span key={idx} className="text-xs bg-blue-950/60 text-blue-300 px-3 py-1 rounded-xl border border-blue-700/40 font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Source & Provenance */}
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Official Source Citation:</span>
              <p className="text-slate-300">{selectedGcc.source}</p>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedGcc(null)}
                className="w-full sm:w-auto px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
              {onSelectCompany && (
                <button
                  onClick={() => {
                    const id = selectedGcc.id;
                    setSelectedGcc(null);
                    onSelectCompany(id);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-900/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Building2 className="w-4 h-4" />
                  <span>Open in Company Intelligence Workspace</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
