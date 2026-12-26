/*
 * IndexedDB helper for RuralReach offline data storage.
 * Stores:
 *  - saved_schemes: full scheme snapshots so details work completely offline
 *  - downloaded_resources: educational PDF blobs + metadata
 *  - saved_notices: bookmarked community announcements
 *  - recent_schemes: recently viewed scheme references
 *  - meta: sync timestamps and preferences
 */

const DB_NAME = 'ruralreach_offline_db';
const DB_VERSION = 1;

const STORES = {
  SCHEMES: 'saved_schemes',
  RESOURCES: 'downloaded_resources',
  NOTICES: 'saved_notices',
  RECENT: 'recent_schemes',
  META: 'meta',
};

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORES.SCHEMES)) {
        db.createObjectStore(STORES.SCHEMES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.RESOURCES)) {
        db.createObjectStore(STORES.RESOURCES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.NOTICES)) {
        db.createObjectStore(STORES.NOTICES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.RECENT)) {
        db.createObjectStore(STORES.RECENT, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.META)) {
        db.createObjectStore(STORES.META, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB.'));
  });
}

async function runTransaction(storeName, mode, callback) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    let result;

    try {
      const req = callback(store);
      if (req && 'onsuccess' in req) {
        req.onsuccess = () => {
          result = req.result;
        };
        req.onerror = () => reject(req.error);
      }
    } catch (err) {
      reject(err);
      return;
    }

    tx.oncomplete = () => {
      db.close();
      resolve(result);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

// LocalStorage fallback helper when IndexedDB is unavailable
function readFallback(key, defaultValue) {
  try {
    const raw = localStorage.getItem(`rr_fb_${key}`);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function writeFallback(key, value) {
  try {
    localStorage.setItem(`rr_fb_${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export async function getAllSavedSchemes() {
  try {
    const items = await runTransaction(STORES.SCHEMES, 'readonly', (s) => s.getAll());
    return (items || []).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  } catch {
    return readFallback(STORES.SCHEMES, []);
  }
}

export async function saveSchemeOffline(scheme) {
  const record = { ...scheme, savedAt: Date.now() };
  try {
    await runTransaction(STORES.SCHEMES, 'readwrite', (s) => s.put(record));
  } catch {
    const list = readFallback(STORES.SCHEMES, []).filter((i) => i.id !== scheme.id);
    writeFallback(STORES.SCHEMES, [record, ...list]);
  }
  return record;
}

export async function removeSavedScheme(id) {
  try {
    await runTransaction(STORES.SCHEMES, 'readwrite', (s) => s.delete(id));
  } catch {
    const list = readFallback(STORES.SCHEMES, []).filter((i) => i.id !== id);
    writeFallback(STORES.SCHEMES, list);
  }
}

export async function getSavedSchemeById(id) {
  try {
    return await runTransaction(STORES.SCHEMES, 'readonly', (s) => s.get(id));
  } catch {
    return readFallback(STORES.SCHEMES, []).find((i) => i.id === id) || null;
  }
}

export async function getAllDownloadedResources() {
  try {
    const items = await runTransaction(STORES.RESOURCES, 'readonly', (s) => s.getAll());
    return (items || []).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  } catch {
    return readFallback(STORES.RESOURCES, []);
  }
}

export async function getDownloadedResourceById(id) {
  try {
    return await runTransaction(STORES.RESOURCES, 'readonly', (s) => s.get(id));
  } catch {
    return readFallback(STORES.RESOURCES, []).find((i) => i.id === id) || null;
  }
}

export async function saveResourceOffline(resource, blob) {
  const record = {
    ...resource,
    blob,
    savedAt: Date.now(),
    mimeType: blob?.type || 'application/pdf',
  };
  await runTransaction(STORES.RESOURCES, 'readwrite', (s) => s.put(record));
  return record;
}

export async function removeDownloadedResource(id) {
  try {
    await runTransaction(STORES.RESOURCES, 'readwrite', (s) => s.delete(id));
  } catch {
    const list = readFallback(STORES.RESOURCES, []).filter((i) => i.id !== id);
    writeFallback(STORES.RESOURCES, list);
  }
}

export async function getAllSavedNotices() {
  try {
    const items = await runTransaction(STORES.NOTICES, 'readonly', (s) => s.getAll());
    return (items || []).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  } catch {
    return readFallback(STORES.NOTICES, []);
  }
}

export async function saveNoticeOffline(notice) {
  const record = { ...notice, savedAt: Date.now() };
  try {
    await runTransaction(STORES.NOTICES, 'readwrite', (s) => s.put(record));
  } catch {
    const list = readFallback(STORES.NOTICES, []).filter((i) => i.id !== notice.id);
    writeFallback(STORES.NOTICES, [record, ...list]);
  }
  return record;
}

export async function removeSavedNotice(id) {
  try {
    await runTransaction(STORES.NOTICES, 'readwrite', (s) => s.delete(id));
  } catch {
    const list = readFallback(STORES.NOTICES, []).filter((i) => i.id !== id);
    writeFallback(STORES.NOTICES, list);
  }
}

export async function getRecentSchemes() {
  try {
    const items = await runTransaction(STORES.RECENT, 'readonly', (s) => s.getAll());
    return (items || []).sort((a, b) => (b.viewedAt || 0) - (a.viewedAt || 0)).slice(0, 5);
  } catch {
    return readFallback(STORES.RECENT, []).slice(0, 5);
  }
}

export async function recordRecentScheme(scheme) {
  const summary = {
    id: scheme.id,
    title: scheme.title,
    category: scheme.category,
    shortDescription: scheme.shortDescription,
    viewedAt: Date.now(),
  };
  try {
    await runTransaction(STORES.RECENT, 'readwrite', (s) => s.put(summary));
  } catch {
    const list = readFallback(STORES.RECENT, []).filter((i) => i.id !== scheme.id);
    writeFallback(STORES.RECENT, [summary, ...list].slice(0, 5));
  }
}

export async function getMeta(key) {
  try {
    const row = await runTransaction(STORES.META, 'readonly', (s) => s.get(key));
    return row ? row.value : null;
  } catch {
    return readFallback(`meta_${key}`, null);
  }
}

export async function setMeta(key, value) {
  try {
    await runTransaction(STORES.META, 'readwrite', (s) => s.put({ key, value }));
  } catch {
    writeFallback(`meta_${key}`, value);
  }
}

export async function clearAllOfflineData() {
  const db = await openDatabase();
  const names = [STORES.SCHEMES, STORES.RESOURCES, STORES.NOTICES, STORES.RECENT, STORES.META];
  await Promise.all(
    names.map(
      (name) =>
        new Promise((resolve, reject) => {
          const tx = db.transaction(name, 'readwrite');
          const req = tx.objectStore(name).clear();
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        })
    )
  );
  db.close();
}

