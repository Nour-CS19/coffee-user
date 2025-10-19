import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const PriceRange = ({ min = 0, max = 200, onChange }) => {
  const { t } = useLanguage();
  const [range, setRange] = useState({ min, max });

  const handleChange = (type, value) => {
    const newRange = { ...range, [type]: parseInt(value) };
    setRange(newRange);
    if (onChange) onChange(newRange);
  };

  return (
    <div className="price-range">
      <h4>{t('نطاق السعر', 'Price Range')}</h4>
      
      <div className="range-inputs">
        <div className="range-input-group">
          <label>{t('من', 'From')}</label>
          <input
            type="number"
            value={range.min}
            onChange={(e) => handleChange('min', e.target.value)}
            min={min}
            max={range.max}
          />
        </div>
        
        <span className="range-separator">-</span>
        
        <div className="range-input-group">
          <label>{t('إلى', 'To')}</label>
          <input
            type="number"
            value={range.max}
            onChange={(e) => handleChange('max', e.target.value)}
            min={range.min}
            max={max}
          />
        </div>
      </div>
      
      <div className="range-slider">
        <input
          type="range"
          min={min}
          max={max}
          value={range.max}
          onChange={(e) => handleChange('max', e.target.value)}
          className="slider"
        />
      </div>
      
      <div className="range-display">
        {range.min} {t('ج.م', 'EGP')} - {range.max} {t('ج.م', 'EGP')}
      </div>
    </div>
  );
};

export default PriceRange;
