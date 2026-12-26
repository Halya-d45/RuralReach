import { Link } from 'react-router-dom';
import { Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="row-wrap" style={{ marginBottom: '0.75rem' }}>
              <span className="brand-mark" aria-hidden="true">
                <Leaf size={20} />
              </span>
              <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>
                {t('common.appName')}
              </span>
            </div>
            <p style={{ color: '#c4decf', fontSize: '0.9375rem', marginBottom: '0.75rem' }}>
              {t('footer.aboutText')}
            </p>
            <p style={{ color: '#9fc5b0', fontSize: '0.8125rem' }}>{t('footer.verifyNote')}</p>
          </div>

          <div>
            <h3 className="footer-heading">{t('footer.servicesTitle')}</h3>
            <ul className="footer-list">
              <li><Link to="/schemes">{t('nav.schemes')}</Link></li>
              <li><Link to="/eligibility">{t('nav.eligibility')}</Link></li>
              <li><Link to="/education">{t('nav.education')}</Link></li>
              <li><Link to="/community">{t('nav.community')}</Link></li>
              <li><Link to="/offline">{t('nav.offline')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t('footer.linksTitle')}</h3>
            <ul className="footer-list">
              <li><Link to="/">{t('nav.home')}</Link></li>
              <li><Link to="/about">{t('nav.about')}</Link></li>
              <li><Link to="/dashboard">{t('nav.dashboard')}</Link></li>
              <li><Link to="/login">{t('nav.login')}</Link></li>
              <li><Link to="/register">{t('nav.register')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t('footer.contactTitle')}</h3>
            <ul className="footer-list">
              <li className="row-wrap" style={{ gap: '0.5rem', flexWrap: 'nowrap' }}>
                <Mail size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>{t('footer.contactEmail')}</span>
              </li>
              <li className="row-wrap" style={{ gap: '0.5rem', flexWrap: 'nowrap' }}>
                <Phone size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>{t('footer.contactPhone')}</span>
              </li>
              <li className="row-wrap" style={{ gap: '0.5rem', flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                <MapPin size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{t('footer.contactAddress')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} {t('footer.rights')}</span>
          <span>
            <a href="https://www.india.gov.in/" target="_blank" rel="noreferrer">
              india.gov.in
            </a>{' '}
            &bull;{' '}
            <a href="https://www.myscheme.gov.in/" target="_blank" rel="noreferrer">
              myscheme.gov.in
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

