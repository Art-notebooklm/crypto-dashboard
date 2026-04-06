"use client";

import { CoinData } from "@/lib/api";
import { FavoriteStars } from "./FavoriteStars";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import Image from "next/image";

interface AssetGridProps {
  coins: CoinData[];
  onCoinClick: (id: string) => void;
}

export function AssetGrid({ coins, onCoinClick }: AssetGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {coins.map((coin) => {
        const isPositive = coin.price_change_percentage_24h >= 0;
        return (
          <div 
            key={coin.id}
            onClick={() => onCoinClick(coin.id)}
            className="group bg-secondary/30 hover:bg-secondary/80 border border-white/5 hover:border-primary/30 rounded-2xl p-5 cursor-pointer transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors -mr-10 -mt-10 pointer-events-none"></div>
            
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <Image src={coin.image} alt={coin.name} width={32} height={32} className="rounded-full ring-2 ring-black" />
                <div>
                  <div className="font-semibold text-white">{coin.name}</div>
                  <div className="text-xs text-gray-500">{coin.symbol.toUpperCase()}</div>
                </div>
              </div>
              <FavoriteStars id={coin.id} />
            </div>

            <div className="mt-6 mb-2">
              <div className="text-gray-400 text-xs mb-1">Price</div>
              <div className="text-2xl font-bold tracking-tight">
                ${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-success' : 'text-danger'}`}>
                {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span className="font-medium">{Math.abs(coin.price_change_percentage_24h).toFixed(2)}%</span>
              </div>
              
              <div className="flex items-center gap-1 text-gray-500 text-xs group-hover:text-primary transition-colors">
                <span>Trade</span>
                <Activity className="w-3 h-3" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
