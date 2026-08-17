import React, { useState, useEffect, useMemo } from 'react';
import { 
  Building2, Search, MapPin, Briefcase, DollarSign, Brain, 
  TrendingUp, ShieldCheck, CheckCircle2, ChevronRight, Filter, 
  SlidersHorizontal, Sparkles, ExternalLink, Scale, Award, Code, Globe2, Calendar, Users, Database, ArrowRight, Layers, BarChart2,
  Clock, Code2, Cloud, Layout, ShieldAlert, CheckSquare, Target, HelpCircle, FileText, ChevronDown, ChevronUp, Zap
} from 'lucide-react';
import { CompanyGccProfile, CityGccData, DepartmentHiringPipeline } from '../types/gcc';
import { GccMasterDirectory } from './GccMasterDirectory';
import { resolveCompanyProfile, getAllAvailableCompanyProfiles } from '../services/gccProfileResolver';

interface GccIntelligenceProps {
  companies: CompanyGccProfile[];
  cities: CityGccData[];
  selectedCityFilter?: string;
  initialCompanyId?: string;
  initialSubTab?: 'directory' | 'companies' | 'cities' | 'benchmark';
}

export const GccIntelligence: React.FC<GccIntelligenceProps> = ({
  companies: initialCompanies,
  cities,
  selectedCityFilter = 'all',
  initialCompanyId,
  initialSubTab = 'companies',
}) => {
  // Navigation sub-tabs
  const [subTab, setSubTab] = useState<'directory' | 'companies' | 'cities' | 'benchmark'>(initialSubTab);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState(selectedCityFilter);

  // Selected company profile for deep dive (defaults to initialCompanyId or microsoft)
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(initialCompanyId || 'microsoft');
  const [companyProfileTab, setCompanyProfileTab] = useState<'overview' | 'workforce' | 'hiring' | 'pipelines' | 'skills' | 'ai' | 'expansion' | 'intelligence' | 'benchmark'>('overview');
  
  // Selected department tab inside hiring pipelines
  const [selectedDeptId, setSelectedDeptId] = useState<string>('dept-engineering');
  const [expandedStageIndex, setExpandedStageIndex] = useState<number | null>(0);

  // Benchmarking selection (2 or 3 companies)
  const [benchmarkCompanyA, setBenchmarkCompanyA] = useState<string>('microsoft');
  const [benchmarkCompanyB, setBenchmarkCompanyB] = useState<string>('google');
  const [benchmarkCompanyC, setBenchmarkCompanyC] = useState<string>('jpmorgan');

  // React to prop changes
  useEffect(() => {
    if (initialCompanyId) {
      setSelectedCompanyId(initialCompanyId);
      setSubTab('companies');
    }
  }, [initialCompanyId]);

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  useEffect(() => {
    if (selectedCityFilter && selectedCityFilter !== 'all') {
      setCityFilter(selectedCityFilter);
    }
  }, [selectedCityFilter]);

  // Dynamically resolve the active company from ANY of the 2,117 GCC master dataset
  const activeCompany = useMemo(() => {
    return resolveCompanyProfile(selectedCompanyId);
  }, [selectedCompanyId]);

  // Combine curated companies with available profiles
  const baseCompaniesList = useMemo(() => {
    const list = getAllAvailableCompanyProfiles();
    // Ensure active company is in the list if it's dynamically resolved
    if (!list.some(c => c.id === activeCompany.id)) {
      return [activeCompany, ...list];
    }
    return list;
  }, [activeCompany]);

  // Filter companies for the left-hand selector
  const filteredCompanies = useMemo(() => {
    return baseCompaniesList.filter((comp) => {
      const matchesSearch = comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.parentCompany.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.functions.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
        comp.hiringIntelligence.topInDemandSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesIndustry = industryFilter === 'all' || comp.industry.toLowerCase() === industryFilter.toLowerCase();
      const matchesCity = cityFilter === 'all' || comp.indiaLocations.some((loc) => loc.city.toLowerCase().includes(cityFilter.toLowerCase()));

      return matchesSearch && matchesIndustry && matchesCity;
    });
  }, [baseCompaniesList, searchQuery, industryFilter, cityFilter]);

  const compA = useMemo(() => resolveCompanyProfile(benchmarkCompanyA), [benchmarkCompanyA]);
  const compB = useMemo(() => resolveCompanyProfile(benchmarkCompanyB), [benchmarkCompanyB]);
  const compC = useMemo(() => resolveCompanyProfile(benchmarkCompanyC), [benchmarkCompanyC]);

  const handleSelectCompanyFromDirectory = (companyId: string) => {
    setSelectedCompanyId(companyId);
    setSubTab('companies');
  };

  // Active department hiring pipeline
  const activeDeptPipeline: DepartmentHiringPipeline | undefined = useMemo(() => {
    const pipelines = activeCompany.departmentHiringPipelines || [];
    return pipelines.find(p => p.departmentId === selectedDeptId) || pipelines[0];
  }, [activeCompany, selectedDeptId]);

  const getDeptIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-4 h-4 text-blue-400" />;
      case 'Brain': return <Brain className="w-4 h-4 text-purple-400" />;
      case 'Cloud': return <Cloud className="w-4 h-4 text-cyan-400" />;
      case 'Layout': return <Layout className="w-4 h-4 text-amber-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-4 h-4 text-emerald-400" />;
      case 'Briefcase': return <Briefcase className="w-4 h-4 text-indigo-400" />;
      default: return <Briefcase className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Sub-navigation & Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#1a1f29] p-4 rounded-2xl border border-slate-800 shadow-xl">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="intel-subtab-companies"
            onClick={() => setSubTab('companies')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'companies'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Company Intelligence Workspace</span>
          </button>

          <button
            id="intel-subtab-directory"
            onClick={() => setSubTab('directory')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'directory'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Database className="w-4 h-4 text-blue-300" />
            <span>2,117 GCC Master Directory</span>
          </button>

          <button
            id="intel-subtab-cities"
            onClick={() => setSubTab('cities')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'cities'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>City Ecosystems</span>
          </button>

          <button
            id="intel-subtab-benchmark"
            onClick={() => setSubTab('benchmark')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'benchmark'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Cross-GCC Benchmarking</span>
          </button>
        </div>

        {/* Global Filter Bar */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative min-w-[200px] flex-1 md:flex-initial">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="intel-search-input"
              type="text"
              placeholder="Search GCC, skill, parent..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-800/70 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Industry Filter */}
          <select
            id="intel-industry-select"
            value={industryFilter}
            onChange={(e) => setIndustryFilter(e.target.value)}
            className="bg-slate-800/70 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="all">All Industries</option>
            <option value="Technology">Technology & Software</option>
            <option value="BFSI">BFSI & Capital Markets</option>
            <option value="Retail & CPG">Retail & CPG</option>
            <option value="Healthcare & Pharma">Healthcare & Pharma</option>
            <option value="Automotive & Industrial">Automotive & Aerospace</option>
            <option value="Semiconductors">Semiconductors</option>
            <option value="Consulting & Services">Consulting & Enterprise</option>
          </select>

          {/* City Filter */}
          <select
            id="intel-city-select"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="bg-slate-800/70 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="all">All Hubs (India)</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Pune">Pune</option>
            <option value="Delhi NCR">Delhi NCR / Noida / Gurugram</option>
            <option value="Chennai">Chennai</option>
            <option value="Mumbai">Mumbai</option>
          </select>
        </div>
      </div>

      {/* VIEW 0: 2,117 GCC MASTER DIRECTORY */}
      {subTab === 'directory' && (
        <GccMasterDirectory
          initialCityFilter={selectedCityFilter}
          onSelectCompany={handleSelectCompanyFromDirectory}
        />
      )}

      {/* VIEW 1: COMPANY INTELLIGENCE SPLIT-PANE WORKSPACE */}
      {subTab === 'companies' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Pane: Company Selector (4 Cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {filteredCompanies.length} Verified GCC Profiles
              </span>
              <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Latest Available Data
              </span>
            </div>

            <div className="space-y-2.5 max-h-[780px] overflow-y-auto pr-1 custom-scrollbar">
              {filteredCompanies.map((company) => {
                const isSelected = company.id === selectedCompanyId;
                return (
                  <div
                    key={company.id}
                    id={`company-item-${company.id}`}
                    onClick={() => setSelectedCompanyId(company.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1e2533] border-blue-500/60 shadow-lg shadow-blue-950/20 ring-1 ring-blue-500/30'
                        : 'bg-[#1a1f29] border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-xs shrink-0 shadow-md"
                          style={{ backgroundColor: company.logoBg }}
                        >
                          {company.logoText}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white tracking-tight">{company.name}</h4>
                          <p className="text-xs text-slate-400">{company.parentCompany} • {company.industry}</p>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-blue-400 translate-x-1' : 'text-slate-600'}`} />
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-2.5">
                      <span className="flex items-center gap-1 text-slate-300">
                        <Users className="w-3.5 h-3.5 text-blue-400" />
                        {company.totalGccEmployeesIndia.toLocaleString()} Talent
                      </span>
                      <span className="text-blue-400 font-mono text-[11px]">
                        {company.indiaLocations.length} Hubs ({company.indiaLocations.map(l => l.city).join(', ')})
                      </span>
                    </div>

                    {/* Quick skill pills */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {company.hiringIntelligence.topInDemandSkills.slice(0, 3).map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}

              {filteredCompanies.length === 0 && (
                <div className="p-8 text-center bg-slate-800/30 rounded-xl border border-slate-800 text-xs text-slate-400">
                  No company profiles match current search/filters.
                </div>
              )}
            </div>
          </div>

          {/* Right Pane: 8-Pillar Granular Intelligence Profile (8 Cols) */}
          <div className="lg:col-span-8 bg-[#1a1f29] rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col space-y-6">
            {/* Active Company Hero Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div className="flex items-center space-x-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-base shadow-xl shrink-0"
                  style={{ backgroundColor: activeCompany.logoBg }}
                >
                  {activeCompany.logoText}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                      Est. {activeCompany.indiaPresenceYear} (India)
                    </span>
                    <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {activeCompany.provenance.confidenceScore}% Verified
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white tracking-tight mt-1">{activeCompany.name}</h2>
                  <p className="text-xs text-slate-400">
                    Parent: {activeCompany.parentCompany} • HQ: {activeCompany.hq} • {activeCompany.industry}
                  </p>
                </div>
              </div>

              <div className="text-right sm:text-right bg-slate-800/50 p-3 rounded-xl border border-slate-700/60 shrink-0">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">India Headcount</span>
                <p className="text-xl font-bold text-white">{activeCompany.totalGccEmployeesIndia.toLocaleString()}+</p>
                <span className="text-[10px] text-emerald-400 font-medium">+{activeCompany.hiringIntelligence.hiringGrowthYoY}% YoY Growth</span>
              </div>
            </div>

            {/* Profile Navigation Tabs (9 Pillars including Department Pipelines) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-800 text-xs custom-scrollbar">
              <button
                id="profile-tab-overview"
                onClick={() => setCompanyProfileTab('overview')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  companyProfileTab === 'overview' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                1. Overview & Footprint
              </button>
              <button
                id="profile-tab-workforce"
                onClick={() => setCompanyProfileTab('workforce')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  companyProfileTab === 'workforce' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                2. Workforce & Experience
              </button>
              <button
                id="profile-tab-hiring"
                onClick={() => setCompanyProfileTab('hiring')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  companyProfileTab === 'hiring' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                3. Hiring & Compensation
              </button>
              <button
                id="profile-tab-pipelines"
                onClick={() => setCompanyProfileTab('pipelines')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  companyProfileTab === 'pipelines' ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30' : 'text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20'
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                <span>4. Department Hiring Pipelines</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono font-bold">
                  {activeCompany.departmentHiringPipelines?.length || 6} Depts
                </span>
              </button>
              <button
                id="profile-tab-skills"
                onClick={() => setCompanyProfileTab('skills')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  companyProfileTab === 'skills' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                5. Skills & Tech Stack
              </button>
              <button
                id="profile-tab-ai"
                onClick={() => setCompanyProfileTab('ai')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  companyProfileTab === 'ai' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                6. AI Adoption ({activeCompany.aiAdoption.aiMaturityScore}%)
              </button>
              <button
                id="profile-tab-expansion"
                onClick={() => setCompanyProfileTab('expansion')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  companyProfileTab === 'expansion' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                7. Expansion & Capex
              </button>
              <button
                id="profile-tab-intelligence"
                onClick={() => setCompanyProfileTab('intelligence')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  companyProfileTab === 'intelligence' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                8. Latest Intelligence ({activeCompany.latestIntelligence.length})
              </button>
              <button
                id="profile-tab-benchmark"
                onClick={() => setCompanyProfileTab('benchmark')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  companyProfileTab === 'benchmark' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                9. Peer Compare
              </button>
            </div>

            {/* TAB CONTENT 1: OVERVIEW & FOOTPRINT */}
            {companyProfileTab === 'overview' && (
              <div className="space-y-5 animate-fadeIn">
                {/* Core Functions */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Primary Global Mandates & Functions
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeCompany.functions.map((fn, idx) => (
                      <div key={idx} className="p-3 bg-slate-800/40 rounded-xl border border-slate-700/60 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span className="text-xs font-medium text-slate-200">{fn}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footprint & Locations */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    India Center Footprint & Hub Distribution
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeCompany.indiaLocations.map((loc, idx) => (
                      <div key={idx} className="p-3.5 bg-slate-800/40 rounded-xl border border-slate-700/60 flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <p className="text-xs font-bold text-white">{loc.city}</p>
                              {loc.isPrimaryHub && (
                                <span className="text-[9px] bg-blue-500/20 text-blue-300 px-1.5 py-0.2 rounded font-semibold">Primary Hub</span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400">{loc.state} • {loc.functions?.slice(0, 2).join(', ')}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold font-mono text-emerald-400">
                          {(loc.headcount || 0).toLocaleString()} Talent
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Leadership & Certifications */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700/60">
                    <h5 className="text-xs font-bold uppercase text-slate-400 mb-1">India Center Leadership</h5>
                    <p className="text-sm font-bold text-white">{activeCompany.name} Executive Leadership</p>
                    <p className="text-xs text-slate-400 mt-1">Managing Director & Country Head (India Center of Excellence)</p>
                  </div>

                  <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700/60">
                    <h5 className="text-xs font-bold uppercase text-slate-400 mb-1">Campus Certifications</h5>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      <span className="text-[11px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/20">
                        LEED Platinum
                      </span>
                      <span className="text-[11px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/20">
                        ISO 27001 (Cyber)
                      </span>
                      <span className="text-[11px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/20">
                        SOC 2 Type II
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: WORKFORCE & EXPERIENCE */}
            {companyProfileTab === 'workforce' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 text-center">
                    <p className="text-xs text-slate-400 uppercase font-semibold">Total Headcount</p>
                    <p className="text-2xl font-bold text-white mt-1">{activeCompany.totalGccEmployeesIndia.toLocaleString()}</p>
                  </div>
                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 text-center">
                    <p className="text-xs text-slate-400 uppercase font-semibold">Engineering %</p>
                    <p className="text-2xl font-bold text-blue-400 mt-1">{activeCompany.workforceStats.engineeringPercent}%</p>
                  </div>
                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 text-center">
                    <p className="text-xs text-slate-400 uppercase font-semibold">AI/ML Specialists</p>
                    <p className="text-2xl font-bold text-yellow-400 mt-1">{activeCompany.workforceStats.aiMlPercent}%</p>
                  </div>
                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 text-center">
                    <p className="text-xs text-slate-400 uppercase font-semibold">Annual Attrition</p>
                    <p className="text-2xl font-bold text-emerald-400 mt-1">{activeCompany.workforceStats.attritionRate}%</p>
                  </div>
                </div>

                {/* Experience Tier Breakdown */}
                <div className="bg-slate-800/40 p-5 rounded-xl border border-slate-700/60 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Experience Tier Distribution
                  </h4>
                  
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300">Senior Leadership & Architects (9+ yrs)</span>
                        <span className="font-bold text-white">{activeCompany.workforceStats.experienceDistribution.senior}%</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${activeCompany.workforceStats.experienceDistribution.senior}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300">Mid-Level Engineers (4-8 yrs)</span>
                        <span className="font-bold text-white">{activeCompany.workforceStats.experienceDistribution.mid}%</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500" style={{ width: `${activeCompany.workforceStats.experienceDistribution.mid}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300">Junior & Campus Associates (0-3 yrs)</span>
                        <span className="font-bold text-white">{activeCompany.workforceStats.experienceDistribution.junior}%</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${activeCompany.workforceStats.experienceDistribution.junior}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: HIRING & COMPENSATION */}
            {companyProfileTab === 'hiring' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                    <p className="text-xs text-slate-400 uppercase font-semibold">Active Openings</p>
                    <p className="text-2xl font-bold text-white mt-1">{activeCompany.hiringIntelligence.activeOpenings}</p>
                    <span className="text-xs text-emerald-400 font-medium">+{activeCompany.hiringIntelligence.hiringGrowthYoY}% YoY</span>
                  </div>

                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                    <p className="text-xs text-slate-400 uppercase font-semibold">Workplace Policy</p>
                    <p className="text-sm font-bold text-blue-400 mt-2">{activeCompany.hiringIntelligence.remotePolicy}</p>
                  </div>

                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                    <p className="text-xs text-slate-400 uppercase font-semibold">Hiring Hubs</p>
                    <p className="text-xs font-semibold text-slate-200 mt-2">{activeCompany.hiringIntelligence.hiringLocations.join(', ')}</p>
                  </div>
                </div>

                {/* Salary Bands */}
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                    Compensation Bands (Verified CTC Benchmark)
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                      <span className="text-[11px] text-slate-400">Entry (0-3 yrs)</span>
                      <p className="text-sm font-bold text-white mt-0.5">{activeCompany.hiringIntelligence.averageSalaryRangeLpa.entry}</p>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                      <span className="text-[11px] text-slate-400">Mid (4-8 yrs)</span>
                      <p className="text-sm font-bold text-blue-400 mt-0.5">{activeCompany.hiringIntelligence.averageSalaryRangeLpa.mid}</p>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                      <span className="text-[11px] text-slate-400">Lead / Principal (9+ yrs)</span>
                      <p className="text-sm font-bold text-emerald-400 mt-0.5">{activeCompany.hiringIntelligence.averageSalaryRangeLpa.lead}</p>
                    </div>
                  </div>
                </div>

                {/* Direct link to Department Pipelines */}
                <div className="bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/50 p-4 rounded-xl border border-blue-800/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-emerald-400" />
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                        Explore Department-by-Department Hiring Workflows
                      </h4>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      View end-to-end recruitment stages, live technical assessments, evaluation rubrics, and salary tiers for all {activeCompany.departmentHiringPipelines?.length || 6} departments.
                    </p>
                  </div>
                  <button
                    onClick={() => setCompanyProfileTab('pipelines')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors shadow-md shadow-blue-950/40 cursor-pointer"
                  >
                    <span>View Department Pipelines</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* TAB CONTENT: DEPARTMENT HIRING PIPELINES */}
            {companyProfileTab === 'pipelines' && (
              <div className="space-y-6 animate-fadeIn">
                {/* Department Selector Header */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                        <Target className="w-4 h-4 text-blue-400" />
                        <span>Department Hiring Processes & Evaluation Rubrics</span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Multi-stage technical screening, interview stages, evaluation weights, and compensation bands for {activeCompany.name}.
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                      {activeCompany.totalGccEmployeesIndia.toLocaleString()}+ Talent Base
                    </span>
                  </div>

                  {/* Department Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                    {(activeCompany.departmentHiringPipelines || []).map((dept) => {
                      const isSelected = dept.departmentId === (activeDeptPipeline?.departmentId || 'dept-engineering');
                      return (
                        <button
                          key={dept.departmentId}
                          onClick={() => {
                            setSelectedDeptId(dept.departmentId);
                            setExpandedStageIndex(0);
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'bg-blue-600/20 border-blue-500/80 text-white ring-1 ring-blue-500/40 shadow-lg shadow-blue-950/30'
                              : 'bg-slate-800/40 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            {getDeptIcon(dept.iconName)}
                            <span className="text-[10px] font-bold font-mono text-blue-300">
                              {dept.headcountSharePercent}%
                            </span>
                          </div>
                          <span className="text-xs font-bold line-clamp-1 leading-tight">{dept.departmentName}</span>
                          <span className="text-[10px] text-emerald-400 font-medium mt-1">
                            {dept.activeOpenings} Active Roles
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeDeptPipeline && (
                  <div className="space-y-5 animate-fadeIn">
                    {/* Active Department Overview Card */}
                    <div className="bg-[#151921] p-5 rounded-2xl border border-slate-800 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                            {getDeptIcon(activeDeptPipeline.iconName)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-base font-bold text-white">{activeDeptPipeline.departmentName}</h3>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                activeDeptPipeline.hiringDifficulty === 'Very High' 
                                  ? 'bg-rose-500/10 text-rose-300 border border-rose-500/20' 
                                  : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                              }`}>
                                {activeDeptPipeline.hiringDifficulty} Bar
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {activeCompany.name} • {activeDeptPipeline.headcountSharePercent}% of Total GCC Headcount
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="bg-slate-800/60 px-3 py-2 rounded-xl border border-slate-700/60 text-center">
                            <span className="text-[10px] font-bold text-slate-400 uppercase block">Time-to-Hire</span>
                            <span className="text-sm font-bold font-mono text-white">{activeDeptPipeline.timeToHireDays} Days</span>
                          </div>
                          <div className="bg-slate-800/60 px-3 py-2 rounded-xl border border-slate-700/60 text-center">
                            <span className="text-[10px] font-bold text-slate-400 uppercase block">Active Requisitions</span>
                            <span className="text-sm font-bold font-mono text-emerald-400">{activeDeptPipeline.activeOpenings} Positions</span>
                          </div>
                        </div>
                      </div>

                      {/* Target Roles in Priority Demand */}
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">
                          Priority Target Roles in this Department:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {activeDeptPipeline.priorityRoles.map((role, rIdx) => (
                            <span
                              key={rIdx}
                              className="text-xs bg-slate-800/80 text-slate-200 px-3 py-1.5 rounded-xl border border-slate-700 flex items-center gap-1.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                              <span>{role}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Step-by-Step Hiring Stages Pipeline */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-blue-400" />
                          <span>End-to-End Recruitment Stages ({activeDeptPipeline.stages.length} Rounds)</span>
                        </h4>
                        <span className="text-[11px] text-slate-400">Click any stage to expand details</span>
                      </div>

                      <div className="space-y-2.5">
                        {activeDeptPipeline.stages.map((stage, sIdx) => {
                          const isExpanded = expandedStageIndex === sIdx;
                          return (
                            <div
                              key={sIdx}
                              className={`rounded-xl border transition-all ${
                                isExpanded
                                  ? 'bg-[#151921] border-blue-500/60 shadow-lg shadow-blue-950/20 ring-1 ring-blue-500/30'
                                  : 'bg-slate-800/30 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                              }`}
                            >
                              <div
                                onClick={() => setExpandedStageIndex(isExpanded ? null : sIdx)}
                                className="p-3.5 flex items-center justify-between cursor-pointer select-none"
                              >
                                <div className="flex items-center space-x-3">
                                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                                    isExpanded ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 border border-slate-700'
                                  }`}>
                                    {stage.stageNumber}
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-bold text-white">{stage.stageName}</h5>
                                    <p className="text-[11px] text-slate-400">{stage.format} • <span className="text-blue-400 font-medium">ETA: {stage.duration}</span></p>
                                  </div>
                                </div>
                                {isExpanded ? (
                                  <ChevronUp className="w-4 h-4 text-blue-400" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 text-slate-500" />
                                )}
                              </div>

                              {isExpanded && (
                                <div className="px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-3 text-xs animate-fadeIn">
                                  <p className="text-slate-300 leading-relaxed">{stage.description}</p>
                                  
                                  <div>
                                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                                      Core Focus & Evaluation Areas:
                                    </span>
                                    <div className="flex flex-wrap gap-1.5">
                                      {stage.focusAreas.map((fa, fIdx) => (
                                        <span
                                          key={fIdx}
                                          className="text-[11px] bg-blue-950/50 text-blue-300 px-2.5 py-1 rounded-lg border border-blue-800/40"
                                        >
                                          {fa}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Department-Specific Compensation Benchmarks */}
                    <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-emerald-400" />
                          <span>{activeDeptPipeline.departmentName} Compensation CTC Bands</span>
                        </h4>
                        <span className="text-[10px] text-slate-400">Radford/Aon 75th Percentile GCC Benchmark</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Junior (0-3 yrs)</span>
                          <p className="text-sm font-bold font-mono text-white mt-1">{activeDeptPipeline.compensationBandsLpa.junior}</p>
                          <span className="text-[10px] text-slate-500">Base + Joining Grant</span>
                        </div>
                        <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Mid-Level (4-8 yrs)</span>
                          <p className="text-sm font-bold font-mono text-blue-400 mt-1">{activeDeptPipeline.compensationBandsLpa.mid}</p>
                          <span className="text-[10px] text-slate-500">Fixed + 15% Variable</span>
                        </div>
                        <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Senior (9-12 yrs)</span>
                          <p className="text-sm font-bold font-mono text-emerald-400 mt-1">{activeDeptPipeline.compensationBandsLpa.senior}</p>
                          <span className="text-[10px] text-slate-500">Fixed + RSUs + Bonus</span>
                        </div>
                        <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Principal / Director</span>
                          <p className="text-sm font-bold font-mono text-amber-400 mt-1">{activeDeptPipeline.compensationBandsLpa.leadOrPrincipal}</p>
                          <span className="text-[10px] text-slate-500">LTI + Global Stock Grants</span>
                        </div>
                      </div>
                    </div>

                    {/* Evaluation Rubric Breakdown */}
                    <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-400" />
                        <span>Candidate Assessment & Evaluation Rubric</span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeDeptPipeline.evaluationRubric.map((rubric, rIdx) => (
                          <div key={rIdx} className="bg-slate-900/70 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <h5 className="text-xs font-bold text-white">{rubric.criterion}</h5>
                              <span className="text-xs font-bold font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                                {rubric.weightPercent}% Weight
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 leading-relaxed">{rubric.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sample Interview Questions */}
                    <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-purple-400" />
                        <span>Real Sample Interview Questions ({activeDeptPipeline.departmentName})</span>
                      </h4>

                      <div className="space-y-2">
                        {activeDeptPipeline.sampleInterviewQuestions.map((q, qIdx) => (
                          <div key={qIdx} className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 flex items-start gap-2.5">
                            <span className="text-xs font-bold font-mono text-purple-400 shrink-0">Q{qIdx + 1}:</span>
                            <span className="text-xs text-slate-200 leading-relaxed font-sans">{q}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT 5: SKILLS & TECH STACK */}
            {companyProfileTab === 'skills' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeCompany.skillsAndTech.map((cat, idx) => (
                    <div key={idx} className="p-4 bg-slate-800/40 rounded-xl border border-slate-700/60 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">{cat.category}</h4>
                        <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-semibold">
                          {cat.adoptionLevel}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cat.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-xs bg-slate-900 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB CONTENT 5: AI ADOPTION */}
            {companyProfileTab === 'ai' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="bg-gradient-to-r from-blue-950/40 to-slate-900/60 p-5 rounded-xl border border-blue-900/50 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase text-blue-400">AI Maturity Score</span>
                    <h3 className="text-2xl font-bold text-white mt-0.5">{activeCompany.aiAdoption.aiMaturityScore} / 100</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {activeCompany.aiAdoption.aiTalentCount.toLocaleString()} Dedicated AI/ML Engineers in India
                    </p>
                  </div>
                  <Sparkles className="w-8 h-8 text-blue-400" />
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Key Generative AI & Innovation Initiatives
                  </h4>
                  <div className="space-y-2">
                    {activeCompany.aiAdoption.genAiInitiatives.map((init, idx) => (
                      <div key={idx} className="p-3 bg-slate-800/40 rounded-xl border border-slate-700/60 flex items-start gap-2.5">
                        <Sparkles className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-200">{init}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Internal AI Tooling Suites
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeCompany.aiAdoption.internalAiTools.map((tool, idx) => (
                      <span key={idx} className="text-xs bg-slate-800 text-blue-300 px-3 py-1.5 rounded-lg border border-slate-700 font-mono">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 6: EXPANSION & CAPEX */}
            {companyProfileTab === 'expansion' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Committed Capex</span>
                    <p className="text-xl font-bold text-white mt-0.5">${activeCompany.expansionAndInvestment.capexCommittedMlnUsd} Million USD</p>
                  </div>
                  <TrendingUp className="w-6 h-6 text-emerald-400" />
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Expansion Milestones & Timeline
                  </h4>
                  <div className="space-y-3">
                    {activeCompany.expansionAndInvestment.timeline.map((item, idx) => (
                      <div key={idx} className="p-3.5 bg-slate-800/30 rounded-xl border border-slate-700/50 flex items-start gap-3">
                        <div className="w-12 text-center py-1 bg-blue-600/20 border border-blue-500/30 rounded text-xs font-bold text-blue-400 shrink-0">
                          {item.year}
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-white">{item.title}</h5>
                          <p className="text-xs text-slate-400 mt-0.5">{item.description}</p>
                          <span className="text-[10px] text-blue-400 font-mono mt-1 block">📍 {item.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 7: LATEST INTELLIGENCE */}
            {companyProfileTab === 'intelligence' && (
              <div className="space-y-4 animate-fadeIn">
                {activeCompany.latestIntelligence.map((intel, idx) => (
                  <div key={idx} className="p-4 bg-slate-800/40 rounded-xl border border-slate-700/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                        {intel.category}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {intel.date}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white">{intel.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{intel.summary}</p>
                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Source: {intel.source}</span>
                      {intel.sourceUrl && (
                        <a href={intel.sourceUrl} target="_blank" rel="noreferrer" className="text-blue-400 flex items-center gap-1 hover:underline">
                          <span>View Reference</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB CONTENT 8: BENCHMARK PEER COMPARE */}
            {companyProfileTab === 'benchmark' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Compare {activeCompany.name} Against Sector Peer</h4>
                    <p className="text-xs text-slate-400">Direct head-to-head metrics comparison</p>
                  </div>
                  <select
                    value={benchmarkCompanyB}
                    onChange={(e) => setBenchmarkCompanyB(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white"
                  >
                    {baseCompaniesList.filter(c => c.id !== activeCompany.id).map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                        <th className="py-2.5 px-3 bg-slate-800/40">Metric</th>
                        <th className="py-2.5 px-3 font-bold text-blue-400 bg-slate-800/60">{activeCompany.name}</th>
                        <th className="py-2.5 px-3 font-bold text-emerald-400 bg-slate-800/60">{compB.name}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-slate-400">Total India Headcount</td>
                        <td className="py-2.5 px-3 font-bold text-white">{activeCompany.totalGccEmployeesIndia.toLocaleString()}+</td>
                        <td className="py-2.5 px-3 font-bold text-white">{compB.totalGccEmployeesIndia.toLocaleString()}+</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-slate-400">AI Readiness Score</td>
                        <td className="py-2.5 px-3 font-bold text-blue-400">{activeCompany.aiAdoption.aiMaturityScore} / 100</td>
                        <td className="py-2.5 px-3 font-bold text-emerald-400">{compB.aiAdoption.aiMaturityScore} / 100</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-slate-400">Mid-Level Salary Band</td>
                        <td className="py-2.5 px-3 font-mono text-emerald-400">{activeCompany.hiringIntelligence.averageSalaryRangeLpa.mid}</td>
                        <td className="py-2.5 px-3 font-mono text-emerald-400">{compB.hiringIntelligence.averageSalaryRangeLpa.mid}</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-slate-400">Committed Capex</td>
                        <td className="py-2.5 px-3 font-bold text-white">${activeCompany.expansionAndInvestment.capexCommittedMlnUsd}M USD</td>
                        <td className="py-2.5 px-3 font-bold text-white">${compB.expansionAndInvestment.capexCommittedMlnUsd}M USD</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-slate-400">Primary Hub Cities</td>
                        <td className="py-2.5 px-3">{activeCompany.indiaLocations.map(l => l.city).join(', ')}</td>
                        <td className="py-2.5 px-3">{compB.indiaLocations.map(l => l.city).join(', ')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Provenance Footer */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Verified via {activeCompany.provenance.sources.join(', ')}
              </span>
              <span>Last Verified: {activeCompany.provenance.lastVerified}</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: CITY ECOSYSTEMS */}
      {subTab === 'cities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {cities.map((city) => (
            <div
              key={city.id}
              className="bg-[#1a1f29] rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col justify-between space-y-4 hover:border-blue-500/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20">
                    {city.tier}
                  </span>
                  <span className="text-lg font-bold text-white font-mono">{city.sharePercent}% Share</span>
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">{city.city}</h3>
                <p className="text-xs text-slate-400">{city.state}</p>

                <div className="grid grid-cols-2 gap-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/60 my-4">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold">Active GCCs</span>
                    <p className="text-base font-bold text-white">{city.gccCount}+</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold">Workforce</span>
                    <p className="text-base font-bold text-emerald-400">{city.employeeFormatted}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold">AI Talent Pool</span>
                    <p className="text-base font-bold text-blue-400">{city.aiTalentPool.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold">YoY Growth</span>
                    <p className="text-base font-bold text-amber-400">+{city.growthRate}%</p>
                  </div>
                </div>

                <div>
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Top Sectors</h5>
                  <div className="flex flex-wrap gap-1">
                    {city.topSectors.map((sector, sIdx) => (
                      <span key={sIdx} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3">
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Prominent Hubs</h5>
                  <p className="text-xs text-slate-300 leading-relaxed">{city.prominentGccs.join(', ')}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Cost Advantage: {city.costAdvantageIndex}/100</span>
                <button
                  onClick={() => {
                    setCityFilter(city.city);
                    setSubTab('companies');
                  }}
                  className="text-blue-400 font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Explore {city.city} GCCs</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 3: CROSS-GCC BENCHMARKING */}
      {subTab === 'benchmark' && (
        <div className="bg-[#1a1f29] rounded-2xl border border-slate-800 p-6 shadow-xl space-y-6 animate-fadeIn">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Interactive Cross-GCC Benchmarking Matrix</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Side-by-side comparison of talent scale, AI maturity, compensation tiers, and footprint.
            </p>
          </div>

          {/* Company Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-slate-400 font-semibold mb-1 block">Company A</label>
              <select
                value={benchmarkCompanyA}
                onChange={(e) => setBenchmarkCompanyA(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {baseCompaniesList.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold mb-1 block">Company B</label>
              <select
                value={benchmarkCompanyB}
                onChange={(e) => setBenchmarkCompanyB(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {baseCompaniesList.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold mb-1 block">Company C</label>
              <select
                value={benchmarkCompanyC}
                onChange={(e) => setBenchmarkCompanyC(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {baseCompaniesList.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4 bg-slate-800/40">Metric Dimension</th>
                  <th className="py-3 px-4 font-bold text-white bg-slate-800/60">{compA.name}</th>
                  <th className="py-3 px-4 font-bold text-white bg-slate-800/60">{compB.name}</th>
                  <th className="py-3 px-4 font-bold text-white bg-slate-800/60">{compC.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Total India Headcount</td>
                  <td className="py-3 px-4 font-bold text-white">{compA.totalGccEmployeesIndia.toLocaleString()}+</td>
                  <td className="py-3 px-4 font-bold text-white">{compB.totalGccEmployeesIndia.toLocaleString()}+</td>
                  <td className="py-3 px-4 font-bold text-white">{compC.totalGccEmployeesIndia.toLocaleString()}+</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">AI Readiness Score</td>
                  <td className="py-3 px-4 font-bold text-blue-400">{compA.aiAdoption.aiMaturityScore} / 100</td>
                  <td className="py-3 px-4 font-bold text-blue-400">{compB.aiAdoption.aiMaturityScore} / 100</td>
                  <td className="py-3 px-4 font-bold text-blue-400">{compC.aiAdoption.aiMaturityScore} / 100</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Primary Hub Cities</td>
                  <td className="py-3 px-4">{compA.indiaLocations.map((l) => l.city).join(', ')}</td>
                  <td className="py-3 px-4">{compB.indiaLocations.map((l) => l.city).join(', ')}</td>
                  <td className="py-3 px-4">{compC.indiaLocations.map((l) => l.city).join(', ')}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Mid-Level Salary Band</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">{compA.hiringIntelligence.averageSalaryRangeLpa.mid}</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">{compB.hiringIntelligence.averageSalaryRangeLpa.mid}</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">{compC.hiringIntelligence.averageSalaryRangeLpa.mid}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Lead / Principal Band</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">{compA.hiringIntelligence.averageSalaryRangeLpa.lead}</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">{compB.hiringIntelligence.averageSalaryRangeLpa.lead}</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">{compC.hiringIntelligence.averageSalaryRangeLpa.lead}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Remote / Hybrid Model</td>
                  <td className="py-3 px-4">{compA.hiringIntelligence.remotePolicy}</td>
                  <td className="py-3 px-4">{compB.hiringIntelligence.remotePolicy}</td>
                  <td className="py-3 px-4">{compC.hiringIntelligence.remotePolicy}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Committed Capex</td>
                  <td className="py-3 px-4 font-bold text-white">${compA.expansionAndInvestment.capexCommittedMlnUsd}M USD</td>
                  <td className="py-3 px-4 font-bold text-white">${compB.expansionAndInvestment.capexCommittedMlnUsd}M USD</td>
                  <td className="py-3 px-4 font-bold text-white">${compC.expansionAndInvestment.capexCommittedMlnUsd}M USD</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
