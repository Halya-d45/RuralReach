import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Leaf, Menu, User, X, LayoutDashboard, LogOut } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import LanguageSelector from '../common/LanguageSelector';
import OfflineIndicator from '../common/OfflineIndicator';
import ConfirmationModal from '../common/ConfirmationModal';

export default function Navbar() {
  const { t } = useLanguage();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);

  const navItems = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/schemes', label: t('nav.schemes') },
    { to: '/education', label: t('nav.education') },
    { to: '/community', label: t('nav.community') },
    { to: '/about', label: t('nav.about') },
  ];

  const closeMenu = () => setMenuOpen(false);

  const handleLogoutConfirm = () => {
    logout();
    setConfirmLogout(false);
    closeMenu();
    navigate('/');
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              <Leaf size={22} />
            </span>
            <span className="brand-text">
              <span>{t('common.appName')}</span>
              <span className="brand-sub">LifeGuide + Offline</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <LayoutDashboard size={15} aria-hidden="true" />
                {t('nav.dashboard')}
              </NavLink>
            ) : null}
          </nav>

          <div className="nav-actions">
            <span className="nav-desktop-only">
              <OfflineIndicator variant="pill" />
            </span>
            <span className="nav-desktop-only">
              <LanguageSelector />
            </span>
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="btn btn-outline btn-sm nav-desktop-only">
                  <User size={15} aria-hidden="true" />
                  {user?.fullName?.split(' ')[0] || t('nav.profile')}
                </Link>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm nav-desktop-only"
                  onClick={() => setConfirmLogout(true)}
                  aria-label={t('nav.logout')}
                  title={t('nav.logout')}
                >
                  <LogOut size={16} aria-hidden="true" />
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm nav-desktop-only">
                {t('nav.login')}
              </Link>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t('common.closeMenu') : t('common.menu')}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="mobile-drawer">
            <div className="container">
              <div className="mobile-drawer-links">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/eligibility"
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  onClick={closeMenu}
                >
                  {t('nav.eligibility')}
                </NavLink>
                <NavLink
                  to="/offline"
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  onClick={closeMenu}
                >
                  {t('nav.offline')}
                </NavLink>
                {isAuthenticated ? (
                  <>
                    <NavLink
                      to="/dashboard"
                      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                      onClick={closeMenu}
                    >
                      {t('nav.dashboard')}
                    </NavLink>
                    <NavLink
                      to="/profile"
                      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                      onClick={closeMenu}
                    >
                      {t('nav.profile')}
                    </NavLink>
                  </>
                ) : null}
              </div>

              <div className="row-between" style={{ marginBottom: '1rem' }}>
                <OfflineIndicator variant="pill" />
                <LanguageSelector compact />
              </div>

              {isAuthenticated ? (
                <button
                  type="button"
                  className="btn btn-outline btn-full"
                  onClick={() => setConfirmLogout(true)}
                >
                  <LogOut size={16} aria-hidden="true" />
                  {t('nav.logout')}
                </button>
              ) : (
                <div className="grid grid-2" style={{ gap: '0.75rem' }}>
                  <Link to="/login" className="btn btn-primary btn-full" onClick={closeMenu}>
                    {t('nav.login')}
                  </Link>
                  <Link to="/register" className="btn btn-outline btn-full" onClick={closeMenu}>
                    {t('nav.register')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </header>

      <OfflineIndicator variant="banner" />

      <ConfirmationModal
        isOpen={confirmLogout}
        title={t('auth.logoutConfirmTitle')}
        message={t('auth.logoutConfirmText')}
        confirmLabel={t('nav.logout')}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setConfirmLogout(false)}
      />
    </>
  );
}

