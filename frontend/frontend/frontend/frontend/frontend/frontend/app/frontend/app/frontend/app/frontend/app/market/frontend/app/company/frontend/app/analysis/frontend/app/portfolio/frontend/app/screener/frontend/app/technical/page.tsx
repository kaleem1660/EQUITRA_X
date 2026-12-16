
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Activity,
  TrendingUp,
  BarChart3,
  ShieldAlert,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from "recharts";

const samplePrices = [
  { day: "01", price: 240 },
  { day: "02", price: 245 },
  { day: "03", price: 242 },
  { day: "04", price: 250 },
  { day: "05", price: 248 },
  { day: "06", price: 255 },
  { day: "07", price: 252 },
  { day: "08", price: 260 },
  { day: "09", price: 258 },
  { day: "10", price: 265 },
  { day: "11", price: 262 },
  { day: "12", price: 270 },
  { day: "13", price: 268 },
  { day: "14", price: 275 },
  { day: "15", price: 272 },
];

const indicators = [
  { name: "RSI (14)", value: 62.4, signal: "Neutral", detail: "Below the usual overbought level of 70." },
  { name: "MACD", value: 2.85, signal: "Bullish", detail: "Illustrative positive MACD reading." },
  { name: "50-Day Moving Average", value: 254.6, signal: "Trend Reference", detail: "Illustrative average price." },
  { name: "200-Day Moving Average", value: 238.2, signal: "Trend Reference", detail: "Illustrative long-term average price." },
];

export default function TechnicalPage() {
  const [symbol, setSymbol] = useState("FFC");
  const [period, setPeriod] = useState("1M");

  const chartData = useMemo(() => {
    const multiplier = period === "1W" ? 0.35 : period === "3M" ? 1.8 : 1;

    return samplePrices.map((item, index) => ({
      ...item,
      price: Number(
        (240 + (item.price - 240) * multiplier).toFixed(2)
      ),
      average: Number(
        (241 + index * 1.55 * multiplier).toFixed(2)
      ),
    }));
  }, [period]);

  const latestPrice = chartData[chartData.length - 1].price;
  const firstPrice = chartData[0].price;
  const change = latestPrice - firstPrice;
  const changePercent = firstPrice ? (change / firstPrice) * 100 : 0;

  return (
    <main className="min-h-screen bg-[#07111f] px-5 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-cyan-400">
            <Activity size={18} /> EQUITRA X / TECHNICAL ANALYSIS
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">
            Technical Intelligence
          </h1>
          <p className="mt-3 text-slate-400">
            Analyze price movements, market trends and technical indicators.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
            <ShieldAlert size={17} /> Demonstration data
          </div>
          <p className="mt-2 text-sm text-slate-400">
            All prices, chart movements and indicator readings in this module
            are illustrative. No live PSX market feed is connected.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101d30] p-5">
          <div>
            <p className="text-sm text-slate-400">Selected Company</p>
            <select
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              className="mt-2 rounded-lg border border-white/10 bg-[#07111f] px-4 py-3 font-semibold outline-none"
            >
              {["FFC", "EFERT", "LUCK", "SYS", "OGDC", "UBL", "MEBL", "PSO"].map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-sm text-slate-400">Chart Period</p>
            <div className="mt-2 flex gap-2">
              {["1W", "1M", "3M"].map((item) => (
                <button
                  key={item}
                  onClick={() => setPeriod(item)}
                  className={`rounded-lg px-4 py-2 text-sm ${
                    period === item
                      ? "bg-cyan-500 font-semibold text-[#07111f]"
                      : "border border-white/10 text-slate-400 hover:bg-white/5"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#101d30] p-5">
            <p className="text-sm text-slate-400">Illustrative Price</p>
            <h2 className="mt-2 text-2xl font-bold">
              Rs. {latestPrice.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101d30] p-5">
            <p className="text-sm text-slate-400">Period Change</p>
            <h2 className={`mt-2 text-2xl font-bold ${change >= 0 ? "text-emerald-400" : "text-red-400"}`}>
              {change >= 0 ? "+" : ""}{change.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101d30] p-5">
            <p className="text-sm text-slate-400">Percentage Change</p>
            <h2 className={`mt-2 text-2xl font-bold ${changePercent >= 0 ? "text-emerald-400" : "text-red-400"}`}>
              {changePercent >= 0 ? "+" : ""}{changePercent.toFixed(2)}%
            </h2>
          </div>
        </div>

        <section className="mb-6 rounded-2xl border border-white/10 bg-[#101d30] p-5 md:p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">{symbol} Price Trend</h2>
              <p className="mt-1 text-sm text-slate-400">
                Illustrative price and moving average
              </p>
            </div>
            <div className="flex gap-4 text-xs text-slate-400">
              <span className="text-cyan-400">● Price</span>
              <span className="text-purple-400">● Moving Average</span>
            </div>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid stroke="#243247" strokeDasharray="3 3" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis
                  stroke="#94a3b8"
                  domain={["auto", "auto"]}
                  width={55}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#101d30",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#22d3ee"
                  strokeWidth={3}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="average"
                  stroke="#a78bfa"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="mb-6 rounded-2xl border border-white/10 bg-[#101d30] p-6">
          <div className="mb-5 flex items-center gap-2">
            <BarChart3 className="text-cyan-400" size={21} />
            <h2 className="text-xl font-bold">Technical Indicators</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {indicators.map((indicator) => (
              <div
                key={indicator.name}
                className="rounded-xl border border-white/10 bg-[#07111f] p-5"
              >
                <p className="text-sm text-slate-400">{indicator.name}</p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold text-cyan-300">
                    {indicator.value}
                  </h3>
                  <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                    {indicator.signal}
                  </span>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  {indicator.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
          <h2 className="mb-2 text-xl font-bold">RSI Reference Guide</h2>
          <p className="mb-5 text-sm text-slate-400">
            RSI is commonly used to assess the strength of price movements.
          </p>

          <div className="space-y-4">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-red-400">Overbought zone</span>
                <span>Above 70</span>
              </div>
              <div className="h-2 rounded-full bg-red-400/30" />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-cyan-400">Neutral zone</span>
                <span>30–70</span>
              </div>
              <div className="h-2 rounded-full bg-cyan-400/30" />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-emerald-400">Oversold zone</span>
                <span>Below 30</span>
              </div>
              <div className="h-2 rounded-full bg-emerald-400/30" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
