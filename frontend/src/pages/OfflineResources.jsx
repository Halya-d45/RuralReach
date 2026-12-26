import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Eye,
  FileText,
  Megaphone,
  RefreshCw,
  Trash2,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSaved } from '../context/SavedItemsContext';
import useOnlineStatus from '../hooks/useOnlineStatus';
import { getDownloadedResourceById } from '../services/offlineStorage';
import ResourceViewerModal from '../components/education/ResourceViewerModal';
import ConfirmationModal from '../components/common/ConfirmationModal';
import EmptyState from '../components/common/EmptyState';
import ToastMessage from '../components/common/ToastMessage';

export default function OfflineResources() {
  const { t, pickText } = useLanguage();
  const isOnline = useOnlineStatus();
  const {
    savedSchemes,
    downloadedResources,
    savedNotices,
    lastSyncedAt,
    toggleSchemeSaved,
    toggleNoticeSaved,
    removeResource,
    markSynced,
    clearAll,
    refresh,
  } = useSaved();

  const [syncing, setSyncing] = useState(false);
  const [swActive, setSwActive] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        setSwActive(Boolean(reg?.active));
      });
    }
  }, []);

  const handleSync = async () => {
    if (!isOnline) {
      setToast({ type: 'info', message: t('offlinePage.syncOfflineWarn') });
      return;
    }
    setSyncing(true);
    try {
      await refresh();
      await markSynced();
      setToast({ type: 'success', message: t('offlinePage.syncSuccess') });
    } finally {
      setSyncing(false);
    }
  };

  const handleOpenResource = async (res) => {
    const fullRecord = await getDownloadedResourceById(res.id);
    setViewer({ resource: res, blob: fullRecord?.blob || null });
  };

  const handleClearConfirm = async () => {
    await clearAll();
    setConfirmClear(false);
    setToast({ type: 'info', message: t('offlinePage.clearedSuccess') });
  };

  const formattedSync = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleString()
    : t('offlinePage.neverSynced');

  const hasAnySaved =
    savedSchemes.length > 0 || downloadedResources.length > 0 || savedNotices.length > 0;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>{t('offlinePage.title')}</h1>
          <p className="page-header-subtitle">{t('offlinePage.subtitle')}</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container stack" style={{ gap: '1.5rem' }}>
          <div className={`status-hero-card ${isOnline ? 'online' : 'offline'}`}>
            <div className="row-wrap" style={{ alignItems: 'flex-start', maxWidth: 680 }}>
              <span className={`icon-box ${isOnline ? 'icon-box-green' : 'icon-box-blue'}`}>
                {isOnline ? <Wifi size={24} aria-hidden="true" /> : <WifiOff size={24} aria-hidden="true" />}
              </span>
              <div>
                <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.3rem' }}>
                  {isOnline ? t('offlinePage.statusOnlineTitle') : t('offlinePage.statusOfflineTitle')}
                </h2>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>
                  {isOnline ? t('offlinePage.statusOnlineDesc') : t('offlinePage.statusOfflineDesc')}
                </p>
                <div className="row-wrap" style={{ marginTop: '0.6rem', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                  <span>
                    <strong>{t('offlinePage.lastSynced')}:</strong> {formattedSync}
                  </span>
                  <span>&bull;</span>
                  <span>
                    <strong>{t('offlinePage.swStatusLabel')}:</strong>{' '}
                    {swActive ? t('offlinePage.swActive') : t('offlinePage.swUnavailable')}
                  </span>
                </div>
              </div>
            </div>

            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSync}
                disabled={syncing}
              >
                <RefreshCw size={16} aria-hidden="true" />
                {syncing ? t('offlinePage.syncing') : t('offlinePage.syncBtn')}
              </button>
              {hasAnySaved ? (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setConfirmClear(true)}
                >
                  <Trash2 size={16} aria-hidden="true" />
                  {t('offlinePage.clearAllBtn')}
                </button>
              ) : null}
            </div>
          </div>

          <div className="notice notice-warning">
            <AlertTriangle size={19} className="notice-icon" aria-hidden="true" />
            <p>{t('offlinePage.disclaimer')}</p>
          </div>

          <div className="stat-row">
            <div className="stat-card">
              <div className="stat-value">{downloadedResources.length}</div>
              <div className="stat-label">{t('offlinePage.statResources')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{savedSchemes.length}</div>
              <div className="stat-label">{t('offlinePage.statSchemes')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{savedNotices.length}</div>
              <div className="stat-label">{t('offlinePage.statNotices')}</div>
            </div>
          </div>

          {/* Downloaded Educational Resources */}
          <section className="stack">
            <h2 style={{ fontSize: '1.3rem', margin: 0 }}>{t('offlinePage.savedResourcesTitle')}</h2>
            {downloadedResources.length === 0 ? (
              <EmptyState
                icon={BookOpen}
                title={t('offlinePage.savedResourcesTitle')}
                description={t('offlinePage.savedResourcesEmpty')}
                action={
                  <Link to="/education" className="btn btn-primary">
                    {t('nav.education')}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                }
              />
            ) : (
              <div className="grid grid-3">
                {downloadedResources.map((res) => (
                  <article key={res.id} className="card card-body-stretch">
                    <div className="row-between" style={{ marginBottom: '0.5rem' }}>
                      <span className="badge badge-blue">
                        {t(`education.categories.${res.category}`)}
                      </span>
                      <span className="badge badge-green">{t('education.savedOffline')}</span>
                    </div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>
                      {pickText(res.title)}
                    </h3>
                    <p style={{ fontSize: '0.875rem', margin: 0 }}>{res.fileSize} &bull; PDF</p>
                    <div className="card-footer-push row-wrap" style={{ gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleOpenResource(res)}
                      >
                        <Eye size={15} aria-hidden="true" />
                        {t('education.openOffline')}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => removeResource(res.id)}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                        {t('common.remove')}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Saved Schemes */}
          <section className="stack">
            <h2 style={{ fontSize: '1.3rem', margin: 0 }}>{t('offlinePage.savedSchemesTitle')}</h2>
            {savedSchemes.length === 0 ? (
              <EmptyState
                icon={FileText}
                title={t('offlinePage.savedSchemesTitle')}
                description={t('offlinePage.savedSchemesEmpty')}
                action={
                  <Link to="/schemes" className="btn btn-primary">
                    {t('nav.schemes')}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                }
              />
            ) : (
              <div className="grid grid-3">
                {savedSchemes.map((scheme) => (
                  <article key={scheme.id} className="card card-body-stretch">
                    <span className="badge badge-green" style={{ alignSelf: 'flex-start', marginBottom: '0.5rem' }}>
                      {t(`schemes.categories.${scheme.category}`)}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>
                      {pickText(scheme.title)}
                    </h3>
                    <p style={{ fontSize: '0.875rem', margin: 0 }}>
                      {pickText(scheme.shortDescription)}
                    </p>
                    <div className="card-footer-push row-between">
                      <Link to={`/schemes/${scheme.id}`} className="btn btn-primary btn-sm">
                        {t('common.viewDetails')}
                      </Link>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => toggleSchemeSaved(scheme)}
                      >
                        {t('common.remove')}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Saved Notices */}
          <section className="stack">
            <h2 style={{ fontSize: '1.3rem', margin: 0 }}>{t('offlinePage.savedNoticesTitle')}</h2>
            {savedNotices.length === 0 ? (
              <EmptyState
                icon={Megaphone}
                title={t('offlinePage.savedNoticesTitle')}
                description={t('offlinePage.savedNoticesEmpty')}
                action={
                  <Link to="/community" className="btn btn-outline">
                    {t('nav.community')}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                }
              />
            ) : (
              <div className="grid grid-2">
                {savedNotices.map((notice) => (
                  <article key={notice.id} className="card card-body-stretch">
                    <span className="badge badge-blue" style={{ alignSelf: 'flex-start', marginBottom: '0.5rem' }}>
                      {t(`community.categories.${notice.category}`)}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>
                      {pickText(notice.title)}
                    </h3>
                    <p style={{ fontSize: '0.875rem', margin: 0 }}>
                      {pickText(notice.summary)}
                    </p>
                    <div className="card-footer-push">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => toggleNoticeSaved(notice)}
                      >
                        {t('common.remove')}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </section>

      <ResourceViewerModal
        resource={viewer?.resource}
        blob={viewer?.blob}
        onClose={() => setViewer(null)}
      />

      <ConfirmationModal
        isOpen={confirmClear}
        title={t('offlinePage.clearConfirmTitle')}
        message={t('offlinePage.clearConfirmText')}
        confirmLabel={t('offlinePage.clearAllBtn')}
        onConfirm={handleClearConfirm}
        onCancel={() => setConfirmClear(false)}
      />

      <ToastMessage toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}

