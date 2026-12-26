import { Wifi, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../../hooks/useOnlineStatus';
import { useLanguage } from '../../context/LanguageContext';

export default function OfflineIndicator({ variant = 'pill' }) {
  const isOnline = useOnlineStatus();
  const { t } = useLanguage();

  if (variant === 'banner') {
    if (isOnline) return null;
    return (
      <div className="offline-banner" role="status" aria-live="polite">
        <div className="container offline-banner-inner">
          <div className="row-wrap">
            <WifiOff size={18} aria-hidden="true" />
            <span>{t('offlineBanner.message')}</span>
          </div>
          <Link to="/offline" className="offline-banner-link">
            {t('offlineBanner.linkText')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Link
      to="/offline"
      className={`offline-pill ${isOnline ? 'is-online' : 'is-offline'}`}
      title={isOnline ? t('common.online') : t('common.offline')}
      aria-label={`${t('common.status')}: ${isOnline ? t('common.online') : t('common.offline')}`}
    >
      {isOnline ? <Wifi size={14} aria-hidden="true" /> : <WifiOff size={14} aria-hidden="true" />}
      <span>{isOnline ? t('common.online') : t('common.offline')}</span>
    </Link>
  );
}

