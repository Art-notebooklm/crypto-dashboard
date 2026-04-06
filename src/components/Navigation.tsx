"use client";

import { Search, LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavigationProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  showFavoritesOnly: boolean;
  setShowFavoritesOnly: (val: boolean) => void;
  viewMode: 'table' | 'grid';
  setViewMode: (val: 'table' | 'grid') => void;
}

export function Navigation({
  searchQuery,
  setSearchQuery,
  showFavoritesOnly,
  setShowFavoritesOnly,
  viewMode,
  setViewMode
}: NavigationProps) {
  return (
    <nav className="flex flex-col md:flex-row items-center justify-between gap-4 py-6 border-b border-white/5">
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
          <div className="w-4 h-4 bg-primary rounded-full relative">
            <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-50"></div>
          </div>
        </div>
        <h1 suppressHydrationWarning className="text-xl font-bold tracking-tight text-white">
          <span className="text-primary">Crypto</span>Dash
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
        {/* Search */}
        <div className="relative w-full sm:w-64 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-secondary/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-secondary transition-all"
          />
        </div>

        {/* Favorites Toggle */}
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={showFavoritesOnly}
              onChange={(e) => setShowFavoritesOnly(e.target.checked)}
            />
            <div className={cn("block w-10 h-6 rounded-full transition-colors", showFavoritesOnly ? "bg-primary" : "bg-secondary")}></div>
            <div className={cn("absolute left-1 top-1 bg-black w-4 h-4 rounded-full transition-transform duration-200", showFavoritesOnly ? "translate-x-4" : "")}></div>
          </div>
          <span className="text-sm font-medium text-gray-300">Stars Only</span>
        </label>

        {/* View Switcher */}
        <div className="flex p-1 bg-secondary rounded-lg border border-white/5">
          <button
            onClick={() => setViewMode('table')}
            className={cn("p-1.5 rounded-md transition-all", viewMode === 'table' ? "bg-black text-primary shadow-sm" : "text-gray-500 hover:text-gray-300")}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={cn("p-1.5 rounded-md transition-all", viewMode === 'grid' ? "bg-black text-primary shadow-sm" : "text-gray-500 hover:text-gray-300")}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
