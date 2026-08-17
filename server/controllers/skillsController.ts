import { GCC_SKILLS_DATA } from '../data/macroDashboardData';

export async function handleGetSkills(queryParams: Record<string, string>) {
  let skills = [...GCC_SKILLS_DATA];

  if (queryParams.domain && queryParams.domain !== 'all') {
    skills = skills.filter((s) => s.category.toLowerCase().includes(queryParams.domain.toLowerCase()));
  }

  if (queryParams.search) {
    const q = queryParams.search.toLowerCase();
    skills = skills.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.topHiringCompanies.some((g) => g.toLowerCase().includes(q)) ||
        s.relatedTechnologies.some((t) => t.toLowerCase().includes(q))
    );
  }

  return {
    status: 200,
    data: {
      success: true,
      totalCount: skills.length,
      data: skills,
    },
  };
}
