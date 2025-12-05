import { useFavorites as useFavoritesContext } from '../contexts/FavoritesContext';

/**
 * Re-export useFavorites from context for convenience
 * This hook can be extended with additional favorite-related logic
 */
export const useFavorites = () => {
  return useFavoritesContext();
};

export default useFavorites;