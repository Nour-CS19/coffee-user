import { 
    collection, 
    getDocs, 
    doc, 
    getDoc,
    query, 
    where,
    orderBy,
  } from 'firebase/firestore';
  import { db } from './config';
  
  // Fetch all categories
  export const fetchCategories = async () => {
    try {
      const q = query(collection(db, 'categories'), orderBy('order', 'asc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  };
  
  // Fetch all items
  export const fetchItems = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'items'));
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching items:', error);
      return [];
    }
  };
  
  // Fetch items by category
  export const fetchItemsByCategory = async (categoryId) => {
    try {
      const q = query(
        collection(db, 'items'),
        where('categoryId', '==', categoryId)
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching items by category:', error);
      return [];
    }
  };
  
  // Fetch single item
  export const fetchItem = async (itemId) => {
    try {
      const docRef = doc(db, 'items', itemId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      console.error('Error fetching item:', error);
      return null;
    }
  };
  
  // Search items
  export const searchItems = async (searchTerm) => {
    try {
      const snapshot = await getDocs(collection(db, 'items'));
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      return items.filter(item => 
        item.nameAr?.includes(searchTerm) || 
        item.nameEn?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.includes(searchTerm)
      );
    } catch (error) {
      console.error('Error searching items:', error);
      return [];
    }
  };
  