export const COINLORE_API = "https://api.coinlore.net/api";
export const BINANCE_API = "https://api.binance.com/api/v3";
export const FIAT_API = "https://api.exchangerate-api.com/v4/latest/USD";

export interface CoinData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number;
  total_volume: number;
}

export async function fetchTopCoins(): Promise<CoinData[]> {
  const res = await fetch(`${COINLORE_API}/tickers/?start=0&limit=50`);
  if (!res.ok) {
    throw new Error("Failed to fetch top coins from CoinLore");
  }
  const json = await res.json();
  
  return json.data.map((asset: any) => ({
    id: asset.nameid,
    symbol: asset.symbol,
    name: asset.name,
    image: `https://assets.coincap.io/assets/icons/${asset.symbol.toLowerCase()}@2x.png`,
    current_price: parseFloat(asset.price_usd) || 0,
    market_cap: parseFloat(asset.market_cap_usd) || 0,
    market_cap_rank: parseInt(asset.rank) || 0,
    price_change_percentage_24h: parseFloat(asset.percent_change_24h) || 0,
    total_volume: parseFloat(asset.volume24) || 0,
  }));
}

/**
 * Valid days: 1, 7, 30, 365
 * Gets data from Binance API using symbol (e.g. BTCUSDT)
 * Returns [timestamp, open, high, low, close][]
 */
export async function fetchCoinOhlc(symbol: string, days: string): Promise<[number, number, number, number, number][]> {
  let interval = "1d";
  let limit = 30;

  if (days === "1") {
    interval = "30m";
    limit = 48;
  } else if (days === "7") {
    interval = "2h";
    limit = 84;
  } else if (days === "30") {
    interval = "12h";
    limit = 60;
  } else if (days === "365") {
    interval = "1d";
    limit = 365;
  }

  const binanceSymbol = `${symbol.toUpperCase()}USDT`;
  const res = await fetch(`${BINANCE_API}/klines?symbol=${binanceSymbol}&interval=${interval}&limit=${limit}`);
  
  if (!res.ok) {
    // Fallback if Binance doesn't have the USDT pair (some smaller coins might not be on Binance)
    // We just return an empty array to handle it gracefully in UI instead of crashing the chart.
    return [];
  }
  
  const data = await res.json();
  
  return data.map((d: any) => [
    d[0], // timestamp Open time
    parseFloat(d[1]), // open
    parseFloat(d[2]), // high
    parseFloat(d[3]), // low
    parseFloat(d[4]), // close
  ]);
}

export interface FiatRates {
  RUB: number;
  EUR: number;
  MXN: number;
  CNY: number;
}

export async function fetchFiatRates(): Promise<FiatRates> {
  const res = await fetch(FIAT_API);
  if (!res.ok) throw new Error("Failed to fetch fiat rate");
  const data = await res.json();
  return {
    RUB: data.rates.RUB,
    EUR: data.rates.EUR,
    MXN: data.rates.MXN,
    CNY: data.rates.CNY,
  };
}
