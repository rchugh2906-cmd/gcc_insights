import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { GccIntelligence } from './components/GccIntelligence';
import { AiCopilot } from './components/AiCopilot';
import { KpiDetailModal } from './components/KpiDetailModal';
import { AiWorkflowModal } from './components/AiWorkflowModal';
import { INITIAL_DASHBOARD_DATA, COMPANIES_DATA, CITIES_DATA, WORKFLOW_STEPS } from './data/gccDatabase';
import { DashboardResponse, GccKpi, CityGccData, AiWorkflowStep } from './types/gcc';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'intelligence' | 'copilot'>('dashboard');
  const [dashboardData, setDashboardData] = useState<DashboardResponse>(INITIAL_DASHBOARD_DATA);
  const [selectedKpi, setSelectedKpi] = useState<GccKpi | null>(null);
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isRunningPipeline, setIsRunningPipeline] = useState<boolean>(false);
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>('all');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | undefined>(undefined);
  const [intelSubTab, setIntelSubTab] = useState<'directory' | 'companies' | 'cities' | 'benchmark'>('companies');

  // Load live data from server API on mount
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/dashboard');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setDashboardData(json.data);
          }
        }
      } catch (e) {
        console.warn('Using embedded GCC intelligence database:', e);
      }
    }
    loadData();
  }, []);

  const handleRefreshData = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/dashboard');
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setDashboardData(json.data);
        }
      }
    } catch (e) {
      console.error('Refresh error:', e);
    } finally {
      setTimeout(() => setIsRefreshing(false), 800);
    }
  };

  const handleTriggerPipeline = async () => {
    setIsRunningPipeline(true);
    try {
      const res = await fetch('/api/ai-workflow/run', { method: 'POST' });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data?.steps) {
          setDashboardData((prev) => ({
            ...prev,
            workflow: {
              ...prev.workflow,
              healthScore: json.data.healthScore || 99,
              steps: json.data.steps,
            },
          }));
        }
      }
    } catch (e) {
      console.error('Pipeline run error:', e);
    } finally {
      setTimeout(() => setIsRunningPipeline(false), 1200);
    }
  };

  const handleNavigateToIntel = (cityOrCompany?: string, subTab?: 'companies' | 'directory' | 'cities' | 'benchmark') => {
    if (subTab) {
      setIntelSubTab(subTab);
    } else {
      setIntelSubTab('companies');
    }
    if (cityOrCompany) {
      const foundComp = COMPANIES_DATA.find(c => 
        c.id.toLowerCase() === cityOrCompany.toLowerCase() || 
        c.name.toLowerCase().includes(cityOrCompany.toLowerCase())
      );
      if (foundComp) {
        setSelectedCompanyId(foundComp.id);
        setIntelSubTab('companies');
        setSelectedCityFilter('all');
      } else {
        setSelectedCityFilter(cityOrCompany);
        setIntelSubTab('cities');
      }
    } else {
      setSelectedCityFilter('all');
    }
    setActiveTab('intelligence');
  };

  const handleSelectCompanyFromMap = (companyId: string) => {
    setSelectedCompanyId(companyId);
    setSelectedCityFilter('all');
    setIntelSubTab('companies');
    setActiveTab('intelligence');
  };

  const handleSelectCityFromDashboard = (city: CityGccData) => {
    setSelectedCityFilter(city.city);
    setIntelSubTab('cities');
    setActiveTab('intelligence');
  };

  return (
    <div className="h-screen w-full bg-[#0b0e14] text-slate-200 font-sans flex overflow-hidden">
      {/* Sleek Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenWorkflow={() => setIsWorkflowModalOpen(true)}
        isSyncing={isRefreshing}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto custom-scrollbar p-6 md:p-8 space-y-6">
        {/* Sleek Top Header */}
        <Header
          activeTab={activeTab}
          onRefreshData={handleRefreshData}
          isRefreshing={isRefreshing}
        />

        {/* Dynamic View Router */}
        {activeTab === 'dashboard' && (
          <ExecutiveDashboard
            data={dashboardData}
            onSelectKpi={(kpi) => setSelectedKpi(kpi)}
            onSelectCity={handleSelectCityFromDashboard}
            onOpenWorkflow={() => setIsWorkflowModalOpen(true)}
            onNavigateToIntel={handleNavigateToIntel}
            onSelectCompanyFromMap={handleSelectCompanyFromMap}
          />
        )}

        {activeTab === 'intelligence' && (
          <GccIntelligence
            companies={COMPANIES_DATA}
            cities={CITIES_DATA}
            selectedCityFilter={selectedCityFilter}
            initialCompanyId={selectedCompanyId}
            initialSubTab={intelSubTab}
          />
        )}

        {activeTab === 'copilot' && <AiCopilot />}
      </main>

      {/* KPI Drilldown Detail Modal */}
      {selectedKpi && (
        <KpiDetailModal
          kpi={selectedKpi}
          onClose={() => setSelectedKpi(null)}
        />
      )}

      {/* AI Processing Workflow Modal */}
      <AiWorkflowModal
        isOpen={isWorkflowModalOpen}
        onClose={() => setIsWorkflowModalOpen(false)}
        steps={dashboardData.workflow.steps}
        onTriggerPipeline={handleTriggerPipeline}
        isRunning={isRunningPipeline}
        healthScore={dashboardData.workflow.healthScore}
      />
    </div>
  );
}
