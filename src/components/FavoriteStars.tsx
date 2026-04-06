"use client";

import { Star } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export function FavoriteStars({ id, className }: { id: string, className?: string }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  // Hydration fix for zustand persist
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className={cn("p-1 rounded-full", className)} disabled>
        <Star className="w-5 h-5 text-gray-500" />
      </button>
    );
  }

  const isFav = isFavorite(id);

  return (
    <button 
      onClick={(e) => { e.stopPropagation(); toggleFavorite(id); }}
      className={cn("p-1 rounded-full hover:bg-secondary/80 transition-colors", className)}
      title={isFav ? "Remove from favorites" : "Add to favorites"}
    >
      <Star 
        className={cn("w-5 h-5 transition-all duration-200", isFav ? "fill-primary text-primary drop-shadow-[0_0_8px_rgba(255,140,0,0.8)]" : "text-gray-600 hover:text-gray-400")} 
      />
    </button>
  );
}
