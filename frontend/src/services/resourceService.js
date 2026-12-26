import api, { USE_MOCK_DATA } from './api';
import { RESOURCE_CATEGORIES, SAMPLE_RESOURCES } from '../data/mockData';

/**
 * Educational Resource Service — isolated API boundary.
 * Backend Integration Point (Member 2):
 *   GET /resources?search=&category=&language=
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function getResourceCategories() {
  return RESOURCE_CATEGORIES;
}

export async function fetchResources({ search = '', category = 'all', language = 'all' } = {}) {
  if (!USE_MOCK_DATA) {
    const response = await api.get('/resources', {
      params: {
        ...(search ? { search } : {}),
        ...(category !== 'all' ? { category } : {}),
        ...(language !== 'all' ? { language } : {}),
      },
    });
    return response.data;
  }

  await delay(150);
  const query = search.trim().toLowerCase();

  return SAMPLE_RESOURCES.filter((res) => {
    const matchesCategory = category === 'all' || res.category === category;
    const matchesLanguage =
      language === 'all' || res.language.toLowerCase().includes(language.toLowerCase());
    if (!matchesCategory || !matchesLanguage) return false;
    if (!query) return true;

    const haystack = [
      res.title.en,
      res.title.te,
      res.description.en,
      res.description.te,
      res.category,
      res.language,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

/**
 * Downloads the resource binary (PDF) so it can be persisted inside IndexedDB.
 */
export async function downloadResourceBlob(resource) {
  const response = await fetch(resource.fileUrl);
  if (!response.ok) {
    throw new Error(`Unable to fetch resource (${response.status}).`);
  }
  return response.blob();
}

