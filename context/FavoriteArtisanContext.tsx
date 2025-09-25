import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

// Define the shape of the context data
interface FavoriteArtisanContextType {
  favoriteIds: string[];
  addFavorite: (artisanId: string) => void;
  removeFavorite: (artisanId: string) => void;
  isFavorite: (artisanId: string) => boolean;
}

// Create the context with a default undefined value
const FavoriteArtisanContext = createContext<FavoriteArtisanContextType | undefined>(undefined);

// The key for storing favorites in localStorage
const LOCAL_STORAGE_KEY = 'favoriteArtisans';

// Create the provider component
export const FavoriteArtisanProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const item = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error("Error reading from localStorage", error);
      return [];
    }
  });

  // Effect to save to localStorage whenever favoriteIds change
  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [favoriteIds]);

  const addFavorite = (artisanId: string) => {
    setFavoriteIds(prevIds => {
      if (prevIds.includes(artisanId)) {
        return prevIds;
      }
      return [...prevIds, artisanId];
    });
  };

  const removeFavorite = (artisanId: string) => {
    setFavoriteIds(prevIds => prevIds.filter(id => id !== artisanId));
  };

  const isFavorite = (artisanId: string): boolean => {
    return favoriteIds.includes(artisanId);
  };

  const value = { favoriteIds, addFavorite, removeFavorite, isFavorite };

  return (
    <FavoriteArtisanContext.Provider value={value}>
      {children}
    </FavoriteArtisanContext.Provider>
  );
};

// Custom hook to use the context
export const useFavorites = () => {
  const context = useContext(FavoriteArtisanContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoriteArtisanProvider');
  }
  return context;
};
