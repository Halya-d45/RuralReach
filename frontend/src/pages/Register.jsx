import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Info, UserPlus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { t, languages, language } = useLanguage();
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    identifier: '',
    password: '',
    confirmPassword: '',
    preferredLanguage: language,
    location: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    const idTrimmed = form.identifier.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(idTrimmed);
    const isPhone = /^\d{10}$/.test(idTrimmed);

    if (form.fullName.trim().length < 2) {
      next.fullName = t('auth.validation.nameRequired');
    }
    if (!isEmail && !isPhone) {
      next.identifier = t('auth.validation.identifierRequired');
    }
    if (form.password.length < 6) {
      next.password = t('auth.validation.passwordMin');
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = t('auth.validation.confirmMismatch');
    }
    if (!form.location.trim()) {
      next.location = t('auth.validation.locationRequired');
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await register(form);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      if (err.code === 'DUPLICATE_ACCOUNT') {
        setFormError(t('auth.errorDuplicate'));
      } else {
        setFormError(err.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: 580 }}>
        <div className="auth-header">
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.4rem' }}>{t('auth.registerTitle')}</h1>
          <p style={{ margin: 0 }}>{t('auth.registerSubtitle')}</p>
        </div>

        <div className="notice notice-info" style={{ marginBottom: '1.25rem' }}>
          <Info size={18} className="notice-icon" aria-hidden="true" />
          <p>{t('common.frontendOnlyNotice')}</p>
        </div>

        {formError ? (
          <div className="notice notice-danger" role="alert" style={{ marginBottom: '1rem' }}>
            <p>{formError}</p>
          </div>
        ) : null}

        <form className="stack" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="reg-name" className="form-label">
              {t('auth.fullName')}
              <span className="form-required">*</span>
            </label>
            <input
              id="reg-name"
              type="text"
              className={`form-input${errors.fullName ? ' has-error' : ''}`}
              value={form.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
              placeholder={t('auth.fullNamePlaceholder')}
            />
            {errors.fullName ? <span className="form-error">{errors.fullName}</span> : null}
          </div>

          <div className="form-group">
            <label htmlFor="reg-identifier" className="form-label">
              {t('auth.identifier')}
              <span className="form-required">*</span>
            </label>
            <input
              id="reg-identifier"
              type="text"
              className={`form-input${errors.identifier ? ' has-error' : ''}`}
              value={form.identifier}
              onChange={(e) => setField('identifier', e.target.value)}
              placeholder={t('auth.identifierPlaceholder')}
            />
            {errors.identifier ? <span className="form-error">{errors.identifier}</span> : null}
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="reg-password" className="form-label">
                {t('auth.password')}
                <span className="form-required">*</span>
              </label>
              <div className="input-with-action">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input${errors.password ? ' has-error' : ''}`}
                  value={form.password}
                  onChange={(e) => setField('password', e.target.value)}
                  placeholder={t('auth.passwordPlaceholder')}
                />
                <button
                  type="button"
                  className="input-action-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password ? <span className="form-error">{errors.password}</span> : null}
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirm" className="form-label">
                {t('auth.confirmPassword')}
                <span className="form-required">*</span>
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                className={`form-input${errors.confirmPassword ? ' has-error' : ''}`}
                value={form.confirmPassword}
                onChange={(e) => setField('confirmPassword', e.target.value)}
                placeholder={t('auth.confirmPasswordPlaceholder')}
              />
              {errors.confirmPassword ? (
                <span className="form-error">{errors.confirmPassword}</span>
              ) : null}
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="reg-lang" className="form-label">
                {t('auth.preferredLanguage')}
              </label>
              <select
                id="reg-lang"
                className="form-select"
                value={form.preferredLanguage}
                onChange={(e) => setField('preferredLanguage', e.target.value)}
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label} ({lang.nativeLabel})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="reg-location" className="form-label">
                {t('auth.location')}
                <span className="form-required">*</span>
              </label>
              <input
                id="reg-location"
                type="text"
                className={`form-input${errors.location ? ' has-error' : ''}`}
                value={form.location}
                onChange={(e) => setField('location', e.target.value)}
                placeholder={t('auth.locationPlaceholder')}
              />
              {errors.location ? <span className="form-error">{errors.location}</span> : null}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={submitting}>
            <UserPlus size={18} aria-hidden="true" />
            {submitting ? t('common.loading') : t('auth.registerBtn')}
          </button>
        </form>

        <div className="auth-footer">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" style={{ fontWeight: 600 }}>
            {t('nav.login')}
          </Link>
        </div>
      </div>
    </div>
  );
}

