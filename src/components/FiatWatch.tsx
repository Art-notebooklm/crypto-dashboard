"use client";

import { useFiatRates } from "@/hooks/useMarketData";
import { DollarSign, TrendingUp, IndianRupee, Euro, Banknote } from "lucide-react";

export function FiatWatch() {
  const { data: rates, isLoading, isError } = useFiatRates();

  return (
    <div className="bg-secondary rounded-2xl p-6 border border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-orange-400 opacity-50 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="flex items-center justify-between mb-4">
        <h2 suppressHydrationWarning className="text-gray-400 font-medium tracking-wide text-sm flex items-center gap-2">
          <span>FIAT WATCH</span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
        </h2>
        <div className="flex items-center gap-1 bg-black/50 px-2 py-1 rounded-md">
          <DollarSign className="w-4 h-4 text-green-400" />
          <span className="text-gray-500 text-xs">Base</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {isLoading ? (
          <div className="h-24 w-full bg-white/5 animate-pulse rounded-md"></div>
        ) : isError ? (
          <span className="text-danger">Error loading rates</span>
        ) : (
          <div className="flex flex-col gap-3">
            {[
              { label: "RUB", value: rates?.RUB, icon: Banknote },
              { label: "EUR", value: rates?.EUR, icon: Euro },
              { label: "MXN", value: rates?.MXN, icon: Banknote },
              { label: "CNY", value: rates?.CNY, icon: IndianRupee }, // Using IndianRupee as placeholder for symbol, or just Banknote
            ].map((fiat) => (
              <div key={fiat.label} className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0 last:pb-0">
                <div className="flex items-center gap-2 text-gray-400 font-medium w-16">
                  <fiat.icon className="w-4 h-4 text-primary" /> {fiat.label}
                </div>
                <div className="text-lg font-bold tracking-tight text-white">
                  {fiat.value?.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 pt-2">
        <TrendingUp className="w-3 h-3 text-success" />
        <span>Live Exchange Rates via USD</span>
      </div>
    </div>
  );
}
