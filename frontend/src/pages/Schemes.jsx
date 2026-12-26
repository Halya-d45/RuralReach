import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckSquare, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSaved } from '../context/SavedItemsContext';
import { fetchSchemes, getSchemeCategories } from '../services/schemeService';
import SearchBar from '../components/common/SearchBar';
import SchemeCard from '../components/schemes/SchemeCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import ToastMessage from '../components/common/ToastMessage';

export default function Schemes() {
  const { t } = useLanguage();
  const { isSchemeSaved, toggleSchemeSaved } = useSaved();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const categories = ['all', ...getSchemeCategories()];

  const loadSchemes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchSchemes({ search, category });
      setSchemes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    const timer = setTimeout(loadSchemes, 120);
    return () => clearTimeout(timer);
  }, [loadSchemes]);

  useEffect(() => {
    const next = {};
    if (search.trim()) next.search = search.trim();
    if (category !== 'all') next.category = category;
    setSearchParams(next, { replace: true });
  }, [search, category, setSearchParams]);

  const handleToggleSave = async (scheme) => {
    const added = await toggleSchemeSaved(scheme);
    setToast({
      type: added ? 'success' : 'info',
      message: added ? t('schemes.savedForOfflineNote') : t('common.remove'),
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
          <div className="row-between">
            <div>
              <h1>{t('schemes.title')}</h1>
              <p className="page-header-subtitle">{t('schemes.subtitle')}</p>
            </div>
            <Link to="/eligibility" className="btn btn-secondary btn-lg">
              <CheckSquare size={18} aria-hidden="true" />
              {t('schemes.checkEligibilityLink')}
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="notice notice-warning" style={{ marginBottom: '1.5rem' }}>
            <Info size={19} className="notice-icon" aria-hidden="true" />
            <p>{t('common.sampleDataNotice')}</p>
          </div>

          <div className="filter-panel">
            <SearchBar
              id="schemes-search"
              value={search}
              onChange={setSearch}
              placeholder={t('schemes.searchPlaceholder')}
            />
            <div>
              <div
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                  color: 'var(--color-text-secondary)',
                }}
              >
                {t('schemes.filterLabel')}
              </div>
              <div className="chip-row" role="group" aria-label={t('schemes.filterLabel')}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`chip${category === cat ? ' active' : ''}`}
                    onClick={() => setCategory(cat)}
                    aria-pressed={category === cat}
                  >
                    {t(`schemes.categories.${cat}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {!loading && !error ? (
            <div className="results-meta">
              <span>{t('common.resultsFound', { count: schemes.length })}</span>
              {(search || category !== 'all') ? (
                <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
                  {t('common.clearFilters')}
                </button>
              ) : null}
            </div>
          ) : null}

          {loading ? <LoadingSpinner /> : null}
          {!loading && error ? <ErrorMessage message={error} onRetry={loadSchemes} /> : null}

          {!loading && !error && schemes.length === 0 ? (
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

          {!loading && !error && schemes.length > 0 ? (
            <div className="grid grid-3">
              {schemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  isSaved={isSchemeSaved(scheme.id)}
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

