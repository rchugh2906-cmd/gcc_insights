import { CITIES_DATA } from '../data/cityProfilesData';

export async function handleGetCities(queryParams: Record<string, string>) {
  let cities = [...CITIES_DATA];

  if (queryParams.tier && queryParams.tier !== 'all') {
    cities = cities.filter((c) => c.tier === queryParams.tier);
  }

  if (queryParams.search) {
    const q = queryParams.search.toLowerCase();
    cities = cities.filter(
      (c) =>
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.topSectors.some((s) => s.toLowerCase().includes(q))
    );
  }

  return {
    status: 200,
    data: {
      success: true,
      totalCities: cities.length,
      data: cities,
    },
  };
}

export async function handleGetCityById(id: string) {
  const city = CITIES_DATA.find((c) => c.id === id || c.id.toLowerCase() === id.toLowerCase() || c.city.toLowerCase() === id.toLowerCase());
  if (!city) {
    return {
      status: 404,
      data: {
        success: false,
        error: `City with ID '${id}' not found`,
      },
    };
  }
  return {
    status: 200,
    data: {
      success: true,
      data: city,
    },
  };
}
