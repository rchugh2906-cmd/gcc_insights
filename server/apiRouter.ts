import { handleGetDashboard, handleGetKpis, handleGetInsights, handleGetRealEstate } from './controllers/dashboardController';
import { handleGccDirectoryList, handleGetGccById, handleGccExportAll, handleGetGccLocations } from './controllers/gccController';
import { handleGetCompanies, handleGetCompanyById, handleCompareCompanies, handleGetCompanyNews } from './controllers/companyController';
import { handleGetCities, handleGetCityById } from './controllers/cityController';
import { handleGetNews } from './controllers/newsController';
import { handleGetSkills } from './controllers/skillsController';
import { handleCopilotQuery, handleRunWorkflowStep } from './controllers/aiController';
import { ALL_2117_GCCS } from './data/gcc2117Dataset';

export interface ApiResponse {
  status: number;
  data: any;
}

export async function handleApiRequest(
  path: string,
  method: string,
  body?: any,
  queryParams: Record<string, string> = {}
): Promise<ApiResponse> {
  const normalizedPath = path.replace(/\/$/, '');

  // 1. Health Check
  if (normalizedPath === '/api/health') {
    return {
      status: 200,
      data: {
        status: 'healthy',
        service: 'GCC ERA Enterprise Backend',
        totalGccs: ALL_2117_GCCS.length,
        version: '2026.1.0-Zinnov-Colliers-Report-Standard',
        timestamp: new Date().toISOString(),
      },
    };
  }

  // 2. Dashboard & Macro Metrics
  if (normalizedPath === '/api/dashboard') {
    return handleGetDashboard();
  }
  if (normalizedPath === '/api/kpis') {
    return handleGetKpis();
  }
  if (normalizedPath === '/api/insights') {
    return handleGetInsights();
  }
  if (normalizedPath === '/api/real-estate') {
    return handleGetRealEstate();
  }

  // 2.5. Real-Time India GCC Geospatial Locations Map API
  if (normalizedPath === '/api/gcc-locations') {
    return handleGetGccLocations(queryParams);
  }

  // 3. Complete 2,117 GCC Directory
  if (normalizedPath === '/api/gccs/export-all') {
    return handleGccExportAll();
  }
  if (normalizedPath === '/api/gccs') {
    return handleGccDirectoryList(queryParams);
  }
  if (normalizedPath.startsWith('/api/gccs/')) {
    const id = decodeURIComponent(normalizedPath.replace('/api/gccs/', ''));
    return handleGetGccById(id);
  }

  // 4. Company Profiles & Deep 8-Pillar Intelligence & News
  if (normalizedPath === '/api/companies/compare' && method === 'POST') {
    return handleCompareCompanies(body?.companyIds || []);
  }
  if (normalizedPath === '/api/companies') {
    return handleGetCompanies(queryParams);
  }
  if (normalizedPath.match(/^\/api\/companies\/[^/]+\/news$/)) {
    const parts = normalizedPath.split('/');
    const id = decodeURIComponent(parts[3]);
    return handleGetCompanyNews(id);
  }
  if (normalizedPath.startsWith('/api/companies/')) {
    const id = decodeURIComponent(normalizedPath.replace('/api/companies/', ''));
    return handleGetCompanyById(id);
  }

  // 5. City Intelligence
  if (normalizedPath === '/api/cities') {
    return handleGetCities(queryParams);
  }
  if (normalizedPath.startsWith('/api/cities/')) {
    const id = decodeURIComponent(normalizedPath.replace('/api/cities/', ''));
    return handleGetCityById(id);
  }

  // 6. News & Ecosystem Updates
  if (normalizedPath === '/api/news') {
    return handleGetNews(queryParams);
  }

  // 7. Skills & Hiring Intelligence
  if (normalizedPath === '/api/skills') {
    return handleGetSkills(queryParams);
  }

  // 8. AI Copilot & Real-Time Grounding
  if (normalizedPath === '/api/copilot' && method === 'POST') {
    return handleCopilotQuery(body);
  }

  // 9. AI Workflow Step Execution
  if (normalizedPath === '/api/workflow/run' && method === 'POST') {
    return handleRunWorkflowStep(body?.stepId || 'step-1');
  }

  // 404 Route Not Found
  return {
    status: 404,
    data: {
      success: false,
      error: `API Route '${method} ${path}' not found on backend. Available routes: /api/dashboard, /api/gccs, /api/companies, /api/cities, /api/news, /api/skills, /api/copilot, /api/workflow/run`,
    },
  };
}
