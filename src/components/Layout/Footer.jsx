
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import '../../styles/Footer.css';

const Footer = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const footerSections = {
    about: {
      titleAr: 'عن المقهى',
      titleEn: 'About Café',
      content: [
        { labelAr: 'قصتنا', labelEn: 'Our Story', path: '/about', icon: 'bi-book' },
        { labelAr: 'القائمة', labelEn: 'Menu', path: '/menu', icon: 'bi-cup-hot' },
        { labelAr: 'اتصل بنا', labelEn: 'Contact', path: '/contact', icon: 'bi-envelope' }
      ]
    },
    contact: {
      titleAr: 'التواصل',
      titleEn: 'Contact',
      items: [
        { icon: 'bi-geo-alt-fill', textAr: 'القاهرة، مصر', textEn: 'Cairo, Egypt' },
        { icon: 'bi-telephone-fill', text: '+20 123 456 789' },
        { icon: 'bi-envelope-fill', text: 'info@asalacafe.com' }
      ]
    },
    hours: {
      titleAr: 'ساعات العمل',
      titleEn: 'Working Hours',
      items: [
        { labelAr: 'السبت - الخميس', labelEn: 'Sat - Thu', time: '8 AM - 12 AM', icon: 'bi-clock' },
        { labelAr: 'الجمعة', labelEn: 'Friday', time: '2 PM - 12 AM', icon: 'bi-clock-fill' }
      ]
    }
  };

  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="container">
        <div className="row g-4">
          {/* Brand Section */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-section">
              <div className="footer-brand">
                <i className="bi bi-cup-hot-fill footer-logo-icon"></i>
                <h4>{t('مقهى الأصالة', 'Asala Café')}</h4>
              </div>
              <p className="footer-tagline">
                {t('تجربة قهوة لا تُنسى', 'An unforgettable coffee experience')}
              </p>
              <div className="social-links">
                <a href="#" className="social-icon" title="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#" className="social-icon" title="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" className="social-icon" title="Twitter">
                  <i className="bi bi-twitter"></i>
                </a>
                <a href="#" className="social-icon" title="WhatsApp">
                  <i className="bi bi-whatsapp"></i>
                </a>
              </div>
            </div>
          </div>

          {/* About Links */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-section">
              <h4 className="footer-title">
                <i className="bi bi-info-circle me-2"></i>
                {t(footerSections.about.titleAr, footerSections.about.titleEn)}
              </h4>
              <ul className="footer-links">
                {footerSections.about.content.map((item, idx) => (
                  <li key={idx}>
                    <button onClick={() => navigate(item.path)}>
                      <i className={`bi ${item.icon} me-2`}></i>
                      {t(item.labelAr, item.labelEn)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-section">
              <h4 className="footer-title">
                <i className="bi bi-telephone me-2"></i>
                {t(footerSections.contact.titleAr, footerSections.contact.titleEn)}
              </h4>
              <ul className="footer-info">
                {footerSections.contact.items.map((item, idx) => (
                  <li key={idx}>
                    <i className={`bi ${item.icon} info-icon`}></i>
                    <span>{item.text || t(item.textAr, item.textEn)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Working Hours */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-section">
              <h4 className="footer-title">
                <i className="bi bi-clock-history me-2"></i>
                {t(footerSections.hours.titleAr, footerSections.hours.titleEn)}
              </h4>
              <ul className="footer-info">
                {footerSections.hours.items.map((item, idx) => (
                  <li key={idx} className="hours-item">
                    <i className={`bi ${item.icon} info-icon`}></i>
                    <div>
                      <span className="hour-day">{t(item.labelAr, item.labelEn)}</span>
                      <span className="hour-time">{item.time}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start">
              <p>
                <i className="bi bi-c-circle me-1"></i>
                {currentYear} {t('مقهى الأصالة. جميع الحقوق محفوظة', 'Asala Café. All rights reserved')}
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <p className="footer-credits">
                {t('صُمم بكل', 'Designed with')} <i className="bi bi-heart-fill text-danger"></i> {t('للقهوة', 'for coffee')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;