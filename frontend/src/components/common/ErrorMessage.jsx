import { AlertCircle, RefreshCw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function ErrorMessage({ message, onRetry }) {
  const { t } = useLanguage();

  return (
    <div className="notice notice-danger" role="alert">
      <AlertCircle size={20} className="notice-icon" aria-hidden="true" />
      <div style={{ flex: 1 }}>
        <p>{message}</p>
        {onRetry ? (
          <button
            type="button"
            className="btn btn-sm btn-outline"
            style={{ marginTop: '0.75rem' }}
            onClick={onRetry}
          >
            <RefreshCw size={14} aria-hidden="true" />
            {t('common.retry')}
          </button>
        ) : null}
      </div>
    </div>
  );
}

