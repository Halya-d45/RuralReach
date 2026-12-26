import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Info, LogIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isValidIdentifier = (value) => {
    const trimmed = value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const isPhone = /^\d{10}$/.test(trimmed);
    return isEmail || isPhone;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const nextErrors = {};

    if (!isValidIdentifier(identifier)) {
      nextErrors.identifier = t('auth.validation.identifierRequired');
    }
    if (!password) {
      nextErrors.password = t('auth.validation.passwordRequired');
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await login({ identifier, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      if (err.code === 'INVALID_CREDENTIALS') {
        setFormError(t('auth.errorInvalidCreds'));
      } else {
        setFormError(err.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setIdentifier('demo@ruralreach.local');
    setPassword('rural123');
    setErrors({});
    setFormError('');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.4rem' }}>{t('auth.loginTitle')}</h1>
          <p style={{ margin: 0 }}>{t('auth.loginSubtitle')}</p>
        </div>

        <div className="notice notice-info" style={{ marginBottom: '1.25rem' }}>
          <Info size={18} className="notice-icon" aria-hidden="true" />
          <div>
            <p style={{ marginBottom: '0.4rem' }}>{t('common.frontendOnlyNotice')}</p>
            <button type="button" className="btn btn-outline-blue btn-sm" onClick={fillDemo}>
              {t('auth.fillDemoBtn')}
            </button>
          </div>
        </div>

        {formError ? (
          <div className="notice notice-danger" role="alert" style={{ marginBottom: '1rem' }}>
            <p>{formError}</p>
          </div>
        ) : null}

        <form className="stack" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="login-identifier" className="form-label">
              {t('auth.identifier')}
              <span className="form-required">*</span>
            </label>
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              className={`form-input${errors.identifier ? ' has-error' : ''}`}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={t('auth.identifierPlaceholder')}
            />
            {errors.identifier ? <span className="form-error">{errors.identifier}</span> : null}
          </div>

          <div className="form-group">
            <label htmlFor="login-password" className="form-label">
              {t('auth.password')}
              <span className="form-required">*</span>
            </label>
            <div className="input-with-action">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className={`form-input${errors.password ? ' has-error' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          <div style={{ textAlign: 'right' }}>
            <Link to="/forgot-password" style={{ fontSize: '0.9rem', fontWeight: 500 }}>
              {t('auth.forgotLink')}
            </Link>
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={submitting}>
            <LogIn size={18} aria-hidden="true" />
            {submitting ? t('common.loading') : t('auth.loginBtn')}
          </button>
        </form>

        <div className="auth-footer">
          {t('auth.noAccount')}{' '}
          <Link to="/register" style={{ fontWeight: 600 }}>
            {t('nav.register')}
          </Link>
        </div>
      </div>
    </div>
  );
}

