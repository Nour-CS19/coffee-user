import React from 'react';
import { useMenu } from '../../context/MenuContext';

const FavoriteButton = ({ itemId, className = '' }) => {
  const { isFavorite, toggleFavorite } = useMenu();
  const isFav = isFavorite(itemId);

  return (
    <button
      className={`favorite-button ${isFav ? 'active' : ''} ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(itemId);
      }}
      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isFav ? '❤️' : '🤍'}
    </button>
  );
};

export default FavoriteButton;