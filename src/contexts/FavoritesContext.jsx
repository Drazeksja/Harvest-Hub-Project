import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from './AuthContext';
import obatData from '../data/obat';
import alatData from '../data/alat';
import { penyakitData } from '../data/penyakit';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadFavorites();
      const unsubscribe = subscribeToFavorites();
      return () => {
        if (unsubscribe) unsubscribe();
      };
    } else {
      setFavorites([]);
      setLoading(false);
    }
  }, [user]);

  const loadFavorites = async () => {
    if (!user) return;

    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', user.id)
        .order('favorited_at', { ascending: false });

      if (error) throw error;

      // Fetch actual item data
      const favoritesWithData = await Promise.all(
        (data || []).map(async (fav) => {
          // Try fetching from Supabase first
          let { data: itemData } = await supabase
            .from(fav.item_type)
            .select('*')
            .eq('id', fav.item_id)
            .single();

          // If not found in Supabase (or error), check local data
          if (!itemData) {
            if (fav.item_type === 'obat') {
              itemData = obatData.find(item => item.id == fav.item_id);
            } else if (fav.item_type === 'alat') {
              itemData = alatData.find(item => item.id == fav.item_id);
            } else if (fav.item_type === 'penyakit') {
              itemData = penyakitData.find(item => item.id == fav.item_id);
            }
          }

          return itemData ? {
            ...itemData,
            type: fav.item_type,
            favoritedAt: fav.favorited_at,
            favoriteId: fav.id
          } : null;
        })
      );

      setFavorites(favoritesWithData.filter(Boolean));
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  // Real-time subscription
  const subscribeToFavorites = () => {
    if (!user) return;

    const subscription = supabase
      .channel('favorites_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'favorites',
          filter: `user_id=eq.${user.id}`
        },
        (payload) => {
          console.log('Favorite changed:', payload);
          
          // Handle realtime updates optimistically
          if (payload.eventType === 'INSERT') {
            // Add new favorite to state immediately
            loadFavorites();
          } else if (payload.eventType === 'DELETE') {
            // Remove from state immediately
            setFavorites(prev => 
              prev.filter(fav => fav.favoriteId !== payload.old.id)
            );
          } else {
            // For UPDATE or other events, reload
            loadFavorites();
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  };

  const addFavorite = async (item) => {
    if (!user) {
      throw new Error('Please login first');
    }

    try {
      // Optimistic update - add to state immediately
      const tempFavorite = {
        ...item,
        favoriteId: `temp-${Date.now()}`,
        favoritedAt: new Date().toISOString()
      };
      setFavorites(prev => [tempFavorite, ...prev]);

      const { data, error } = await supabase
        .from('favorites')
        .insert([{
          user_id: user.id,
          item_id: item.id,
          item_type: item.type
        }])
        .select();

      if (error) {
        // Rollback optimistic update on error
        setFavorites(prev => prev.filter(f => f.favoriteId !== tempFavorite.favoriteId));
        
        if (error.code === '23505') {
          console.log('Already favorited');
          return false; // Already exists
        }
        throw error;
      }

      // Update with real data from database
      if (data && data[0]) {
        setFavorites(prev => 
          prev.map(f => 
            f.favoriteId === tempFavorite.favoriteId 
              ? { ...item, favoriteId: data[0].id, favoritedAt: data[0].favorited_at }
              : f
          )
        );
      }

      return true;
    } catch (error) {
      console.error('Error adding favorite:', error);
      throw error;
    }
  };

  const removeFavorite = async (id, type) => {
    if (!user) return false;

    try {
      // Optimistic update - remove from state immediately
      const removedItem = favorites.find(f => f.id === id && f.type === type);
      setFavorites(prev => prev.filter(item => !(item.id === id && item.type === type)));

      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('item_id', id)
        .eq('item_type', type);

      if (error) {
        // Rollback optimistic update on error
        if (removedItem) {
          setFavorites(prev => [removedItem, ...prev]);
        }
        throw error;
      }

      return true;
    } catch (error) {
      console.error('Error removing favorite:', error);
      throw error;
    }
  };

  const toggleFavorite = async (item) => {
    const isFav = isFavorited(item.id, item.type);
    
    if (isFav) {
      return await removeFavorite(item.id, item.type);
    } else {
      return await addFavorite(item);
    }
  };

  const isFavorited = (id, type) => {
    return favorites.some(item => item.id === id && item.type === type);
  };

  const clearFavorites = async () => {
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id);

      if (error) throw error;

      setFavorites([]);
      return true;
    } catch (error) {
      console.error('Error clearing favorites:', error);
      throw error;
    }
  };

  const getFavoritesByType = (type) => {
    return favorites.filter(item => item.type === type);
  };

  const getFavoritesCount = () => {
    return favorites.length;
  };

  const value = {
    favorites,
    loading,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorited,
    clearFavorites,
    getFavoritesByType,
    getFavoritesCount
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};