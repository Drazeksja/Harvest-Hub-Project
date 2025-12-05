/**
 * Chart Storage Utility
 * Manage shopping chart/favorites using localStorage
 */

const CHART_KEY = 'harvesthub_chart';
const FAVORITES_KEY = 'harvesthub_favorites';

/**
 * Storage helper
 */
const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Storage get error:', error);
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Storage set error:', error);
      return false;
    }
  },
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Storage remove error:', error);
      return false;
    }
  }
};

/**
 * Chart Management
 */
export const chartStorage = {
  // Get all chart items
  getItems: () => {
    return storage.get(CHART_KEY) || [];
  },

  // Add item to chart
  addItem: (item) => {
    const items = chartStorage.getItems();
    const existingIndex = items.findIndex(i => i.id === item.id && i.type === item.type);
    
    if (existingIndex > -1) {
      // Update quantity if item exists
      items[existingIndex].quantity = (items[existingIndex].quantity || 1) + 1;
    } else {
      // Add new item
      items.push({
        ...item,
        quantity: 1,
        addedAt: new Date().toISOString()
      });
    }
    
    return storage.set(CHART_KEY, items);
  },

  // Remove item from chart
  removeItem: (id, type) => {
    const items = chartStorage.getItems();
    const filtered = items.filter(item => !(item.id === id && item.type === type));
    return storage.set(CHART_KEY, filtered);
  },

  // Update item quantity
  updateQuantity: (id, type, quantity) => {
    const items = chartStorage.getItems();
    const index = items.findIndex(i => i.id === id && i.type === type);
    
    if (index > -1) {
      if (quantity <= 0) {
        items.splice(index, 1);
      } else {
        items[index].quantity = quantity;
      }
      return storage.set(CHART_KEY, items);
    }
    return false;
  },

  // Clear chart
  clearChart: () => {
    return storage.remove(CHART_KEY);
  },

  // Get chart count
  getCount: () => {
    const items = chartStorage.getItems();
    return items.reduce((total, item) => total + (item.quantity || 1), 0);
  },

  // Get chart total
  getTotal: () => {
    const items = chartStorage.getItems();
    return items.reduce((total, item) => {
      const price = item.harga || 0;
      const quantity = item.quantity || 1;
      return total + (price * quantity);
    }, 0);
  }
};

/**
 * Favorites Management
 */
export const favoritesStorage = {
  // Get all favorites
  getItems: () => {
    return storage.get(FAVORITES_KEY) || [];
  },

  // Add to favorites
  addItem: (item) => {
    const items = favoritesStorage.getItems();
    const exists = items.some(i => i.id === item.id && i.type === item.type);
    
    if (!exists) {
      items.push({
        ...item,
        favoritedAt: new Date().toISOString()
      });
      return storage.set(FAVORITES_KEY, items);
    }
    return false;
  },

  // Remove from favorites
  removeItem: (id, type) => {
    const items = favoritesStorage.getItems();
    const filtered = items.filter(item => !(item.id === id && item.type === type));
    return storage.set(FAVORITES_KEY, filtered);
  },

  // Toggle favorite
  toggleItem: (item) => {
    const items = favoritesStorage.getItems();
    const exists = items.some(i => i.id === item.id && i.type === item.type);
    
    if (exists) {
      return favoritesStorage.removeItem(item.id, item.type);
    } else {
      return favoritesStorage.addItem(item);
    }
  },

  // Check if item is favorited
  isFavorited: (id, type) => {
    const items = favoritesStorage.getItems();
    return items.some(item => item.id === id && item.type === type);
  },

  // Clear all favorites
  clearFavorites: () => {
    return storage.remove(FAVORITES_KEY);
  },

  // Get favorites count
  getCount: () => {
    return favoritesStorage.getItems().length;
  },

  // Get favorites by type
  getByType: (type) => {
    const items = favoritesStorage.getItems();
    return items.filter(item => item.type === type);
  }
};