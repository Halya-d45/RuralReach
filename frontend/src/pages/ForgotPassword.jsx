import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info, KeyRound } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { requestPasswordReset } from '../services/authService';

export default function ForgotPassword() {
  const { t } = useLanguage();
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = identifier.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const isPhone = /^\d{10}$/.test(trimmed);

    if (!isEmail && !isPhone) {
      setError(t('auth.validation.identifierRequired'));
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await requestPasswordReset(trimmed);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h1 style={{ fontSize: '1.7rem', marginBottom: '0.4rem' }}>{t('auth.forgotTitle')}</h1>
          <p style={{ margin: 0 }}>{t('auth.forgotSubtitle')}</p>
        </div>

        <div className="notice notice-info" style={{ marginBottom: '1.25rem' }}>
          <Info size={18} className="notice-icon" aria-hidden="true" />
          <p>{t('common.frontendOnlyNotice')}</p>
        </div>

        {submitted ? (
          <div className="notice notice-success" role="status">
            <CheckCircle2 size={20} className="notice-icon" aria-hidden="true" />
            <div>
              <strong>{t('auth.resetSuccessTitle')}</strong>
              <p style={{ marginTop: '0.3rem' }}>
                {t('auth.resetSuccessText', { identifier })}
              </p>
            </div>
          </div>
        ) : (
          <form className="stack" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="forgot-id" className="form-label">
                {t('auth.identifier')}
                <span className="form-required">*</span>
              </label>
              <input
                id="forgot-id"
                type="text"
                className={`form-input${error ? ' has-error' : ''}`}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={t('auth.identifierPlaceholder')}
              />
              {error ? <span className="form-error">{error}</span> : null}
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={submitting}>
              <KeyRound size={18} aria-hidden="true" />
              {submitting ? t('common.loading') : t('auth.sendResetBtn')}
            </button>
          </form>
        )}

        <div className="auth-footer">
          <Link to="/login" className="row-wrap" style={{ justifyContent: 'center', gap: '0.35rem', fontWeight: 600 }}>
            <ArrowLeft size={16} aria-hidden="true" />
            {t('auth.backToLogin')}
          </Link>
        </div>
      </div>
    </div>
  );
}

