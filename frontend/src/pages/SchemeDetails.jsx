import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ExternalLink,
  FileCheck,
  Gift,
  Info,
  ListOrdered,
  Target,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSaved } from '../context/SavedItemsContext';
import { fetchSchemeById } from '../services/schemeService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import ToastMessage from '../components/common/ToastMessage';

export default function SchemeDetails() {
  const { id } = useParams();
  const { t, pickText, language } = useLanguage();
  const { isSchemeSaved, toggleSchemeSaved, trackRecentScheme } = useSaved();

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const result = await fetchSchemeById(id);
        if (!active) return;
        setScheme(result);
        if (result) {
          trackRecentScheme(result);
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id, trackRecentScheme]);

  const pickList = (obj) => {
    if (!obj) return [];
    if (Array.isArray(obj)) return obj;
    return obj[language] || obj.en || [];
  };

  const handleToggleSave = async () => {
    if (!scheme) return;
    const saved = await toggleSchemeSaved(scheme);
    setToast({
      type: saved ? 'success' : 'info',
      message: saved ? t('schemes.savedForOfflineNote') : t('common.remove'),
    });
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-section">
        <div className="container">
          <ErrorMessage message={error} />
        </div>
      </section>
    );
  }

  if (!scheme) {
    return (
      <section className="page-section">
        <div className="container">
          <EmptyState
            title={t('schemes.notFoundTitle')}
            description={t('schemes.notFoundText')}
            action={
              <Link to="/schemes" className="btn btn-primary">
                <ArrowLeft size={16} aria-hidden="true" />
                {t('nav.schemes')}
              </Link>
            }
          />
        </div>
      </section>
    );
  }

  const saved = isSchemeSaved(scheme.id);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/schemes" className="row-wrap" style={{ gap: '0.35rem' }}>
              <ArrowLeft size={16} aria-hidden="true" />
              {t('nav.schemes')}
            </Link>
          </nav>

          <div className="row-wrap" style={{ marginBottom: '0.75rem' }}>
            <span className="badge badge-green">
              {t(`schemes.categories.${scheme.category}`)}
            </span>
            <span className="badge badge-amber">{t('common.sampleDataBadge')}</span>
            {saved ? (
              <span className="badge badge-blue">{t('schemes.savedScheme')}</span>
            ) : null}
          </div>

          <h1 style={{ maxWidth: 850 }}>{pickText(scheme.title)}</h1>
          <p className="page-header-subtitle">{pickText(scheme.description)}</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="notice notice-warning" style={{ marginBottom: '1.5rem' }}>
            <Info size={19} className="notice-icon" aria-hidden="true" />
            <p>{t('common.sampleDataNotice')}</p>
          </div>

          <div className="detail-grid">
            <div className="stack" style={{ gap: '1.25rem' }}>
              <section className="detail-section">
                <h2>
                  <Target size={20} color="#157347" aria-hidden="true" />
                  {t('schemes.purposeTitle')}
                </h2>
                <p style={{ margin: 0, fontSize: '1.02rem' }}>{pickText(scheme.purpose)}</p>
              </section>

              <section className="detail-section">
                <h2>
                  <Users size={20} color="#2563a6" aria-hidden="true" />
                  {t('schemes.eligibilityTitle')}
                </h2>
                <ul className="detail-list">
                  {pickList(scheme.eligibilityRequirements).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="detail-section">
                <h2>
                  <FileCheck size={20} color="#157347" aria-hidden="true" />
                  {t('schemes.documentsTitle')}
                </h2>
                <ul className="detail-list">
                  {pickList(scheme.requiredDocuments).map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </section>

              <section className="detail-section">
                <h2>
                  <Gift size={20} color="#2563a6" aria-hidden="true" />
                  {t('schemes.benefitsTitle')}
                </h2>
                <ul className="detail-list">
                  {pickList(scheme.benefits).map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </section>

              <section className="detail-section">
                <h2>
                  <ListOrdered size={20} color="#157347" aria-hidden="true" />
                  {t('schemes.stepsTitle')}
                </h2>
                <ol className="step-list">
                  {pickList(scheme.applicationSteps).map((step, index) => (
                    <li key={step} className="step-list-item">
                      <span className="step-index">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <aside className="detail-sidebar-card stack">
              <div>
                <h3 style={{ marginBottom: '0.35rem' }}>{t('schemes.officialPortalTitle')}</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                  {t('schemes.officialPortalNote')}
                </p>
                <a
                  href={scheme.officialWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-full"
                >
                  {t('schemes.openOfficialBtn')}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--color-text-muted)',
                    marginTop: '0.5rem',
                    wordBreak: 'break-word',
                  }}
                >
                  {scheme.officialPortalName}
                </p>
              </div>

              <hr className="sidebar-divider" style={{ margin: '0.25rem 0' }} />

              <button
                type="button"
                className={`btn btn-lg btn-full ${saved ? 'btn-saved' : 'btn-primary'}`}
                onClick={handleToggleSave}
                aria-pressed={saved}
              >
                {saved ? (
                  <>
                    <BookmarkCheck size={19} aria-hidden="true" />
                    {t('schemes.savedScheme')}
                  </>
                ) : (
                  <>
                    <Bookmark size={19} aria-hidden="true" />
                    {t('schemes.saveScheme')}
                  </>
                )}
              </button>

              {saved ? (
                <p className="row-wrap" style={{ fontSize: '0.82rem', color: 'var(--color-success)', margin: 0 }}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  {t('schemes.savedForOfflineNote')}
                </p>
              ) : null}

              <Link to="/eligibility" className="btn btn-outline btn-full">
                {t('schemes.checkEligibilityLink')}
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <ToastMessage toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}

