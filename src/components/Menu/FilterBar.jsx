import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import '../../styles/FilterBar.css';

const FilterBar = ({ sortBy, onSortChange, itemsCount }) => {
  const { t } = useLanguage();

  const sortOptions = [
    { value: 'default', label: t('الترتيب الافتراضي', 'Default Order'), icon: '📋' },
    { value: 'price-asc', label: t('السعر: من الأقل للأعلى', 'Price: Low to High'), icon: '💰' },
    { value: 'price-desc', label: t('السعر: من الأعلى للأقل', 'Price: High to Low'), icon: '💎' },
    { value: 'name', label: t('الاسم', 'Name'), icon: '🔤' },
    { value: 'rating', label: t('التقييم', 'Rating'), icon: '⭐' }
  ];

  return (
    <div className="filter-bar">
      <div className="filter-bar-content">
        {/* Items Count */}
        <div className="filter-info">
          <div className="items-count-badge">
            <span className="count-icon">📊</span>
            <span className="count-text">
              {t(`عرض ${itemsCount} منتج`, `Showing ${itemsCount} items`)}
            </span>
          </div>
        </div>
        
        {/* Sort Controls */}
        <div className="filter-controls">
          <label htmlFor="sort-select" className="filter-label">
            <span className="label-icon">🔀</span>
            {t('ترتيب حسب:', 'Sort by:')}
          </label>
          <div className="select-wrapper">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="filter-select"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.icon} {option.label}
                </option>
              ))}
            </select>
            <span className="select-arrow">▼</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;