"use client";

import { CoinData } from "@/lib/api";
import { FavoriteStars } from "./FavoriteStars";
import { TrendingUp, TrendingDown, ChevronRight } from "lucide-react";
import Image from "next/image";

interface AssetTableProps {
  coins: CoinData[];
  onCoinClick: (id: string) => void;
}

export function AssetTable({ coins, onCoinClick }: AssetTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <thead>
          <tr className="border-b border-white/5 text-gray-500 font-medium">
            <th className="pb-3 pl-4 w-12">#</th>
            <th className="pb-3 pl-2 w-12">Fav</th>
            <th className="pb-3 font-medium">Asset</th>
            <th className="pb-3 text-right">Price</th>
            <th className="pb-3 text-right">24h Change</th>
            <th className="pb-3 text-right hidden sm:table-cell">Market Cap</th>
            <th className="pb-3 text-right hidden md:table-cell">Volume</th>
            <th className="pb-3 w-10"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {coins.map((coin) => {
            const isPositive = coin.price_change_percentage_24h >= 0;
            return (
              <tr 
                key={coin.id} 
                className="group hover:bg-secondary/50 transition-colors cursor-pointer"
                onClick={() => onCoinClick(coin.id)}
              >
                <td className="py-4 pl-4 text-gray-500">{coin.market_cap_rank}</td>
                <td className="py-4 pl-2">
                  <FavoriteStars id={coin.id} />
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <Image src={coin.image} alt={coin.name} width={24} height={24} className="rounded-full" />
                    <div>
                      <div className="font-semibold text-white">{coin.name}</div>
                      <div className="text-xs text-gray-500">{coin.symbol.toUpperCase()}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-right font-medium">
                  ${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                </td>
                <td className="py-4 text-right">
                  <div className={`inline-flex items-center justify-end gap-1 ${isPositive ? 'text-success' : 'text-danger'}`}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    <span>{Math.abs(coin.price_change_percentage_24h).toFixed(2)}%</span>
                  </div>
                </td>
                <td className="py-4 text-right hidden sm:table-cell text-gray-400">
                  ${coin.market_cap.toLocaleString()}
                </td>
                <td className="py-4 text-right hidden md:table-cell text-gray-400">
                  ${coin.total_volume.toLocaleString()}
                </td>
                <td className="py-4 pr-4">
                  <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-primary transition-colors translate-x-0 group-hover:translate-x-1" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
