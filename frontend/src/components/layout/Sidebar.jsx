import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  CheckSquare,
  FileText,
  HardDriveDownload,
  LayoutDashboard,
  Megaphone,
  User,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Sidebar() {
  const { t } = useLanguage();

  const items = [
    { to: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
    { to: '/schemes', label: t('nav.schemes'), icon: FileText },
    { to: '/eligibility', label: t('nav.eligibility'), icon: CheckSquare },
    { to: '/education', label: t('nav.education'), icon: BookOpen },
    { to: '/community', label: t('nav.community'), icon: Megaphone },
    { to: '/offline', label: t('nav.offline'), icon: HardDriveDownload },
    { to: '/profile', label: t('nav.profile'), icon: User },
  ];

  return (
    <aside className="sidebar" aria-label={t('nav.workspace')}>
      <div className="sidebar-title">{t('nav.workspace')}</div>
      <nav className="sidebar-nav">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

