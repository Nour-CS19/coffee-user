import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useMenu } from '../context/MenuContext';
import '../styles/Menu.css';

const Menu = () => {
  const { t, language } = useLanguage();
  const { categories, getAllItems, getItemsByCategory, searchItems, loading } = useMenu();

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Filter and sort items
  const displayItems = searchTerm
    ? searchItems(searchTerm)
    : selectedCategory
      ? getItemsByCategory(selectedCategory)
      : getAllItems();

  const sortedItems = [...displayItems].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name':
        return language === 'ar'
          ? a.nameAr.localeCompare(b.nameAr)
          : a.nameEn.localeCompare(b.nameEn);
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      default:
        return 0;
    }
  });

  // Pagination for items
  const totalPages = Math.ceil(sortedItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = sortedItems.slice(startIndex, endIndex);

  // Pagination for categories
  const categoriesPerPage = 6;
  const totalCategoryPages = Math.ceil(categories.length / categoriesPerPage);
  const [currentCategoryPage, setCurrentCategoryPage] = useState(1);
  const categoryStartIndex = (currentCategoryPage - 1) * categoriesPerPage;
  const categoryEndIndex = categoryStartIndex + categoriesPerPage;
  const currentCategories = categories.slice(categoryStartIndex, categoryEndIndex);

  // Handlers
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setSearchTerm('');
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSearchTerm('');
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="menu-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>{t('جاري التحميل...', 'Loading...')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-page" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="menu-header">
        <div className="container">
          <h1 className="page-title">{t('قائمة الطعام', 'Our Menu')}</h1>
          <p className="page-subtitle">
            {t(
              'اكتشف مجموعتنا المتنوعة من المشروبات والأطعمة اللذيذة',
              'Discover our diverse collection of delicious drinks and food'
            )}
          </p>

          <div className="menu-controls">
            {/* Search Bar */}
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder={t('ابحث عن منتج...', 'Search for a product...')}
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="search-input"
              />
              {searchTerm && (
                <button
                  className="clear-search"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="sort-dropdown">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="default">{t('الترتيب الافتراضي', 'Default Order')}</option>
                <option value="price-asc">{t('السعر: من الأقل للأعلى', 'Price: Low to High')}</option>
                <option value="price-desc">{t('السعر: من الأعلى للأقل', 'Price: High to Low')}</option>
                <option value="name">{t('الاسم', 'Name')}</option>
                <option value="rating">{t('التقييم', 'Rating')}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Show Categories or Items based on selection */}
      {!selectedCategory && !searchTerm ? (
        /* Categories Grid */
        <div className="categories-section">
  <div className="container">
    <h2 className="section-title">{t('التصنيفات', 'Categories')}</h2>
    <div className="categories-grid">
      {currentCategories.map(category => {
        const categoryName = language === 'ar'
          ? category.name || category.nameEn
          : category.nameEn || category.name;

        return (
          <div
            key={category.id}
            className="category-card"
            onClick={() => handleCategoryChange(category.id)}
          >
            <div className="category-icon-wrapper">
              <span className="category-icon-large">{category.icon}</span>
            </div>
            <div className="category-info">
              <h3 className="category-name">{categoryName}</h3>

              <p className="category-count">
                {language === 'ar'
                  ? `${getItemsByCategory(category.id).length} منتج`
                  : `${getItemsByCategory(category.id).length} items`}
              </p>
            </div>
          </div>
        );
      })}
    </div>

    {totalCategoryPages > 1 && (
      <div className="pagination">
        {Array.from({ length: totalCategoryPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            className={`pagination-btn ${currentCategoryPage === page ? 'active' : ''}`}
            onClick={() => setCurrentCategoryPage(page)}
          >
            {page}
          </button>
        ))}
      </div>
    )}
  </div>
</div>

      ) : (
        /* Items Grid */
        <>
          <div className="back-button-section">
            <div className="container">
              <button 
                className="back-to-categories-btn"
                onClick={handleBackToCategories}
              >
                <span className="back-icon">{language === 'ar' ? '→' : '←'}</span>
                <span>{t('العودة للتصنيفات', 'Back to Categories')}</span>
              </button>
            </div>
          </div>

          <div className="items-section">
            <div className="container">
              {sortedItems.length > 0 ? (
                <>
                  <div className="items-grid">
                    {currentItems.map((item) => (
                      <div
                        key={item.id}
                        className="item-card"
                        onClick={() => setSelectedItem(item)}
                      >
                        <div className="item-image-wrapper">
                          {item.image ? (
                            <img src={item.image} alt={language === 'ar' ? item.nameAr : item.nameEn} />
                          ) : (
                            <div className="item-image-placeholder">
                              <span>☕</span>
                            </div>
                          )}
                          {item.badge && (
                            <span className="item-badge">{item.badge}</span>
                          )}
                        </div>

                        <div className="item-content">
                          <h3 className="item-name">
                            {language === 'ar' ? item.nameAr : item.nameEn}
                          </h3>
                          
                          {item.description && (
                            <p className="item-description">
                              {item.description.substring(0, 60)}...
                            </p>
                          )}

                          {item.rating && (
                            <div className="item-rating">
                              <span>⭐</span>
                              <span>{item.rating}</span>
                            </div>
                          )}

                          <div className="item-footer">
                            <span className="item-price">
                              {item.price} {t('ج.م', 'EGP')}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Items Pagination */}
                  {totalPages > 1 && (
                    <div className="pagination">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                          key={page}
                          className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="empty-state">
                  <span className="empty-icon">🔍</span>
                  <h3>{language === 'ar' ? 'لا توجد نتائج' : 'No Results Found'}</h3>
                  <p>{language === 'ar' ? 'جرب البحث عن شيء آخر' : 'Try searching for something else'}</p>
                  <button
                    className="reset-btn"
                    onClick={handleBackToCategories}
                  >
                    {language === 'ar' ? 'إعادة تعيين' : 'Reset'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Item Details Modal */}
      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="item-modal">
              {selectedItem.image ? (
                <div className="item-modal-image">
                  <img src={selectedItem.image} alt={language === 'ar' ? selectedItem.nameAr : selectedItem.nameEn} />
                  {selectedItem.badge && (
                    <span className="modal-badge">{selectedItem.badge}</span>
                  )}
                </div>
              ) : (
                <div className="item-modal-placeholder">
                  <span>☕</span>
                  {selectedItem.badge && (
                    <span className="modal-badge">{selectedItem.badge}</span>
                  )}
                </div>
              )}

              <div className="item-modal-content">
                <div className="modal-header-section">
                  <h2>{language === 'ar' ? selectedItem.nameAr : selectedItem.nameEn}</h2>
                  {selectedItem.size && (
                    <span className="modal-size">{selectedItem.size}</span>
                  )}
                </div>

                {selectedItem.rating && (
                  <div className="modal-rating">
                    <span className="rating-stars">⭐</span>
                    <span className="rating-value">{selectedItem.rating}</span>
                    <span className="rating-text">
                      {language === 'ar' ? 'تقييم ممتاز' : 'Excellent'}
                    </span>
                  </div>
                )}

                <p className="modal-description">{selectedItem.description}</p>

                {selectedItem.calories && (
                  <div className="modal-info">
                    <span className="info-icon">🔥</span>
                    <span>{selectedItem.calories} {language === 'ar' ? 'سعرة حرارية' : 'calories'}</span>
                  </div>
                )}

                <div className="modal-price-section">
                  <span className="modal-price">
                    {selectedItem.price} {language === 'ar' ? 'ج.م' : 'EGP'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
