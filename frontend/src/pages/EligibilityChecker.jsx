import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Edit3,
  Info,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { checkEligibility } from '../services/eligibilityService';
import EligibilityForm from '../components/eligibility/EligibilityForm';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';

export default function EligibilityChecker() {
  const { t, pickText } = useLanguage();
  const [profile, setProfile] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async (formData) => {
    setProfile(formData);
    setLoading(true);
    setError('');
    try {
      const evaluated = await checkEligibility(formData);
      setResults(evaluated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'potential') {
      return <span className="badge badge-green">{t('eligibility.statusPotential')}</span>;
    }
    if (status === 'partial') {
      return <span className="badge badge-amber">{t('eligibility.statusPartial')}</span>;
    }
    return <span className="badge badge-red">{t('eligibility.statusUnlikely')}</span>;
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>{t('eligibility.title')}</h1>
          <p className="page-header-subtitle">{t('eligibility.subtitle')}</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container stack" style={{ gap: '1.5rem' }}>
          <div className="notice notice-info">
            <Info size={19} className="notice-icon" aria-hidden="true" />
            <p>{t('eligibility.mockNotice')}</p>
          </div>

          {error ? <ErrorMessage message={error} /> : null}

          {!results ? (
            <EligibilityForm
              initialValues={profile || undefined}
              onSubmit={handleCheck}
              isSubmitting={loading}
            />
          ) : (
            <div className="stack" style={{ gap: '1.5rem' }}>
              <div className="row-between">
                <div>
                  <h2 style={{ marginBottom: '0.25rem' }}>{t('eligibility.resultsTitle')}</h2>
                  <p style={{ margin: 0 }}>{t('eligibility.resultsSubtitle')}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setResults(null)}
                >
                  <Edit3 size={16} aria-hidden="true" />
                  {t('eligibility.editAnswersBtn')}
                </button>
              </div>

              {results.length === 0 ? (
                <EmptyState
                  title={t('eligibility.noMatchesTitle')}
                  description={t('eligibility.noMatchesText')}
                />
              ) : (
                <div className="stack" style={{ gap: '1.25rem' }}>
                  {results.map((entry) => (
                    <article key={entry.scheme.id} className="card stack">
                      <div className="row-between">
                        <div className="row-wrap">
                          <span className="badge badge-blue">
                            {t(`schemes.categories.${entry.scheme.category}`)}
                          </span>
                          {getStatusBadge(entry.status)}
                          <span className="badge badge-neutral">
                            {t('eligibility.matchScoreLabel', { score: entry.matchScore })}
                          </span>
                        </div>
                        <span className="badge badge-amber">{t('common.sampleDataBadge')}</span>
                      </div>

                      <div>
                        <h3 style={{ marginBottom: '0.35rem' }}>
                          {pickText(entry.scheme.title)}
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.9375rem' }}>
                          {pickText(entry.scheme.shortDescription)}
                        </p>
                      </div>

                      <div className="grid grid-2" style={{ gap: '1rem' }}>
                        {entry.matched.length > 0 ? (
                          <div>
                            <strong style={{ fontSize: '0.875rem', color: 'var(--color-success)' }}>
                              {t('eligibility.matchedLabel')}
                            </strong>
                            <ul className="criteria-list">
                              {entry.matched.map((item, idx) => (
                                <li key={idx} className="criteria-item match">
                                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                                  <span>{pickText(item)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}

                        {entry.unmatched.length > 0 ? (
                          <div>
                            <strong style={{ fontSize: '0.875rem', color: 'var(--color-danger)' }}>
                              {t('eligibility.unmatchedLabel')}
                            </strong>
                            <ul className="criteria-list">
                              {entry.unmatched.map((item, idx) => (
                                <li key={idx} className="criteria-item mismatch">
                                  <XCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                                  <span>{pickText(item)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>

                      {entry.notes.length > 0 ? (
                        <div>
                          <strong style={{ fontSize: '0.875rem', color: 'var(--color-info)' }}>
                            {t('eligibility.notesLabel')}
                          </strong>
                          <ul className="criteria-list">
                            {entry.notes.map((item, idx) => (
                              <li key={idx} className="criteria-item note">
                                <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                                <span>{pickText(item)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      <div>
                        <Link to={`/schemes/${entry.scheme.id}`} className="btn btn-primary btn-sm">
                          {t('common.viewDetails')}
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

