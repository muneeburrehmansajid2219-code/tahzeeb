import React, { createContext, useContext, useState, useEffect } from 'react';
import { onSnapshot, getDocs, addDoc, doc, setDoc } from 'firebase/firestore';
import { db, menuCollection, isFirebaseConfigured } from '../firebase';
import { MenuItem, CategoryId, Category } from '../types';
import { CATEGORIES as DEFAULT_CATEGORIES, INITIAL_MENU_SEED } from '../data/menuData';

interface MenuContextType {
  menuItems: MenuItem[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  isConfigured: boolean;
  seedFirestoreMenu: () => Promise<void>;
  refreshMenu: () => Promise<void>;
  addNewMenuItem: (itemData: Omit<MenuItem, 'id'>) => Promise<void>;
  updateMenuItem: (id: string, updatedData: Partial<MenuItem>) => Promise<void>;
  deleteMenuItem: (id: string) => Promise<void>;
  toggleItemAvailability: (id: string, currentStatus: boolean) => Promise<void>;
  addCategory: (name: string) => void;
  deleteCategory: (id: string) => void;
  updateCategory: (id: string, newName: string) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem('tahzeeb_menu');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_MENU_SEED;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const saved = localStorage.getItem('tahzeeb_categories');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_CATEGORIES;
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isConfigured = isFirebaseConfigured();

  // Save menuItems to localStorage if not using Firebase or as offline backup
  const saveLocalMenuItems = (items: MenuItem[]) => {
    try {
      localStorage.setItem('tahzeeb_menu', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save menu items to localStorage:', e);
    }
  };

  // Helper to map category id to human readable label
  const getCategoryLabel = (catId: string): string => {
    const found = categories.find((c) => c.id === catId);
    return found ? found.name : 'Gourmet Selection';
  };

  // Save categories to localStorage
  const saveCategories = (newCats: Category[]) => {
    setCategories(newCats);
    try {
      localStorage.setItem('tahzeeb_categories', JSON.stringify(newCats));
    } catch (e) {
      console.error('Failed to save categories to localStorage:', e);
    }
  };

  const addCategory = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const slug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `cat-${Date.now()}`;
    // Check if exists
    if (categories.some(c => c.id === slug || c.name.toLowerCase() === trimmed.toLowerCase())) {
      throw new Error(`Category "${trimmed}" already exists!`);
    }
    const newCat: Category = { id: slug, name: trimmed };
    saveCategories([...categories, newCat]);
  };

  const deleteCategory = (id: string) => {
    if (id === 'all') {
      throw new Error("Cannot delete 'All Menu' master category.");
    }
    const updated = categories.filter(c => c.id !== id);
    saveCategories(updated);
  };

  const updateCategory = (id: string, newName: string) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    const updated = categories.map(c => c.id === id ? { ...c, name: trimmed } : c);
    saveCategories(updated);
  };

  // Real-time Firestore subscription to "menu" collection
  useEffect(() => {
    let unsubscribe: () => void = () => {};

    if (!isConfigured) {
      setLoading(false);
      setError("Firebase keys not configured yet. Please update firebase.js with your credentials.");
      // Optional: keep fallback seed items so the customer website layout is visible during preview
      setMenuItems(INITIAL_MENU_SEED);
      return;
    }

    try {
      setLoading(true);
      unsubscribe = onSnapshot(
        menuCollection,
        (snapshot) => {
          const items: MenuItem[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            const item: MenuItem = {
              id: docSnap.id,
              name: data.name || 'Untitled Menu Item',
              category: (data.category as CategoryId) || 'cakes',
              categoryLabel: data.categoryLabel || getCategoryLabel(data.category),
              description: data.description || '',
              price: typeof data.price === 'number' ? data.price : parseFloat(data.price) || 0,
              image: data.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
              available: data.available !== undefined ? Boolean(data.available) : true,
              featured: data.featured !== undefined ? Boolean(data.featured) : false,
              isPopular: data.isPopular !== undefined ? Boolean(data.isPopular) : Boolean(data.featured),
              isBestseller: data.isBestseller !== undefined ? Boolean(data.isBestseller) : false,
              isNew: data.isNew !== undefined ? Boolean(data.isNew) : false,
              rating: data.rating ? Number(data.rating) : 4.9,
              reviewCount: data.reviewCount ? Number(data.reviewCount) : 120,
              prepTime: data.prepTime || '15-20 mins',
              options: Array.isArray(data.options) ? data.options : [],
              weightOrSize: data.weightOrSize || '',
              tags: Array.isArray(data.tags) ? data.tags : [],
            };

            items.push(item);
          });

          // If collection is empty, fallback to INITIAL_MENU_SEED so products (cakes, pizza) are displayed
          if (items.length === 0) {
            setMenuItems(INITIAL_MENU_SEED);
          } else {
            setMenuItems(items);
          }
          setLoading(false);
          setError(null);
        },
        (err) => {
          console.warn("Firestore onSnapshot notice:", err.message);
          setMenuItems(INITIAL_MENU_SEED);
          setError(null);
          setLoading(false);
        }
      );
    } catch (err: any) {
      console.warn("Firebase connection notice:", err.message);
      setMenuItems(INITIAL_MENU_SEED);
      setError(null);
      setLoading(false);
    }

    return () => unsubscribe();
  }, [isConfigured]);

  // Seed Firestore menu collection helper
  const seedFirestoreMenu = async () => {
    if (!isConfigured) {
      alert("Please paste your valid Firebase configuration keys in firebase.js first!");
      return;
    }
    try {
      setLoading(true);
      for (const item of INITIAL_MENU_SEED) {
        const itemRef = doc(db, 'menu', item.id);
        await setDoc(itemRef, {
          name: item.name,
          category: item.category,
          categoryLabel: item.categoryLabel || getCategoryLabel(item.category),
          description: item.description,
          price: item.price,
          image: item.image,
          available: item.available ?? true,
          featured: item.featured ?? item.isPopular ?? false,
          isPopular: item.isPopular ?? false,
          isBestseller: item.isBestseller ?? false,
          isNew: item.isNew ?? false,
          rating: item.rating ?? 4.9,
          reviewCount: item.reviewCount ?? 100,
          prepTime: item.prepTime ?? '15 mins',
          options: item.options || [],
          tags: item.tags || []
        });
      }
      setLoading(false);
    } catch (err: any) {
      console.error("Failed to seed Firestore menu:", err);
      setError("Failed to seed Firestore menu: " + err.message);
      setLoading(false);
    }
  };

  const addNewMenuItem = async (itemData: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...itemData,
      id: 'item-' + Date.now(),
      categoryLabel: itemData.categoryLabel || getCategoryLabel(itemData.category),
      available: itemData.available ?? true,
      featured: itemData.featured ?? false,
      rating: 4.9,
      reviewCount: 1,
    };

    // Always update local state immediately so user sees changes instantly
    setMenuItems((prev) => {
      const updated = [newItem, ...prev];
      saveLocalMenuItems(updated);
      return updated;
    });

    if (!isConfigured) return;

    try {
      const docRef = await addDoc(menuCollection, {
        ...itemData,
        categoryLabel: itemData.categoryLabel || getCategoryLabel(itemData.category),
        available: itemData.available ?? true,
        featured: itemData.featured ?? false,
        rating: itemData.rating || 4.9,
        reviewCount: itemData.reviewCount || 10,
        createdAt: Date.now()
      });
      console.log("Added new menu item to Firestore with ID:", docRef.id);
    } catch (err: any) {
      console.error("Failed to add menu item to Firestore:", err);
      throw err;
    }
  };

  const updateMenuItem = async (id: string, updatedData: Partial<MenuItem>) => {
    setMenuItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id
          ? {
              ...item,
              ...updatedData,
              categoryLabel: updatedData.category
                ? getCategoryLabel(updatedData.category)
                : item.categoryLabel,
            }
          : item
      );
      saveLocalMenuItems(updated);
      return updated;
    });

    if (!isConfigured) return;

    try {
      const { updateDoc } = await import('firebase/firestore');
      const payload: any = { ...updatedData };
      if (updatedData.category) {
        payload.categoryLabel = getCategoryLabel(updatedData.category);
      }
      await updateDoc(doc(db, 'menu', id), payload);
      console.log("Updated menu item in Firestore ID:", id);
    } catch (err: any) {
      console.error("Failed to update menu item in Firestore:", err);
      throw err;
    }
  };

  const deleteMenuItem = async (id: string) => {
    setMenuItems((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveLocalMenuItems(updated);
      return updated;
    });
    if (!isConfigured) return;
    try {
      const { deleteDoc } = await import('firebase/firestore');
      await deleteDoc(doc(db, 'menu', id));
    } catch (err: any) {
      console.error("Failed to delete menu item from Firestore:", err);
      throw err;
    }
  };

  const toggleItemAvailability = async (id: string, currentStatus: boolean) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, available: !currentStatus } : item
      )
    );
    if (!isConfigured) return;
    try {
      const { updateDoc } = await import('firebase/firestore');
      await updateDoc(doc(db, 'menu', id), {
        available: !currentStatus
      });
    } catch (err: any) {
      console.error("Failed to update availability in Firestore:", err);
      throw err;
    }
  };

  const refreshMenu = async () => {
    if (!isConfigured) return;
    try {
      const snapshot = await getDocs(menuCollection);
      const items: MenuItem[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        items.push({
          id: docSnap.id,
          name: data.name || '',
          category: data.category || 'cakes',
          categoryLabel: data.categoryLabel || getCategoryLabel(data.category),
          description: data.description || '',
          price: Number(data.price) || 0,
          image: data.image || '',
          available: data.available !== undefined ? Boolean(data.available) : true,
          featured: data.featured !== undefined ? Boolean(data.featured) : false,
          isPopular: data.isPopular !== undefined ? Boolean(data.isPopular) : false,
          isBestseller: Boolean(data.isBestseller),
          isNew: Boolean(data.isNew),
          rating: Number(data.rating) || 4.9,
          reviewCount: Number(data.reviewCount) || 100,
          prepTime: data.prepTime || '15 mins',
          options: data.options || [],
          tags: data.tags || []
        });
      });
      if (items.length > 0) {
        setMenuItems(items);
      }
    } catch (err: any) {
      console.error("Refresh menu error:", err);
    }
  };

  return (
    <MenuContext.Provider
      value={{
        menuItems,
        categories,
        loading,
        error,
        isConfigured,
        seedFirestoreMenu,
        refreshMenu,
        addNewMenuItem,
        updateMenuItem,
        deleteMenuItem,
        toggleItemAvailability,
        addCategory,
        deleteCategory,
        updateCategory,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};
