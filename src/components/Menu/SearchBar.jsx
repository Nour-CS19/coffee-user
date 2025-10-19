// ============================================
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const SearchBar = ({ value, onChange }) => {
  const { t } = useLanguage();

  return (
    <div className="search-bar-container">
      <input
        type="text"
        className="search-input"
        placeholder={t('ابحث عن منتج...', 'Search for item...')}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <span className="search-icon">🔍</span>
    </div>
  );
};

export default SearchBar;