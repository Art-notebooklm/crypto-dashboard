import { useQuery } from "@tanstack/react-query";
import { fetchTopCoins, fetchFiatRates, fetchCoinOhlc } from "@/lib/api";

export function useTopCoins() {
  return useQuery({
    queryKey: ["topCoins"],
    queryFn: fetchTopCoins,
    refetchInterval: 30 * 1000, // Refresh every 30 seconds
  });
}

export function useFiatRates() {
  return useQuery({
    queryKey: ["usdFiatRates"],
    queryFn: fetchFiatRates,
    refetchInterval: 30 * 1000,
  });
}

export function useCoinOhlc(coinSymbol: string | null, days: string) {
  return useQuery({
    queryKey: ["coinOhlc", coinSymbol, days],
    queryFn: () => {
      if (!coinSymbol) return Promise.resolve([]);
      return fetchCoinOhlc(coinSymbol, days);
    },
    enabled: !!coinSymbol,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
