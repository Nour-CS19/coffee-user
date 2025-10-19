import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useMenu } from '../../context/MenuContext';

const ItemCard = ({ item, onClick, index }) => {
  const { t } = useLanguage();
  const { isFavorite, toggleFavorite } = useMenu();

  return (
    <div
      className="item-card"
      onClick={onClick}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {item.badge && (
        <span className="item-badge">{item.badge}</span>
      )}

      <button
        className={`favorite-btn ${isFavorite(item.id) ? 'active' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(item.id);
        }}
      >
        {isFavorite(item.id) ? '❤️' : '🤍'}
      </button>

      <div 
        className="item-image"
        style={{ backgroundImage: `url(${item.image})` }}
      />

      <div className="item-info">
        <div className="item-header">
          <h3>{t(item.nameAr, item.nameEn)}</h3>
          {item.size && <span className="item-size">{item.size}</span>}
        </div>

        {item.rating && (
          <div className="item-rating">
            <span className="rating-stars">⭐</span>
            <span className="rating-value">{item.rating}</span>
          </div>
        )}

        <p className="item-description">{item.description}</p>

        <div className="item-footer">
          <span className="item-price">{item.price} {t('ج.م', 'EGP')}</span>
          
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
