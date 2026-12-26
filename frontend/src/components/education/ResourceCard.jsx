import { CheckCircle2, Download, FileText, Globe, Trash2, Eye } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function ResourceCard({
  resource,
  isSavedOffline = false,
  isSaving = false,
  onSaveOffline,
  onRemoveOffline,
  onOpen,
}) {
  const { t, pickText } = useLanguage();

  return (
    <article className="card card-interactive card-body-stretch">
      <div className="row-between" style={{ marginBottom: '0.75rem' }}>
        <span className="badge badge-blue">
          {t(`education.categories.${resource.category}`)}
        </span>
        {isSavedOffline ? (
          <span className="badge badge-green">
            <CheckCircle2 size={13} aria-hidden="true" />
            {t('education.savedOffline')}
          </span>
        ) : (
          <span className="badge badge-neutral">{resource.fileSize}</span>
        )}
      </div>

      <h3 style={{ marginBottom: '0.45rem' }}>{pickText(resource.title)}</h3>
      <p style={{ fontSize: '0.9375rem', marginBottom: '0.85rem' }}>
        {pickText(resource.description)}
      </p>

      <div
        className="row-wrap"
        style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', gap: '0.85rem' }}
      >
        <span className="row-wrap" style={{ gap: '0.3rem' }}>
          <Globe size={14} aria-hidden="true" />
          {resource.language}
        </span>
        <span className="row-wrap" style={{ gap: '0.3rem' }}>
          <FileText size={14} aria-hidden="true" />
          PDF &bull; {resource.pages} {t('education.pages')}
        </span>
      </div>

      <div className="card-footer-push row-wrap" style={{ gap: '0.5rem' }}>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onOpen(resource)}
        >
          <Eye size={15} aria-hidden="true" />
          {isSavedOffline ? t('education.openOffline') : t('education.openResource')}
        </button>

        {isSavedOffline ? (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onRemoveOffline(resource)}
            title={t('common.remove')}
          >
            <Trash2 size={15} aria-hidden="true" />
            {t('common.remove')}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-outline-blue btn-sm"
            disabled={isSaving}
            onClick={() => onSaveOffline(resource)}
          >
            <Download size={15} aria-hidden="true" />
            {isSaving ? t('common.downloading') : t('education.downloadOffline')}
          </button>
        )}
      </div>
    </article>
  );
}

