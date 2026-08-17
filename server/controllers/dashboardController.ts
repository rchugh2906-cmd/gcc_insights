import { INITIAL_KPIS, WORKFLOW_STEPS, EXECUTIVE_INSIGHTS, COLLIERS_REAL_ESTATE_INTELLIGENCE } from '../data/macroDashboardData';
import { CITIES_DATA } from '../data/cityProfilesData';
import { COMPANIES_DATA } from '../data/companyProfilesData';
import { ALL_2117_GCCS } from '../data/gcc2117Dataset';

export async function handleGetDashboard() {
  return {
    status: 200,
    data: {
      success: true,
      lastUpdated: '2026 Official Report Benchmark / August 2026',
      totalVerifiedGccs: ALL_2117_GCCS.length,
      kpis: INITIAL_KPIS,
      cities: CITIES_DATA,
      companies: COMPANIES_DATA,
      workflowSteps: WORKFLOW_STEPS,
      executiveInsights: EXECUTIVE_INSIGHTS,
      colliersRealEstate: COLLIERS_REAL_ESTATE_INTELLIGENCE,
    },
  };
}

export async function handleGetKpis() {
  return {
    status: 200,
    data: {
      success: true,
      data: INITIAL_KPIS,
    },
  };
}

export async function handleGetInsights() {
  return {
    status: 200,
    data: {
      success: true,
      data: EXECUTIVE_INSIGHTS,
    },
  };
}

export async function handleGetRealEstate() {
  return {
    status: 200,
    data: {
      success: true,
      data: COLLIERS_REAL_ESTATE_INTELLIGENCE,
    },
  };
}
