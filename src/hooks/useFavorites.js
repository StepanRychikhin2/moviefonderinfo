import { useEffect, useState } from 'react';

const STORAGE_KEY = 'favorites';

const readFavorites = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    return [];
  }
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => readFavorites());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (movieId) => favorites.some((item) => item.id === movieId);

  const toggleFavorite = (movie) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === movie.id);
      if (exists) {
        return current.filter((item) => item.id !== movie.id);
      }
      return [movie, ...current];
    });
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
};
