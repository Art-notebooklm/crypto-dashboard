"use client";

import { useEffect, useRef, useState } from "react";
import { createChart, ColorType, IChartApi, ISeriesApi, CandlestickData, Time } from "lightweight-charts";
import { useCoinOhlc } from "@/hooks/useMarketData";
import { X, Loader2 } from "lucide-react";

interface ChartModalProps {
  coinSymbol: string | null;
  coinName: string | null;
  onClose: () => void;
}

const timeframes = [
  { label: "1D", value: "1" },
  { label: "1W", value: "7" },
  { label: "1M", value: "30" },
  { label: "1Y", value: "365" },
];

export function ChartModal({ coinSymbol, coinName, onClose }: ChartModalProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const [days, setDays] = useState("30");

  const { data: ohlcData, isLoading, isError } = useCoinOhlc(coinSymbol, days);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const handleResize = () => {
      if (chartRef.current && chartContainerRef.current) {
        chartRef.current.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "#1A1A1A" },
        textColor: "#9CA3AF",
      },
      grid: {
        vertLines: { color: "#333333" },
        horzLines: { color: "#333333" },
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
      },
    });

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: "#00FF7F",
      downColor: "#FF4500",
      borderVisible: false,
      wickUpColor: "#00FF7F",
      wickDownColor: "#FF4500",
    });

    chartRef.current = chart;
    seriesRef.current = candlestickSeries;

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    if (ohlcData && ohlcData.length > 0 && seriesRef.current) {
      const formattedData: CandlestickData[] = ohlcData.map((d: any) => ({
        time: (d[0] / 1000) as Time,
        open: d[1],
        high: d[2],
        low: d[3],
        close: d[4],
      }));
      // ensure data is sorted by time
      formattedData.sort((a, b) => (a.time as number) - (b.time as number));
      
      // Filter out duplicate times that can happen from CoinGecko API
      const uniqueData = formattedData.filter((v, i, a) => a.findIndex(t => (t.time === v.time)) === i);
      
      seriesRef.current.setData(uniqueData);
      chartRef.current?.timeScale().fitContent();
    }
  }, [ohlcData]);

  if (!coinSymbol) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-secondary rounded-2xl w-full max-w-4xl border border-white/10 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/20">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-white capitalize">{coinName} Chart</h2>
            <div className="flex gap-2">
              {timeframes.map((tf) => (
                <button
                  key={tf.value}
                  onClick={() => setDays(tf.value)}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    days === tf.value
                      ? "bg-primary text-black"
                      : "bg-black/50 text-gray-400 hover:text-white"
                  }`}
                >
                  {tf.label}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 relative min-h-[400px]">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center z-10 bg-secondary/80 backdrop-blur-sm">
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <span className="text-sm text-gray-400">Loading chart data...</span>
              </div>
            </div>
          )}
          {isError && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <span className="text-danger">Failed to load chart data.</span>
            </div>
          )}
          <div ref={chartContainerRef} className="w-full h-[400px]" />
        </div>
      </div>
    </div>
  );
}
