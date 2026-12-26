import { useEffect, useState } from 'react';
import { Download, HardDrive, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function ResourceViewerModal({ resource, blob, onClose }) {
  const { t, pickText } = useLanguage();
  const [objectUrl, setObjectUrl] = useState(null);

  useEffect(() => {
    if (!resource) return undefined;

    if (blob instanceof Blob) {
      const url = URL.createObjectURL(blob);
      setObjectUrl(url);
      return () => URL.revokeObjectURL(url);
    }

    setObjectUrl(resource.fileUrl);
    return undefined;
  }, [resource, blob]);

  useEffect(() => {
    if (!resource) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [resource, onClose]);

  if (!resource) return null;

  return (
    <div
      className="viewer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rr-viewer-title"
      onClick={onClose}
    >
      <div className="viewer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="viewer-header">
          <div>
            <h3 id="rr-viewer-title" style={{ margin: 0, fontSize: '1.1rem' }}>
              {pickText(resource.title)}
            </h3>
            <span className="row-wrap" style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
              <HardDrive size={13} aria-hidden="true" />
              {blob ? t('education.viewerOfflineTag') : t('education.viewerOnlineTag')}
            </span>
          </div>
          <div className="row-wrap">
            {objectUrl ? (
              <a
                href={objectUrl}
                download={resource.fileName || `${resource.id}.pdf`}
                className="btn btn-primary btn-sm"
              >
                <Download size={15} aria-hidden="true" />
                {t('education.downloadFileBtn')}
              </a>
            ) : null}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onClose}
              aria-label={t('common.close')}
            >
              <X size={16} />
              {t('common.close')}
            </button>
          </div>
        </div>
        <div className="viewer-body">
          {objectUrl ? (
            <iframe
              title={pickText(resource.title)}
              src={objectUrl}
              className="viewer-iframe"
            />
          ) : null}
          <p style={{ fontSize: '0.875rem', marginTop: '0.75rem', color: 'var(--color-text-muted)' }}>
            {pickText(resource.description)}
          </p>
        </div>
      </div>
    </div>
  );
}

