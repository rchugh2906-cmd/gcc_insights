import { GCC_NEWS_DATA } from '../data/macroDashboardData';

export async function handleGetNews(queryParams: Record<string, string>) {
  let news = [...GCC_NEWS_DATA];

  if (queryParams.category && queryParams.category !== 'all') {
    news = news.filter((n) => n.category.toLowerCase() === queryParams.category.toLowerCase());
  }

  if (queryParams.city && queryParams.city !== 'all') {
    news = news.filter((n) => n.city.toLowerCase().includes(queryParams.city.toLowerCase()));
  }

  if (queryParams.search) {
    const q = queryParams.search.toLowerCase();
    news = news.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.company.toLowerCase().includes(q) ||
        (n.impactTag && n.impactTag.toLowerCase().includes(q))
    );
  }

  return {
    status: 200,
    data: {
      success: true,
      totalCount: news.length,
      data: news,
    },
  };
}
