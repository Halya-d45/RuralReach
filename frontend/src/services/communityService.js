import api, { USE_MOCK_DATA } from './api';
import { COMMUNITY_CATEGORIES, SAMPLE_ANNOUNCEMENTS } from '../data/mockData';

/**
 * Community Information Service — isolated API boundary.
 * Backend Integration Point (Member 2):
 *   GET /community/announcements?search=&category=
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function getCommunityCategories() {
  return COMMUNITY_CATEGORIES;
}

export async function fetchAnnouncements({ search = '', category = 'all' } = {}) {
  if (!USE_MOCK_DATA) {
    const response = await api.get('/community/announcements', {
      params: {
        ...(search ? { search } : {}),
        ...(category !== 'all' ? { category } : {}),
      },
    });
    return response.data;
  }

  await delay(150);
  const query = search.trim().toLowerCase();

  return SAMPLE_ANNOUNCEMENTS.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!query) return true;

    const haystack = [
      item.title.en,
      item.title.te,
      item.summary.en,
      item.summary.te,
      item.area.en,
      item.area.te,
      item.category,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

