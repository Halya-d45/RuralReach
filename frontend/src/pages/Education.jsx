import { useCallback, useEffect, useState } from 'react';
import { HardDriveDownload } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSaved } from '../context/SavedItemsContext';
import {
  downloadResourceBlob,
  fetchResources,
  getResourceCategories,
} from '../services/resourceService';
import { getDownloadedResourceById } from '../services/offlineStorage';
import SearchBar from '../components/common/SearchBar';
import ResourceCard from '../components/education/ResourceCard';
import ResourceViewerModal from '../components/education/ResourceViewerModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import ToastMessage from '../components/common/ToastMessage';

export default function Education() {
  const { t, pickText } = useLanguage();
  const { isResourceSaved, saveResource, removeResource } = useSaved();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [langFilter, setLangFilter] = useState('all');
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState(null);
  const [viewer, setViewer] = useState(null);
  const [toast, setToast] = useState(null);

  const categories = ['all', ...getResourceCategories()];

  const loadResources = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchResources({ search, category, language: langFilter });
      setResources(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, category, langFilter]);

  useEffect(() => {
    const timer = setTimeout(loadResources, 120);
    return () => clearTimeout(timer);
  }, [loadResources]);

  const handleSaveOffline = async (resource) => {
    setSavingId(resource.id);
    try {
      const blob = await downloadResourceBlob(resource);
      await saveResource(resource, blob);
      setToast({
        type: 'success',
        message: t('education.savedSuccess', { title: pickText(resource.title) }),
      });
    } catch {
      setToast({ type: 'error', message: t('education.saveError') });
    } finally {
      setSavingId(null);
    }
  };

  const handleRemoveOffline = async (resource) => {
    await removeResource(resource.id);
    setToast({
      type: 'info',
      message: t('education.removedSuccess', { title: pickText(resource.title) }),
    });
  };

  const handleOpenResource = async (resource) => {
    const offlineRecord = await getDownloadedResourceById(resource.id);
    if (offlineRecord?.blob) {
      setViewer({ resource, blob: offlineRecord.blob });
    } else {
      setViewer({ resource, blob: null });
    }
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('all');
    setLangFilter('all');
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <div className="row-between">
            <div>
              <h1>{t('education.title')}</h1>
              <p className="page-header-subtitle">{t('education.subtitle')}</p>
            </div>
            <Link to="/offline" className="btn btn-outline">
              <HardDriveDownload size={18} aria-hidden="true" />
              {t('nav.offline')}
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="filter-panel">
            <div className="row-wrap" style={{ gap: '0.75rem' }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <SearchBar
                  id="edu-search"
                  value={search}
                  onChange={setSearch}
                  placeholder={t('education.searchPlaceholder')}
                />
              </div>
              <div style={{ minWidth: 180 }}>
                <label htmlFor="edu-lang" className="sr-only">
                  {t('education.languageFilter')}
                </label>
                <select
                  id="edu-lang"
                  className="form-select"
                  value={langFilter}
                  onChange={(e) => setLangFilter(e.target.value)}
                >
                  <option value="all">{t('education.allLanguages')}</option>
                  <option value="English">English</option>
                  <option value="Telugu">Telugu</option>
                </select>
              </div>
            </div>

            <div className="chip-row" role="group" aria-label={t('education.categoryFilter')}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip${category === cat ? ' active' : ''}`}
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                >
                  {t(`education.categories.${cat}`)}
                </button>
              ))}
            </div>
          </div>

          {!loading && !error ? (
            <div className="results-meta">
              <span>{t('common.resultsFound', { count: resources.length })}</span>
              {(search || category !== 'all' || langFilter !== 'all') ? (
                <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
                  {t('common.clearFilters')}
                </button>
              ) : null}
            </div>
          ) : null}

          {loading ? <LoadingSpinner /> : null}
          {!loading && error ? <ErrorMessage message={error} onRetry={loadResources} /> : null}

          {!loading && !error && resources.length === 0 ? (
            <EmptyState
              title={t('common.noResultsTitle')}
              description={t('common.noResultsText')}
              action={
                <button type="button" className="btn btn-primary" onClick={clearFilters}>
                  {t('common.clearFilters')}
                </button>
              }
            />
          ) : null}

          {!loading && !error && resources.length > 0 ? (
            <div className="grid grid-3">
              {resources.map((res) => (
                <ResourceCard
                  key={res.id}
                  resource={res}
                  isSavedOffline={isResourceSaved(res.id)}
                  isSaving={savingId === res.id}
                  onSaveOffline={handleSaveOffline}
                  onRemoveOffline={handleRemoveOffline}
                  onOpen={handleOpenResource}
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <ResourceViewerModal
        resource={viewer?.resource}
        blob={viewer?.blob}
        onClose={() => setViewer(null)}
      />

      <ToastMessage toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}

