import { useState, useMemo } from 'react';

export const useSearch = (items, searchFields = ['nameAr', 'nameEn']) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return items;

    const term = searchTerm.toLowerCase();
    return items.filter(item => {
      return searchFields.some(field => {
        const value = item[field];
        return value && value.toLowerCase().includes(term);
      });
    });
  }, [items, searchTerm, searchFields]);

  return {
    searchTerm,
    setSearchTerm,
    filteredItems,
    hasSearch: searchTerm.trim().length > 0
  };
};
