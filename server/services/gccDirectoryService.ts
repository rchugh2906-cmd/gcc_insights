import { GccDirectoryItem } from '../../src/types/gcc';
import { ALL_2117_GCCS } from '../data/gcc2117Dataset';

export interface GccQueryParams {
  search?: string;
  city?: string;
  industry?: string;
  tier?: string;
  aiAdoptionLevel?: string;
  isHiring?: string;
  sortBy?: 'name' | 'employees' | 'aiScore' | 'establishedYear' | 'openings';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface GccDirectoryResponse {
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
  items: GccDirectoryItem[];
  aggregates: {
    totalWorkforce: number;
    avgAiScore: number;
    hiringGccsCount: number;
    tier1Count: number;
    tier2Count: number;
    cityDistribution: { city: string; count: number; workforce: number }[];
    industryDistribution: { industry: string; count: number; workforce: number }[];
  };
}

export function searchAndFilterGccs(params: GccQueryParams): GccDirectoryResponse {
  const {
    search,
    city,
    industry,
    tier,
    aiAdoptionLevel,
    isHiring,
    sortBy = 'employees',
    sortOrder = 'desc',
    page = 1,
    limit = 20,
  } = params;

  let filtered = [...ALL_2117_GCCS];

  // 1. Full-text search
  if (search && search.trim()) {
    const q = search.toLowerCase().trim();
    filtered = filtered.filter(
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

  // 2. City Filter
  if (city && city !== 'All Cities' && city !== 'all') {
    const targetCity = city.toLowerCase();
    filtered = filtered.filter((gcc) => gcc.city.toLowerCase().includes(targetCity) || targetCity.includes(gcc.city.toLowerCase()));
  }

  // 3. Industry Filter
  if (industry && industry !== 'All Industries' && industry !== 'all') {
    const targetInd = industry.toLowerCase();
    filtered = filtered.filter((gcc) => gcc.industry.toLowerCase().includes(targetInd) || targetInd.includes(gcc.industry.toLowerCase()));
  }

  // 4. Tier Filter
  if (tier && tier !== 'All Tiers' && tier !== 'all') {
    filtered = filtered.filter((gcc) => gcc.tier === tier);
  }

  // 5. AI Adoption Level
  if (aiAdoptionLevel && aiAdoptionLevel !== 'All Levels' && aiAdoptionLevel !== 'all') {
    filtered = filtered.filter((gcc) => gcc.aiAdoptionLevel === aiAdoptionLevel);
  }

  // 6. Is Hiring
  if (isHiring !== undefined && isHiring !== 'all') {
    const hiringBool = isHiring === 'true' || isHiring === '1';
    filtered = filtered.filter((gcc) => gcc.isHiring === hiringBool);
  }

  // Calculate dynamic aggregates from filtered data
  const totalWorkforce = filtered.reduce((acc, curr) => acc + curr.exactOrEstimatedEmployees, 0);
  const avgAiScore = filtered.length > 0 ? Math.round(filtered.reduce((acc, curr) => acc + curr.aiMaturityScore, 0) / filtered.length) : 0;
  const hiringGccsCount = filtered.filter((g) => g.isHiring).length;
  const tier1Count = filtered.filter((g) => g.tier === 'Tier-1').length;
  const tier2Count = filtered.filter((g) => g.tier === 'Tier-2').length;

  const cityMap = new Map<string, { count: number; workforce: number }>();
  const industryMap = new Map<string, { count: number; workforce: number }>();

  filtered.forEach((g) => {
    const cVal = cityMap.get(g.city) || { count: 0, workforce: 0 };
    cVal.count += 1;
    cVal.workforce += g.exactOrEstimatedEmployees;
    cityMap.set(g.city, cVal);

    const iVal = industryMap.get(g.industry) || { count: 0, workforce: 0 };
    iVal.count += 1;
    iVal.workforce += g.exactOrEstimatedEmployees;
    industryMap.set(g.industry, iVal);
  });

  const cityDistribution = Array.from(cityMap.entries())
    .map(([c, data]) => ({ city: c, count: data.count, workforce: data.workforce }))
    .sort((a, b) => b.count - a.count);

  const industryDistribution = Array.from(industryMap.entries())
    .map(([ind, data]) => ({ industry: ind, count: data.count, workforce: data.workforce }))
    .sort((a, b) => b.count - a.count);

  // Sorting
  filtered.sort((a, b) => {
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

  // Pagination
  const totalCount = filtered.length;
  const pageNum = Math.max(1, Number(page) || 1);
  const pageSize = Math.max(1, Math.min(2500, Number(limit) || 20));
  const totalPages = Math.ceil(totalCount / pageSize);
  const startIndex = (pageNum - 1) * pageSize;
  const items = filtered.slice(startIndex, startIndex + pageSize);

  return {
    totalCount,
    page: pageNum,
    limit: pageSize,
    totalPages,
    items,
    aggregates: {
      totalWorkforce,
      avgAiScore,
      hiringGccsCount,
      tier1Count,
      tier2Count,
      cityDistribution,
      industryDistribution,
    },
  };
}

export function getGccById(id: string): GccDirectoryItem | undefined {
  return ALL_2117_GCCS.find((g) => g.id === id || g.id.toLowerCase() === id.toLowerCase());
}

export function getCompleteGccCatalog(): GccDirectoryItem[] {
  return ALL_2117_GCCS;
}
