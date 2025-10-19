import { useState, useEffect } from 'react';
import { fetchCategories, fetchItems } from '../firebase/services';
import { menuData } from '../data/menuData';

export const useMenuData = () => {
  const [categories, setCategories] = useState(menuData.categories);
  const [items, setItems] = useState(menuData.items);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMenuData();
  }, []);

  const loadMenuData = async () => {
    setLoading(true);
    try {
      // Try to fetch from Firebase
      const firebaseCategories = await fetchCategories();
      const firebaseItems = await fetchItems();
      
      if (firebaseCategories.length > 0) {
        setCategories(firebaseCategories);
      }
      
      if (firebaseItems.length > 0) {
        // Convert items array to object grouped by categoryId
        const itemsObject = {};
        firebaseItems.forEach(item => {
          if (!itemsObject[item.categoryId]) {
            itemsObject[item.categoryId] = [];
          }
          itemsObject[item.categoryId].push(item);
        });
        setItems(itemsObject);
      }
    } catch (err) {
      console.error('Error loading menu data:', err);
      setError(err.message);
      // Fall back to local data
    } finally {
      setLoading(false);
    }
  };

  return {
    categories,
    items,
    loading,
    error,
    refreshData: loadMenuData
  };
};
