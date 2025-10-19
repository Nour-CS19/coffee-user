/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

const MenuContext = createContext();

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within MenuProvider');
  }
  return context;
};

export const MenuProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState({});
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Categories from Firestore
  const fetchCategories = async () => {
    try {
      const categoriesSnap = await getDocs(collection(db, 'categories'));
      const categoryList = categoriesSnap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCategories(categoryList);
      return categoryList;
    } catch (error) {
      console.error('🔥 Error fetching categories:', error);
      return [];
    }
  };

  // ✅ Fetch Items from Firestore
  const fetchItems = async () => {
    try {
      const itemsSnap = await getDocs(collection(db, 'items'));
      const itemsByCategory = {};
      
      itemsSnap.docs.forEach(doc => {
        const data = doc.data();
        if (!itemsByCategory[data.categoryId]) {
          itemsByCategory[data.categoryId] = [];
        }
        itemsByCategory[data.categoryId].push({ id: doc.id, ...data });
      });
      
      setItems(itemsByCategory);
      return itemsByCategory;
    } catch (error) {
      console.error('🔥 Error fetching items:', error);
      return {};
    }
  };

  // ✅ Initial data fetch
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await Promise.all([fetchCategories(), fetchItems()]);
      setLoading(false);
    };

    fetchData();
  }, []);

  // ✅ Load Favorites from Local Storage
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(savedFavorites);
  }, []);

  // ✅ Get all items as a flat array
  const getAllItems = () => {
    const allItems = [];
    Object.values(items).forEach(categoryItems => {
      allItems.push(...categoryItems);
    });
    return allItems;
  };

  // ✅ Get items by category ID
  const getItemsByCategory = (categoryId) => {
    return items[categoryId] || [];
  };

  // ✅ Search items by name
  const searchItems = (searchTerm) => {
    if (!searchTerm.trim()) return getAllItems();
    
    const term = searchTerm.toLowerCase();
    return getAllItems().filter(item => 
      item.nameAr?.toLowerCase().includes(term) || 
      item.nameEn?.toLowerCase().includes(term) ||
      item.description?.toLowerCase().includes(term)
    );
  };

  // ✅ Toggle favorite status
  const toggleFavorite = (itemId) => {
    setFavorites(prev => {
      const updated = prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId];
      localStorage.setItem('favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // ✅ Get favorite items
  const getFavoriteItems = () => {
    return getAllItems().filter(item => favorites.includes(item.id));
  };

  // ✅ Check if item is favorite
  const isFavorite = (itemId) => {
    return favorites.includes(itemId);
  };

  const value = {
    categories,
    items,
    favorites,
    loading,
    fetchCategories,
    fetchItems,
    getAllItems,
    getItemsByCategory,
    searchItems,
    toggleFavorite,
    getFavoriteItems,
    isFavorite
  };

  return (
    <MenuContext.Provider value={value}>
      {children}
    </MenuContext.Provider>
  );
};