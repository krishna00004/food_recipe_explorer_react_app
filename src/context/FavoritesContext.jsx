import { createContext, useContext, useEffect, useState } from 'react';
import { useUser } from '@clerk/clerk-react';

const FavoritesContext = createContext(null);
const storageKey = (userId) => `recipe-explorer:favorites:${userId}`;

export function FavoritesProvider({ children }) {
  const { user } = useUser();
  const userId = user?.id;
  const [favorites, setFavorites] = useState([]);

  // Load this user's favorites whenever the signed-in user changes.
  useEffect(() => {
    if (!userId) {
      setFavorites([]);
      return;
    }
    try {
      const raw = localStorage.getItem(storageKey(userId));
      setFavorites(raw ? JSON.parse(raw) : []);
    } catch {
      setFavorites([]);
    }
  }, [userId]);

  const save = (next) => {
    setFavorites(next);
    try {
      localStorage.setItem(storageKey(userId), JSON.stringify(next));
    } catch {
      /* storage full or blocked: the in-memory list still works */
    }
  };

  const isFavorite = (id) => favorites.some((f) => f.idMeal === id);

  const addFavorite = (meal) => {
    if (!userId || isFavorite(meal.idMeal)) return;
    save([
      ...favorites,
      {
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
        strCategory: meal.strCategory,
        strArea: meal.strArea,
      },
    ]);
  };

  const removeFavorite = (id) => save(favorites.filter((f) => f.idMeal !== id));

  const toggleFavorite = (meal) =>
    isFavorite(meal.idMeal) ? removeFavorite(meal.idMeal) : addFavorite(meal);

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used inside FavoritesProvider');
  return ctx;
}
