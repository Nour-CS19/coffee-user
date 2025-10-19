import React from 'react';
import { useLanguage } from '../context/LanguageContext'; // make sure this exists

export default function Home() {
  const { t, language } = useLanguage();

  return (
    <div className="home-page" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="py-5 bg-light text-center hero-section">
        <div className="container">
          <h1 className="display-4 fw-bold text-primary">
            {t('مرحبًا بكم في مقهى أصالة', 'Welcome to Asala Café')}
          </h1>
          <p className="lead mt-3">
            {t('استمتع بأفضل المشروبات والحلويات 🍰☕', 'Enjoy the finest drinks and desserts 🍰☕')}
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-5 categories-section">
        <div className="container">
          <h2 className="mb-4 text-center section-title">
            {t('تصفح التصنيفات', 'Browse Categories')}
          </h2>
          <div className="row g-4">
            {/* Example static category cards */}
            <div className="col-12 col-md-4">
              <div className="card h-100 shadow-sm category-card">
                <img
                  src="https://via.placeholder.com/400x250"
                  className="card-img-top"
                  alt={t('قهوة', 'Coffee')}
                />
                <div className="card-body">
                  <h5 className="card-title">{t('قهوة', 'Coffee')}</h5>
                  <p className="card-text">
                    {t('أنواع القهوة الساخنة والباردة اللذيذة.', 'Delicious hot and cold coffee varieties.')}
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="card h-100 shadow-sm category-card">
                <img
                  src="https://via.placeholder.com/400x250"
                  className="card-img-top"
                  alt={t('حلويات', 'Desserts')}
                />
                <div className="card-body">
                  <h5 className="card-title">{t('حلويات', 'Desserts')}</h5>
                  <p className="card-text">
                    {t('حلويات طازجة تُحضّر يوميًا.', 'Fresh desserts made daily.')}
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="card h-100 shadow-sm category-card">
                <img
                  src="https://via.placeholder.com/400x250"
                  className="card-img-top"
                  alt={t('سناكس', 'Snacks')}
                />
                <div className="card-body">
                  <h5 className="card-title">{t('سناكس', 'Snacks')}</h5>
                  <p className="card-text">
                    {t('لقيمات مثالية مع مشروبك.', 'Perfect small bites to go with your drink.')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Page-specific CSS */}
      <style jsx="true">{`
        .home-page .hero-section {
          background: linear-gradient(90deg, #f8f9fa 0%, #ffffff 100%);
        }

        .home-page .section-title {
          font-weight: 700;
          color: #2c3e50;
        }

        .home-page .category-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: none;
          border-radius: 15px;
          overflow: hidden;
          text-align: ${language === 'ar' ? 'right' : 'left'};
        }

        .home-page .category-card img {
          height: 220px;
          object-fit: cover;
        }

        .home-page .category-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        }

        .home-page .card-title {
          font-weight: 600;
          color: #2c3e50;
        }

        .home-page .card-text {
          color: #6c757d;
          font-size: 0.95rem;
        }
      `}</style>
    </div>
  );
}
