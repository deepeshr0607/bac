import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { wishlistAPI } from '../services/api';

const WishlistContext = createContext(null);

const STORAGE_KEY = 'brickbase_wishlist';

// Load from localStorage as fallback / initial load
function loadLocal() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? new Set(JSON.parse(saved)) : new Set();
  } catch { return new Set(); }
}

function saveLocal(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

export function WishlistProvider({ children }) {
  const [savedIds, setSavedIds] = useState(() => loadLocal());

  // Sync with backend on mount (if user is logged in)
  useEffect(() => {
    const token = localStorage.getItem('brickbase_token');
    if (token) {
      wishlistAPI.getAll().then(ids => {
        if (Array.isArray(ids) && ids.length > 0) {
          const idSet = new Set(ids);
          setSavedIds(idSet);
          saveLocal(idSet);
        }
      }).catch(() => {});
    }
  }, []);

  const toggleSave = useCallback(async (propertyId) => {
    const token = localStorage.getItem('brickbase_token');
    
    setSavedIds(prev => {
      const next = new Set(prev);
      if (next.has(propertyId)) {
        next.delete(propertyId);
        // Sync with backend
        if (token) wishlistAPI.remove(propertyId).catch(() => {});
      } else {
        next.add(propertyId);
        // Sync with backend
        if (token) wishlistAPI.add(propertyId).catch(() => {});
      }
      saveLocal(next);
      return next;
    });
  }, []);

  const isSaved = useCallback((propertyId) => savedIds.has(propertyId), [savedIds]);

  const savedCount = savedIds.size;

  const clearAll = useCallback(async () => {
    const token = localStorage.getItem('brickbase_token');
    setSavedIds(new Set());
    localStorage.removeItem(STORAGE_KEY);
    if (token) wishlistAPI.clearAll().catch(() => {});
  }, []);

  return (
    <WishlistContext.Provider value={{ savedIds, toggleSave, isSaved, savedCount, clearAll }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
