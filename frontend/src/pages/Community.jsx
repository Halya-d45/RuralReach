import { useCallback, useEffect, useState } from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSaved } from '../context/SavedItemsContext';
import { fetchAnnouncements, getCommunityCategories } from '../services/communityService';
import SearchBar from '../components/common/SearchBar';
import AnnouncementCard from '../components/community/AnnouncementCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import ToastMessage from '../components/common/ToastMessage';

export default function Community() {
  const { t } = useLanguage();
  const { isNoticeSaved, toggleNoticeSaved } = useSaved();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const categories = ['all', ...getCommunityCategories()];

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAnnouncements({ search, category });
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    const timer = setTimeout(loadAnnouncements, 120);
    return () => clearTimeout(timer);
  }, [loadAnnouncements]);

  const handleToggleSave = async (announcement) => {
    const saved = await toggleNoticeSaved(announcement);
    setToast({
      type: saved ? 'success' : 'info',
      message: saved ? t('common.saved') : t('common.remove'),
    });
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('all');
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>{t('community.title')}</h1>
          <p className="page-header-subtitle">{t('community.subtitle')}</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="notice notice-info" style={{ marginBottom: '1.5rem' }}>
            <Info size={19} className="notice-icon" aria-hidden="true" />
            <p>{t('common.sampleDataNotice')}</p>
          </div>

          <div className="filter-panel">
            <SearchBar
              id="community-search"
              value={search}
              onChange={setSearch}
              placeholder={t('community.searchPlaceholder')}
            />
            <div className="chip-row" role="group" aria-label={t('community.filterLabel')}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip${category === cat ? ' active' : ''}`}
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                >
                  {t(`community.categories.${cat}`)}
                </button>
              ))}
            </div>
          </div>

          {!loading && !error ? (
            <div className="results-meta">
              <span>{t('common.resultsFound', { count: items.length })}</span>
              {(search || category !== 'all') ? (
                <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
                  {t('common.clearFilters')}
                </button>
              ) : null}
            </div>
          ) : null}

          {loading ? <LoadingSpinner /> : null}
          {!loading && error ? <ErrorMessage message={error} onRetry={loadAnnouncements} /> : null}

          {!loading && !error && items.length === 0 ? (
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

          {!loading && !error && items.length > 0 ? (
            <div className="grid grid-2">
              {items.map((item) => (
                <AnnouncementCard
                  key={item.id}
                  announcement={item}
                  isSaved={isNoticeSaved(item.id)}
                  onToggleSave={handleToggleSave}
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <ToastMessage toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}

