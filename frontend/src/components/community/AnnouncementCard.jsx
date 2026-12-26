import { Bookmark, BookmarkCheck, Calendar, MapPin, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function AnnouncementCard({ announcement, isSaved = false, onToggleSave }) {
  const { t, pickText } = useLanguage();

  return (
    <article
      className="card card-interactive card-body-stretch"
      style={
        announcement.priority === 'high'
          ? { borderLeft: '4px solid var(--color-secondary)' }
          : undefined
      }
    >
      <div className="row-between" style={{ marginBottom: '0.65rem' }}>
        <div className="row-wrap" style={{ gap: '0.4rem' }}>
          <span className="badge badge-blue">
            {t(`community.categories.${announcement.category}`)}
          </span>
          {announcement.priority === 'high' ? (
            <span className="badge badge-amber">
              <ShieldAlert size={13} aria-hidden="true" />
              {t('community.importantBadge')}
            </span>
          ) : null}
        </div>
        <span className="badge badge-neutral">{t('common.sampleDataBadge')}</span>
      </div>

      <h3 style={{ marginBottom: '0.45rem' }}>{pickText(announcement.title)}</h3>
      <p style={{ fontSize: '0.9375rem', marginBottom: '0.9rem' }}>
        {pickText(announcement.summary)}
      </p>

      <div
        className="row-wrap"
        style={{
          fontSize: '0.8125rem',
          color: 'var(--color-text-muted)',
          gap: '1rem',
        }}
      >
        <span className="row-wrap" style={{ gap: '0.3rem' }}>
          <Calendar size={14} aria-hidden="true" />
          {announcement.publishedOn}
        </span>
        <span className="row-wrap" style={{ gap: '0.3rem' }}>
          <MapPin size={14} aria-hidden="true" />
          {pickText(announcement.area)}
        </span>
      </div>

      <div className="card-footer-push row-between">
        <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
          <strong>{t('community.sourceLabel')}:</strong> {pickText(announcement.source)}
        </span>

        {onToggleSave ? (
          <button
            type="button"
            className={`btn btn-sm ${isSaved ? 'btn-saved' : 'btn-outline'}`}
            onClick={() => onToggleSave(announcement)}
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

