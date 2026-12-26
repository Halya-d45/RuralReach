import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function LanguageSelector({ compact = false }) {
  const { language, setLanguage, languages, t } = useLanguage();

  return (
    <div className="lang-selector" title={t('common.languageLabel')}>
      <Globe size={16} aria-hidden="true" />
      <label htmlFor={compact ? 'rr-lang-mobile' : 'rr-lang-desktop'} className="sr-only">
        {t('common.languageLabel')}
      </label>
      <select
        id={compact ? 'rr-lang-mobile' : 'rr-lang-desktop'}
        className="lang-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        aria-label={t('common.languageLabel')}
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeLabel}
          </option>
        ))}
      </select>
    </div>
  );
}

