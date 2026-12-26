import { useState } from 'react';
import { CheckCircle2, Info, Save, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/layout/Sidebar';

export default function Profile() {
  const { t, languages } = useLanguage();
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [location, setLocation] = useState(user?.location || '');
  const [preferredLanguage, setPreferredLanguage] = useState(user?.preferredLanguage || 'en');
  const [errors, setErrors] = useState({});
  const [savedMsg, setSavedMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg('');
    const next = {};
    if (fullName.trim().length < 2) next.fullName = t('auth.validation.nameRequired');
    if (!location.trim()) next.location = t('auth.validation.locationRequired');
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    await updateProfile({ fullName, location, preferredLanguage });
    setSavedMsg(t('auth.profileSaved'));
  };

  return (
    <div className="container workspace-layout">
      <Sidebar />
      <main className="workspace-content stack">
        <div>
          <h1 style={{ fontSize: '1.85rem', marginBottom: '0.35rem' }}>{t('auth.profileTitle')}</h1>
          <p style={{ margin: 0 }}>{t('auth.profileSubtitle')}</p>
        </div>

        <div className="notice notice-info">
          <Info size={18} className="notice-icon" aria-hidden="true" />
          <p>{t('common.frontendOnlyNotice')}</p>
        </div>

        {savedMsg ? (
          <div className="notice notice-success" role="status">
            <CheckCircle2 size={18} className="notice-icon" aria-hidden="true" />
            <p>{savedMsg}</p>
          </div>
        ) : null}

        <div className="card stack">
          <div className="row-wrap">
            <span className="icon-box icon-box-green">
              <User size={24} aria-hidden="true" />
            </span>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{user?.fullName}</h2>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                {user?.identifier} &bull; {t('auth.localAccountLabel')}
              </p>
            </div>
          </div>

          <form className="stack" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="prof-name" className="form-label">
                {t('auth.fullName')}
                <span className="form-required">*</span>
              </label>
              <input
                id="prof-name"
                type="text"
                className={`form-input${errors.fullName ? ' has-error' : ''}`}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              {errors.fullName ? <span className="form-error">{errors.fullName}</span> : null}
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="prof-location" className="form-label">
                  {t('auth.location')}
                  <span className="form-required">*</span>
                </label>
                <input
                  id="prof-location"
                  type="text"
                  className={`form-input${errors.location ? ' has-error' : ''}`}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                {errors.location ? <span className="form-error">{errors.location}</span> : null}
              </div>

              <div className="form-group">
                <label htmlFor="prof-lang" className="form-label">
                  {t('auth.preferredLanguage')}
                </label>
                <select
                  id="prof-lang"
                  className="form-select"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.label} ({lang.nativeLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <button type="submit" className="btn btn-primary btn-lg">
                <Save size={18} aria-hidden="true" />
                {t('auth.saveProfileBtn')}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

