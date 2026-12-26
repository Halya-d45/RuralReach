import api, { USE_MOCK_DATA } from './api';
import { SAMPLE_SCHEMES, SCHEME_CATEGORIES } from '../data/mockData';
import { getSavedSchemeById } from './offlineStorage';

/**
 * Scheme Service — isolated API boundary for Government Schemes.
 * Ready for Member 2's backend endpoints:
 *   GET /schemes?search=&category=
 *   GET /schemes/:id
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function getSchemeCategories() {
  return SCHEME_CATEGORIES;
}

export async function fetchSchemes({ search = '', category = 'all' } = {}) {
  if (!USE_MOCK_DATA) {
    const response = await api.get('/schemes', {
      params: {
        ...(search ? { search } : {}),
        ...(category && category !== 'all' ? { category } : {}),
      },
    });
    return response.data;
  }

  await delay(180);
  const query = search.trim().toLowerCase();

  return SAMPLE_SCHEMES.filter((scheme) => {
    const matchesCategory = category === 'all' || scheme.category === category;
    if (!matchesCategory) return false;
    if (!query) return true;

    const haystack = [
      scheme.title.en,
      scheme.title.te,
      scheme.shortDescription.en,
      scheme.shortDescription.te,
      scheme.category,
      scheme.eligibleCategoriesLabel.en,
      scheme.eligibleCategoriesLabel.te,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export async function fetchSchemeById(id) {
  if (!USE_MOCK_DATA) {
    try {
      const response = await api.get(`/schemes/${id}`);
      return response.data;
    } catch (err) {
      // Fallback to offline saved snapshot when network fails
      const offlineCopy = await getSavedSchemeById(id);
      if (offlineCopy) return { ...offlineCopy, _fromOfflineCache: true };
      throw err;
    }
  }

  await delay(120);
  const found = SAMPLE_SCHEMES.find((item) => item.id === id);
  if (found) return found;

  // Also check offline saved schemes in case of renamed/cached records
  const cached = await getSavedSchemeById(id);
  return cached ? { ...cached, _fromOfflineCache: true } : null;
}

