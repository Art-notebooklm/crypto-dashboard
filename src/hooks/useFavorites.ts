import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      toggleFavorite: (id: string) => set((state) => {
        const isFav = state.favorites.includes(id);
        if (isFav) {
          return { favorites: state.favorites.filter(fav => fav !== id) };
        } else {
          return { favorites: [...state.favorites, id] };
        }
      }),
      isFavorite: (id: string) => get().favorites.includes(id),
    }),
    {
      name: 'crypto-favorites', // name of item in the storage (must be unique)
    }
  )
);
