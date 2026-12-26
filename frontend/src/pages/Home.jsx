import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  FileText,
  Globe,
  HardDriveDownload,
  Megaphone,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  const features = [
    {
      icon: FileText,
      color: 'green',
      title: t('home.feature1Title'),
      desc: t('home.feature1Desc'),
      to: '/schemes',
    },
    {
      icon: CheckSquare,
      color: 'blue',
      title: t('home.feature2Title'),
      desc: t('home.feature2Desc'),
      to: '/eligibility',
    },
    {
      icon: HardDriveDownload,
      color: 'green',
      title: t('home.feature3Title'),
      desc: t('home.feature3Desc'),
      to: '/offline',
    },
    {
      icon: Globe,
      color: 'blue',
      title: t('home.feature4Title'),
      desc: t('home.feature4Desc'),
      to: '/profile',
    },
    {
      icon: BookOpen,
      color: 'green',
      title: t('home.feature5Title'),
      desc: t('home.feature5Desc'),
      to: '/education',
    },
    {
      icon: Megaphone,
      color: 'blue',
      title: t('home.feature6Title'),
      desc: t('home.feature6Desc'),
      to: '/community',
    },
  ];

  const steps = [
    { num: '1', title: t('home.step1Title'), desc: t('home.step1Desc') },
    { num: '2', title: t('home.step2Title'), desc: t('home.step2Desc') },
    { num: '3', title: t('home.step3Title'), desc: t('home.step3Desc') },
  ];

  const reasons = [
    { icon: WifiOff, title: t('home.why1Title'), desc: t('home.why1Desc') },
    { icon: CheckCircle2, title: t('home.why2Title'), desc: t('home.why2Desc') },
    { icon: Smartphone, title: t('home.why3Title'), desc: t('home.why3Desc') },
    { icon: ShieldCheck, title: t('home.why4Title'), desc: t('home.why4Desc') },
  ];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-green" style={{ marginBottom: '1rem' }}>
              {t('home.heroBadge')}
            </span>
            <h1 className="hero-title">{t('home.heroTitle')}</h1>
            <p className="hero-description">{t('home.heroDescription')}</p>

            <div className="hero-actions">
              <Link to="/schemes" className="btn btn-primary btn-lg">
                <FileText size={19} aria-hidden="true" />
                {t('home.ctaSchemes')}
              </Link>
              <Link to="/education" className="btn btn-outline-blue btn-lg">
                <BookOpen size={19} aria-hidden="true" />
                {t('home.ctaEducation')}
              </Link>
            </div>

            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <CheckCircle2 size={17} color="#157347" aria-hidden="true" />
                {t('home.trustOffline')}
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={17} color="#157347" aria-hidden="true" />
                {t('home.trustLanguages')}
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={17} color="#157347" aria-hidden="true" />
                {t('home.trustSimple')}
              </span>
            </div>
          </div>

          <aside className="hero-panel" aria-label={t('home.panelTitle')}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{t('home.panelTitle')}</h2>
            <p style={{ fontSize: '0.9375rem', margin: 0 }}>{t('home.panelSubtitle')}</p>

            <ul className="hero-panel-list">
              <li>
                <Link to="/schemes" className="hero-panel-item" style={{ textDecoration: 'none' }}>
                  <span className="icon-box icon-box-green">
                    <FileText size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <strong style={{ color: 'var(--color-text)', display: 'block' }}>
                      {t('home.panelItem1Title')}
                    </strong>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                      {t('home.panelItem1Desc')}
                    </span>
                  </div>
                </Link>
              </li>
              <li>
                <Link to="/eligibility" className="hero-panel-item" style={{ textDecoration: 'none' }}>
                  <span className="icon-box icon-box-blue">
                    <CheckSquare size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <strong style={{ color: 'var(--color-text)', display: 'block' }}>
                      {t('home.panelItem2Title')}
                    </strong>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                      {t('home.panelItem2Desc')}
                    </span>
                  </div>
                </Link>
              </li>
              <li>
                <Link to="/offline" className="hero-panel-item" style={{ textDecoration: 'none' }}>
                  <span className="icon-box icon-box-green">
                    <HardDriveDownload size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <strong style={{ color: 'var(--color-text)', display: 'block' }}>
                      {t('home.panelItem3Title')}
                    </strong>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                      {t('home.panelItem3Desc')}
                    </span>
                  </div>
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading center">
            <h2>{t('home.featuresTitle')}</h2>
            <p>{t('home.featuresSubtitle')}</p>
          </div>

          <div className="grid grid-3">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <article key={feat.title} className="card card-interactive card-body-stretch">
                  <span
                    className={`icon-box ${feat.color === 'blue' ? 'icon-box-blue' : 'icon-box-green'}`}
                    style={{ marginBottom: '1rem' }}
                  >
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3>{feat.title}</h3>
                  <p style={{ fontSize: '0.9375rem' }}>{feat.desc}</p>
                  <div className="card-footer-push">
                    <Link
                      to={feat.to}
                      className="row-wrap"
                      style={{ gap: '0.35rem', fontWeight: 600, fontSize: '0.9375rem' }}
                    >
                      {t('common.open')}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading center">
            <h2>{t('home.howTitle')}</h2>
            <p>{t('home.howSubtitle')}</p>
          </div>

          <div className="grid grid-3">
            {steps.map((step) => (
              <div key={step.num} className="card step-card">
                <span className="step-number">{step.num}</span>
                <h3 style={{ marginBottom: 0 }}>{step.title}</h3>
                <p style={{ fontSize: '0.9375rem', margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading center">
            <h2>{t('home.whyTitle')}</h2>
            <p>{t('home.whySubtitle')}</p>
          </div>

          <div className="why-list">
            {reasons.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="why-item">
                  <span className="icon-box icon-box-green">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 style={{ marginBottom: '0.25rem', fontSize: '1.05rem' }}>{item.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.9375rem' }}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="notice notice-info" style={{ marginTop: '2rem' }}>
            <ShieldCheck size={20} className="notice-icon" aria-hidden="true" />
            <p>{t('common.sampleDataNotice')}</p>
          </div>
        </div>
      </section>
    </>
  );
}

