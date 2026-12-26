import { useLanguage } from '../../context/LanguageContext';

export default function LoadingSpinner({ label }) {
  const { t } = useLanguage();

  return (
    <div className="loading-state" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{label || t('common.loading')}</p>
    </div>
  );
}

