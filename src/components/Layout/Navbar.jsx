import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Home as HomeIcon,
  Menu as MenuIcon,
  Info as InfoIcon,
  Phone as PhoneIcon,
  Sun,
  Moon,
  Languages
} from 'lucide-react';
import '../../styles/Navbar.css';
import '../../styles/Languages.css';

export default function Navbar({ setCurrentPage, currentPage }) {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
    document.documentElement.setAttribute('dir', language === 'en' ? 'rtl' : 'ltr');
  };

  const navItems = [
    { id: 'home', label: t('الرئيسية', 'Home'), icon: <HomeIcon size={18} /> },
    { id: 'menu', label: t('قائمة الطعام', 'Menu'), icon: <MenuIcon size={18} /> },
    { id: 'about', label: t('عن المقهى', 'About'), icon: <InfoIcon size={18} /> },
    { id: 'contact', label: t('اتصل بنا', 'Contact'), icon: <PhoneIcon size={18} /> },
  ];

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-content">
          {/* Logo */}
          <div className="navbar-logo" onClick={() => setCurrentPage('home')}>
            <span className="logo-icon">☕</span>
            <span className="logo-text">{t('مقهى الأصالة', 'Asala Café')}</span>
          </div>

          {/* Menu */}
          <div className={`navbar-menu ${mobileOpen ? 'open' : ''}`}>
            {navItems.map(item => (
              <button
                key={item.id}
                className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileOpen(false);
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="navbar-actions">
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button className="language-toggle" onClick={toggleLanguage}>
              <Languages size={16} />
              {language === 'en' ? 'AR' : 'EN'}
            </button>

            <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
              ☰
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)}></div>}
    </>
  );
}
