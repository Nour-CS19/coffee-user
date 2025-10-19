import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const CategoryCard = ({ category, isActive, onClick, index }) => {
  const { t } = useLanguage();

  return (
    <div
      className={`category-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
      style={{
        '--color': category.color,
        '--delay': `${index * 0.1}s`
      }}
    >
      <div 
        className="category-image"
        style={{ backgroundImage: `url(${category.image})` }}
      >
        <div className="category-overlay">
          <span className="category-icon-large">{category.icon}</span>
        </div>
      </div>
      <div className="category-info">
        <h3>{t(category.nameAr, category.nameEn)}</h3>
        <p className="category-desc">
          {t(category.description.ar, category.description.en)}
        </p>
      </div>
    </div>
  );
};

export default CategoryCard;