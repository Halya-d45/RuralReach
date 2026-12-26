import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  FileText,
  HardDriveDownload,
  Megaphone,
  Search,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useSaved } from '../context/SavedItemsContext';
import useOnlineStatus from '../hooks/useOnlineStatus';
import Sidebar from '../components/layout/Sidebar';

export default function Dashboard() {
  const { t, pickText } = useLanguage();
  const { user } = useAuth();
  const { savedSchemes, downloadedResources, savedNotices, recentSchemes } = useSaved();
  const isOnline = useOnlineStatus();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/schemes?search=${encodeURIComponent(q)}` : '/schemes');
  };

  const shortcuts = [
    {
      to: '/schemes',
      icon: FileText,
      color: 'green',
      title: t('dashboard.shortcutSchemesTitle'),
      desc: t('dashboard.shortcutSchemesDesc'),
    },
    {
      to: '/eligibility',
      icon: CheckSquare,
      color: 'blue',
      title: t('dashboard.shortcutEligibilityTitle'),
      desc: t('dashboard.shortcutEligibilityDesc'),
    },
    {
      to: '/education',
      icon: BookOpen,
      color: 'green',
      title: t('dashboard.shortcutEducationTitle'),
      desc: t('dashboard.shortcutEducationDesc'),
    },
    {
      to: '/community',
      icon: Megaphone,
      color: 'blue',
      title: t('dashboard.shortcutCommunityTitle'),
      desc: t('dashboard.shortcutCommunityDesc'),
    },
  ];

  return (
    <div className="container workspace-layout">
      <Sidebar />

      <main className="workspace-content stack" style={{ gap: '1.5rem' }}>
        <section className="welcome-banner">
          <div>
            <h1 style={{ fontSize: '1.85rem', marginBottom: '0.3rem' }}>
              {t('dashboard.welcome', { name: user?.fullName || 'Citizen' })}
            </h1>
            <p>{t('dashboard.welcomeSub')}</p>
          </div>
          <Link to="/offline" className="btn btn-sm" style={{ background: '#ffffff', color: 'var(--color-primary)' }}>
            {isOnline ? <Wifi size={16} aria-hidden="true" /> : <WifiOff size={16} aria-hidden="true" />}
            {isOnline ? t('common.online') : t('common.offline')}
          </Link>
        </section>

        <form onSubmit={handleSearch} className="card" style={{ padding: '1rem' }}>
          <div className="row-wrap" style={{ gap: '0.75rem' }}>
            <div style={{ flex: 1, minWidth: 220 }} className="search-bar">
              <Search size={19} className="search-bar-icon" aria-hidden="true" />
              <input
                type="search"
                className="search-bar-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t('dashboard.searchPlaceholder')}
                aria-label={t('dashboard.searchPlaceholder')}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg">
              {t('dashboard.searchBtn')}
            </button>
          </div>
        </form>

        <section>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
            {t('dashboard.shortcutsTitle')}
          </h2>
          <div className="grid grid-2">
            {shortcuts.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="shortcut-card">
                  <span className={`icon-box ${item.color === 'blue' ? 'icon-box-blue' : 'icon-box-green'}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="stat-row">
          <div className="stat-card">
            <div className="stat-value">{savedSchemes.length}</div>
            <div className="stat-label">{t('dashboard.savedSchemesCount')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{downloadedResources.length}</div>
            <div className="stat-label">{t('dashboard.savedResourcesCount')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{savedNotices.length}</div>
            <div className="stat-label">{t('dashboard.savedNoticesCount')}</div>
          </div>
        </section>

        <div className="grid grid-2">
          <section className="card stack">
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{t('dashboard.recentTitle')}</h2>
            {recentSchemes.length === 0 ? (
              <p style={{ fontSize: '0.9375rem', margin: 0 }}>{t('dashboard.recentEmpty')}</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack">
                {recentSchemes.map((item) => (
                  <li
                    key={item.id}
                    style={{
                      padding: '0.75rem',
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '10px',
                    }}
                  >
                    <Link
                      to={`/schemes/${item.id}`}
                      style={{ fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}
                    >
                      {pickText(item.title)}
                    </Link>
                    <span className="badge badge-green">
                      {t(`schemes.categories.${item.category}`)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card stack">
            <div className="row-between">
              <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{t('dashboard.offlineCardTitle')}</h2>
              <HardDriveDownload size={20} color="#157347" aria-hidden="true" />
            </div>
            <p style={{ fontSize: '0.9375rem', margin: 0 }}>
              {isOnline ? t('dashboard.offlineReadyDesc') : t('dashboard.offlineActiveDesc')}
            </p>
            <Link to="/offline" className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>
              {t('dashboard.manageOffline')}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}

