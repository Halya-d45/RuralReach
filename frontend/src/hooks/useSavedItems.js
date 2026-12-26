import { useCallback, useEffect, useState } from 'react';
import {
  clearAllOfflineData,
  getAllDownloadedResources,
  getAllSavedNotices,
  getAllSavedSchemes,
  getMeta,
  getRecentSchemes,
  recordRecentScheme,
  removeDownloadedResource,
  removeSavedNotice,
  removeSavedScheme,
  saveNoticeOffline,
  saveResourceOffline,
  saveSchemeOffline,
  setMeta,
} from '../services/offlineStorage';

/**
 * Keeps saved schemes, offline resources, saved notices, and recently viewed
 * schemes synchronized across components backed by IndexedDB.
 */
export default function useSavedItems() {
  const [savedSchemes, setSavedSchemes] = useState([]);
  const [downloadedResources, setDownloadedResources] = useState([]);
  const [savedNotices, setSavedNotices] = useState([]);
  const [recentSchemes, setRecentSchemes] = useState([]);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const [schemes, resources, notices, recent, synced] = await Promise.all([
      getAllSavedSchemes(),
      getAllDownloadedResources(),
      getAllSavedNotices(),
      getRecentSchemes(),
      getMeta('lastSyncedAt'),
    ]);
    setSavedSchemes(schemes);
    setDownloadedResources(resources);
    setSavedNotices(notices);
    setRecentSchemes(recent);
    setLastSyncedAt(synced);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggleSchemeSaved = useCallback(
    async (scheme) => {
      const exists = savedSchemes.some((item) => item.id === scheme.id);
      if (exists) {
        await removeSavedScheme(scheme.id);
      } else {
        await saveSchemeOffline(scheme);
      }
      await refresh();
      return !exists;
    },
    [savedSchemes, refresh]
  );

  const toggleNoticeSaved = useCallback(
    async (notice) => {
      const exists = savedNotices.some((item) => item.id === notice.id);
      if (exists) {
        await removeSavedNotice(notice.id);
      } else {
        await saveNoticeOffline(notice);
      }
      await refresh();
      return !exists;
    },
    [savedNotices, refresh]
  );

  const saveResource = useCallback(
    async (resource, blob) => {
      await saveResourceOffline(resource, blob);
      await refresh();
    },
    [refresh]
  );

  const removeResource = useCallback(
    async (id) => {
      await removeDownloadedResource(id);
      await refresh();
    },
    [refresh]
  );

  const trackRecentScheme = useCallback(
    async (scheme) => {
      await recordRecentScheme(scheme);
      const updated = await getRecentSchemes();
      setRecentSchemes(updated);
    },
    []
  );

  const markSynced = useCallback(async () => {
    const stamp = new Date().toISOString();
    await setMeta('lastSyncedAt', stamp);
    setLastSyncedAt(stamp);
    return stamp;
  }, []);

  const clearAll = useCallback(async () => {
    await clearAllOfflineData();
    await refresh();
  }, [refresh]);

  const isSchemeSaved = useCallback(
    (id) => savedSchemes.some((s) => s.id === id),
    [savedSchemes]
  );

  const isResourceSaved = useCallback(
    (id) => downloadedResources.some((r) => r.id === id),
    [downloadedResources]
  );

  const isNoticeSaved = useCallback(
    (id) => savedNotices.some((n) => n.id === id),
    [savedNotices]
  );

  return {
    savedSchemes,
    downloadedResources,
    savedNotices,
    recentSchemes,
    lastSyncedAt,
    loading,
    refresh,
    toggleSchemeSaved,
    toggleNoticeSaved,
    saveResource,
    removeResource,
    trackRecentScheme,
    markSynced,
    clearAll,
    isSchemeSaved,
    isResourceSaved,
    isNoticeSaved,
  };
}

