import { useState, useEffect } from 'react';

export const useLanguageHook = () => {
  const [language, setLanguage] = useState('ar');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'ar';
    setLanguage(savedLang);
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const t = (ar, en) => language === 'ar' ? ar : en;

  return {
    language,
    toggleLanguage,
    t,
    isRTL: language === 'ar'
  };
};
