import { Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function SearchBar({ value, onChange, placeholder, ariaLabel, id }) {
  const { t } = useLanguage();

  return (
    <div className="search-bar">
      <Search size={19} className="search-bar-icon" aria-hidden="true" />
      <input
        id={id}
        type="search"
        className="search-bar-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || t('common.search')}
        aria-label={ariaLabel || placeholder || t('common.search')}
      />
      {value ? (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label={t('common.clear')}
        >
          <X size={16} />
        </button>
      ) : null}
    </div>
  );
}

