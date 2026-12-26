import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, BookmarkCheck, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function SchemeCard({ scheme, isSaved = false, onToggleSave }) {
  const { t, pickText } = useLanguage();

  return (
    <article className="card card-interactive card-body-stretch">
      <div className="row-between" style={{ marginBottom: '0.75rem' }}>
        <span className="badge badge-green">
          {t(`schemes.categories.${scheme.category}`)}
        </span>
        <span className="badge badge-amber">{t('common.sampleDataBadge')}</span>
      </div>

      <h3 style={{ marginBottom: '0.5rem' }}>{pickText(scheme.title)}</h3>
      <p style={{ fontSize: '0.9375rem', marginBottom: '0.85rem' }}>
        {pickText(scheme.shortDescription)}
      </p>

      <div
        className="row-wrap"
        style={{
          fontSize: '0.8125rem',
          color: 'var(--color-text-secondary)',
          background: 'var(--color-bg)',
          padding: '0.55rem 0.75rem',
          borderRadius: '8px',
          border: '1px solid var(--color-border)',
        }}
      >
        <Users size={15} aria-hidden="true" style={{ color: 'var(--color-secondary)', flexShrink: 0 }} />
        <span>
          <strong>{t('schemes.eligibleFor')}:</strong> {pickText(scheme.eligibleCategoriesLabel)}
        </span>
      </div>

      <div className="card-footer-push row-between">
        <Link to={`/schemes/${scheme.id}`} className="btn btn-primary btn-sm">
          {t('common.viewDetails')}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>

        {onToggleSave ? (
          <button
            type="button"
            className={`btn btn-sm ${isSaved ? 'btn-saved' : 'btn-outline'}`}
            onClick={() => onToggleSave(scheme)}
            aria-pressed={isSaved}
          >
            {isSaved ? (
              <>
                <BookmarkCheck size={15} aria-hidden="true" />
                {t('common.saved')}
              </>
            ) : (
              <>
                <Bookmark size={15} aria-hidden="true" />
                {t('common.save')}
              </>
            )}
          </button>
        ) : null}
      </div>
    </article>
  );
}

