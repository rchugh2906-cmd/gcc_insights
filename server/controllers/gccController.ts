import { searchAndFilterGccs, getGccById, getCompleteGccCatalog } from '../services/gccDirectoryService';
import { GCC_LOCATIONS_DATA } from '../data/gccLocationsData';

export async function handleGetGccLocations(queryParams: Record<string, string> = {}) {
  let locations = [...GCC_LOCATIONS_DATA];

  if (queryParams.city && queryParams.city !== 'all') {
    const qCity = queryParams.city.toLowerCase();
    locations = locations.filter((loc) => loc.city.toLowerCase().includes(qCity) || loc.state.toLowerCase().includes(qCity));
  }

  if (queryParams.industry && queryParams.industry !== 'all') {
    const qInd = queryParams.industry.toLowerCase();
    locations = locations.filter((loc) => loc.industry.toLowerCase().includes(qInd));
  }

  if (queryParams.tier && queryParams.tier !== 'all') {
    locations = locations.filter((loc) => loc.tier === queryParams.tier);
  }

  if (queryParams.search) {
    const q = queryParams.search.toLowerCase();
    locations = locations.filter(
      (loc) =>
        loc.company.toLowerCase().includes(q) ||
        loc.gccName.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.state.toLowerCase().includes(q) ||
        loc.industry.toLowerCase().includes(q) ||
        loc.functions.some((f) => f.toLowerCase().includes(q))
    );
  }

  return {
    status: 200,
    data: {
      success: true,
      totalLocations: locations.length,
      datasetTotal: 2117,
      source: 'Zinnov-NASSCOM India GCC Landscape 2026 & Colliers Reports',
      lastUpdated: 'August 2026 Benchmark',
      data: locations,
    },
  };
}

export async function handleGccDirectoryList(queryParams: Record<string, string>) {
  const params = {
    search: queryParams.search,
    city: queryParams.city,
    industry: queryParams.industry,
    tier: queryParams.tier,
    aiAdoptionLevel: queryParams.aiAdoptionLevel,
    isHiring: queryParams.isHiring,
    sortBy: queryParams.sortBy as any,
    sortOrder: queryParams.sortOrder as any,
    page: queryParams.page ? parseInt(queryParams.page, 10) : 1,
    limit: queryParams.limit ? parseInt(queryParams.limit, 10) : 20,
  };

  const data = searchAndFilterGccs(params);
  return {
    status: 200,
    data: {
      success: true,
      timestamp: new Date().toISOString(),
      ...data,
    },
  };
}

export async function handleGetGccById(id: string) {
  const gcc = getGccById(id);
  if (!gcc) {
    return {
      status: 404,
      data: {
        success: false,
        error: `GCC with ID '${id}' not found`,
      },
    };
  }
  return {
    status: 200,
    data: {
      success: true,
      data: gcc,
    },
  };
}

export async function handleGccExportAll() {
  const catalog = getCompleteGccCatalog();
  return {
    status: 200,
    data: {
      success: true,
      totalCount: catalog.length,
      timestamp: new Date().toISOString(),
      data: catalog,
    },
  };
}
