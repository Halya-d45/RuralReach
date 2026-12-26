import { Link } from 'react-router-dom';
import { FileText, HardDriveDownload, Layers, Server } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>{t('about.title')}</h1>
          <p className="page-header-subtitle">{t('about.subtitle')}</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container stack" style={{ gap: '1.5rem' }}>
          <div className="card">
            <h2 style={{ fontSize: '1.35rem' }}>{t('about.missionTitle')}</h2>
            <p style={{ fontSize: '1.02rem' }}>{t('about.missionText')}</p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>{t('about.modulesTitle')}</h2>
            <div className="grid grid-2">
              <div className="card stack">
                <span className="icon-box icon-box-green">
                  <HardDriveDownload size={24} aria-hidden="true" />
                </span>
                <h3 style={{ margin: 0 }}>{t('about.mod1Title')}</h3>
                <p style={{ margin: 0 }}>{t('about.mod1Text')}</p>
              </div>
              <div className="card stack">
                <span className="icon-box icon-box-blue">
                  <FileText size={24} aria-hidden="true" />
                </span>
                <h3 style={{ margin: 0 }}>{t('about.mod2Title')}</h3>
                <p style={{ margin: 0 }}>{t('about.mod2Text')}</p>
              </div>
            </div>
          </div>

          <div className="card stack">
            <div className="row-wrap">
              <span className="icon-box icon-box-blue">
                <Server size={22} aria-hidden="true" />
              </span>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{t('about.integrationTitle')}</h2>
            </div>
            <p style={{ margin: 0 }}>{t('about.integrationText')}</p>
            <div className="row-wrap">
              <span className="badge badge-green">React + Vite</span>
              <span className="badge badge-blue">Axios Service Layer</span>
              <span className="badge badge-green">Service Worker + IndexedDB</span>
              <span className="badge badge-blue">
                <Layers size={13} aria-hidden="true" /> English / Telugu i18n
              </span>
            </div>
          </div>

          <div className="row-wrap">
            <Link to="/schemes" className="btn btn-primary btn-lg">
              {t('home.ctaSchemes')}
            </Link>
            <Link to="/offline" className="btn btn-outline btn-lg">
              {t('nav.offline')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

