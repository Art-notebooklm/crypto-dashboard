"use client";

import { useTopCoins } from "@/hooks/useMarketData";
import { useFavorites } from "@/hooks/useFavorites";
import { useState, useMemo } from "react";
import { Navigation } from "@/components/Navigation";
import { FiatWatch } from "@/components/FiatWatch";
import { AssetTable } from "@/components/AssetTable";
import { AssetGrid } from "@/components/AssetGrid";
import { ChartModal } from "@/components/ChartModal";
import { VideoPlaceholder } from "@/components/VideoPlaceholder";
import { Loader2 } from "lucide-react";

import Image from "next/image";

export default function Home() {
  const { data: coins, isLoading, isError } = useTopCoins();
  const { isFavorite } = useFavorites();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [showAll, setShowAll] = useState(false);
  
  const [selectedCoinId, setSelectedCoinId] = useState<string | null>(null);

  const filteredCoins = useMemo(() => {
    if (!coins) return [];
    
    let filtered = coins.filter((coin) => {
      const matchesSearch = coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            coin.symbol.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFavorites = showFavoritesOnly ? isFavorite(coin.id) : true;
      return matchesSearch && matchesFavorites;
    });

    if (!showAll && !searchQuery.length && !showFavoritesOnly) {
      filtered = filtered.slice(0, 10);
    }
    return filtered;
  }, [coins, searchQuery, showFavoritesOnly, isFavorite, showAll]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      <div className="absolute top-0 -z-10 h-full w-full bg-black">
        <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-primary/10 opacity-50 blur-[80px]"></div>
      </div>

      <Navigation 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {/* Banner */}
      <div className="mt-8 rounded-2xl overflow-hidden relative shadow-2xl shadow-primary/5 h-48 sm:h-64 md:h-80 w-full border border-white/5">
        <Image 
          src="/crypto-banner.png" 
          alt="Crypto Dashboard Banner" 
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Market <span className="text-primary">Pulse</span>
          </h2>
          <p className="text-gray-400 mt-2 max-w-lg text-sm sm:text-base font-medium">
            Real-time analytics, powerful candlesticks, and fiat currency tracker designed for professional monitoring.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 border-r-0 lg:border-r border-white/5 pr-0 lg:pr-8">
          <FiatWatch />
          
          <div className="mt-8">
            <h3 suppressHydrationWarning className="text-xl font-semibold mb-4 text-white">Dashboard</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Welcome to your professional crypto tracker. Monitor real-time prices for top assets and local fiat exchange rates. Focus on the data that matters to you.
            </p>
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <p className="text-primary text-sm font-medium">Pro Tip:</p>
              <p className="text-gray-400 text-xs mt-1">Click on any asset card or table row to open detailed candlestick charts with custom timeframes.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-secondary/20 rounded-2xl border border-white/5 p-1 min-h-[600px] shadow-xl flex flex-col">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-[500px] gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
                <span className="text-gray-400 font-medium tracking-wide">Syncing market data...</span>
              </div>
            ) : isError ? (
              <div className="flex items-center justify-center h-[500px] text-danger">
                Failed to load market data. Please try again later.
              </div>
            ) : filteredCoins.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[500px] text-gray-400">
                <p className="text-lg">No assets found</p>
                <p className="text-sm mt-2">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="p-4 flex-grow">
                {viewMode === 'table' ? (
                  <AssetTable coins={filteredCoins} onCoinClick={setSelectedCoinId} />
                ) : (
                  <AssetGrid coins={filteredCoins} onCoinClick={setSelectedCoinId} />
                )}

                {!searchQuery && !showFavoritesOnly && (
                  <div className="mt-8 flex justify-center pb-4">
                    <button
                      onClick={() => setShowAll(!showAll)}
                      className="px-6 py-2 bg-black border border-white/10 hover:border-primary/50 text-gray-300 hover:text-white rounded-lg transition-colors font-medium text-sm shadow-lg shadow-black"
                    >
                      {showAll ? "Show less" : "Show all 50 assets"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Video Placeholder Area */}
          <VideoPlaceholder />
        </div>
      </div>

      {selectedCoinId && (
        <ChartModal 
          coinSymbol={coins?.find(c => c.id === selectedCoinId)?.symbol || null} 
          coinName={coins?.find(c => c.id === selectedCoinId)?.name || null} 
          onClose={() => setSelectedCoinId(null)} 
        />
      )}
    </main>
  );
}
