import { COMPANIES_DATA } from '../data/companyProfilesData';

export async function handleGetCompanies(queryParams: Record<string, string>) {
  let companies = [...COMPANIES_DATA];

  if (queryParams.industry && queryParams.industry !== 'all') {
    companies = companies.filter((c) => c.industry.toLowerCase().includes(queryParams.industry.toLowerCase()));
  }

  if (queryParams.search) {
    const q = queryParams.search.toLowerCase();
    companies = companies.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.parentCompany.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.indiaLocations.some((loc) => loc.city.toLowerCase().includes(q))
    );
  }

  return {
    status: 200,
    data: {
      success: true,
      totalCount: companies.length,
      data: companies,
    },
  };
}

export async function handleGetCompanyById(id: string) {
  const company = COMPANIES_DATA.find((c) => c.id === id || c.id.toLowerCase() === id.toLowerCase());
  if (!company) {
    return {
      status: 404,
      data: {
        success: false,
        error: `Company with ID '${id}' not found`,
      },
    };
  }
  return {
    status: 200,
    data: {
      success: true,
      data: company,
    },
  };
}

export async function handleGetCompanyNews(id: string) {
  const company = COMPANIES_DATA.find((c) => c.id === id || c.id.toLowerCase() === id.toLowerCase());
  if (!company) {
    return {
      status: 404,
      data: {
        success: false,
        error: `Company with ID '${id}' not found`,
      },
    };
  }
  return {
    status: 200,
    data: {
      success: true,
      company: company.name,
      totalNews: company.latestIntelligence.length,
      data: company.latestIntelligence,
    },
  };
}

export async function handleCompareCompanies(companyIds: string[]) {
  if (!companyIds || !companyIds.length) {
    return {
      status: 400,
      data: {
        success: false,
        error: 'Please provide at least one company ID to compare',
      },
    };
  }

  const selected = COMPANIES_DATA.filter((c) => companyIds.includes(c.id));
  return {
    status: 200,
    data: {
      success: true,
      count: selected.length,
      data: selected,
    },
  };
}
