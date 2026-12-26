import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="page-section">
      <div className="container">
        <div className="empty-state" style={{ padding: '4rem 1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--color-primary)', margin: 0 }}>404</h1>
          <h2 style={{ margin: 0 }}>{t('notFound.title')}</h2>
          <p style={{ maxWidth: 440, margin: 0 }}>{t('notFound.text')}</p>
          <Link to="/" className="btn btn-primary btn-lg" style={{ marginTop: '0.5rem' }}>
            <Home size={18} aria-hidden="true" />
            {t('notFound.backHome')}
          </Link>
        </div>
      </div>
    </section>
  );
}

