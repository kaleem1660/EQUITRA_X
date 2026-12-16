
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  TrendingUp,
  RotateCcw,
} from "lucide-react";

const stocks = [
  { symbol: "FFC", name: "Fauji Fertilizer", sector: "Fertilizer", price: 250, pe: 8.5, roe: 28, dividend: 7.2 },
  { symbol: "EFERT", name: "Engro Fertilizers", sector: "Fertilizer", price: 190, pe: 9.2, roe: 24, dividend: 8.1 },
  { symbol: "LUCK", name: "Lucky Cement", sector: "Cement", price: 850, pe: 12.4, roe: 18, dividend: 2.5 },
  { symbol: "SYS", name: "Systems Limited", sector: "Technology", price: 150, pe: 18.5, roe: 21, dividend: 1.2 },
  { symbol: "OGDC", name: "Oil & Gas Development", sector: "Energy", price: 180, pe: 5.8, roe: 16, dividend: 5.5 },
  { symbol: "UBL", name: "United Bank Limited", sector: "Banking", price: 300, pe: 6.7, roe: 19, dividend: 9.0 },
  { symbol: "MEBL", name: "Meezan Bank", sector: "Banking", price: 280, pe: 7.9, roe: 25, dividend: 6.0 },
  { symbol: "PSO", name: "Pakistan State Oil", sector: "Energy", price: 170, pe: 4.9, roe: 14, dividend: 4.5 },
];

export default function ScreenerPage() {
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All");
  const [maxPrice, setMaxPrice] = useState("1000");
  const [maxPE, setMaxPE] = useState("30");
  const [minROE, setMinROE] = useState("0");
  const [minDividend, setMinDividend] = useState("0");

  const filteredStocks = useMemo(() => {
    return stocks.filter((stock) => {
      const matchesSearch =
        stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
        stock.name.toLowerCase().includes(search.toLowerCase());

      return (
        matchesSearch &&
        (sector === "All" || stock.sector === sector) &&
        stock.price <= Number(maxPrice || 0) &&
        stock.pe <= Number(maxPE || 0) &&
        stock.roe >= Number(minROE || 0) &&
        stock.dividend >= Number(minDividend || 0)
      );
    });
  }, [search, sector, maxPrice, maxPE, minROE, minDividend]);

  const resetFilters = () => {
    setSearch("");
    setSector("All");
    setMaxPrice("1000");
    setMaxPE("30");
    setMinROE("0");
    setMinDividend("0");
  };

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
            <TrendingUp size={18} /> EQUITRA X / STOCK DISCOVERY
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">
            Stock Screener
          </h1>
          <p className="mt-3 text-slate-400">
            Discover and filter investment opportunities using financial
            metrics and sector information.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">
          Demonstration dataset only. Prices and financial ratios below are
          illustrative sample values, not verified or live PSX data.
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <aside className="h-fit rounded-2xl border border-white/10 bg-[#101d30] p-5">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={19} className="text-cyan-400" />
                <h2 className="font-semibold">Screening Filters</h2>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-slate-400 hover:text-white"
              >
                <RotateCcw size={15} />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Search Company
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#07111f] px-3">
                  <Search size={16} className="text-slate-500" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Symbol or name"
                    className="w-full bg-transparent py-3 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Sector
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#07111f] px-3 py-3 text-sm outline-none"
                >
                  {["All", "Fertilizer", "Cement", "Technology", "Energy", "Banking"].map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              {[
                { label: "Maximum Price (PKR)", value: maxPrice, change: setMaxPrice },
                { label: "Maximum P/E Ratio", value: maxPE, change: setMaxPE },
                { label: "Minimum ROE (%)", value: minROE, change: setMinROE },
                { label: "Minimum Dividend Yield (%)", value: minDividend, change: setMinDividend },
              ].map((filter) => (
                <div key={filter.label}>
                  <label className="mb-2 block text-sm text-slate-300">
                    {filter.label}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={filter.value}
                    onChange={(e) => filter.change(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#07111f] px-3 py-3 text-sm outline-none focus:border-cyan-400"
                  />
                </div>
              ))}
            </div>
          </aside>

          <section className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Screening Results</h2>
                <p className="mt-1 text-sm text-slate-400">
                  {filteredStocks.length} companies match your filters
                </p>
              </div>
              <span className="rounded-lg bg-cyan-400/10 px-3 py-2 text-xs text-cyan-300">
                PSX Sample Universe
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs text-slate-500">
                    <th className="pb-4">Company</th>
                    <th className="pb-4">Sector</th>
                    <th className="pb-4">Price</th>
                    <th className="pb-4">P/E</th>
                    <th className="pb-4">ROE</th>
                    <th className="pb-4">Dividend</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStocks.map((stock) => (
                    <tr key={stock.symbol} className="border-b border-white/5">
                      <td className="py-5">
                        <p className="font-semibold">{stock.symbol}</p>
                        <p className="mt-1 text-xs text-slate-500">{stock.name}</p>
                      </td>
                      <td className="text-slate-400">{stock.sector}</td>
                      <td>Rs. {stock.price}</td>
                      <td>{stock.pe.toFixed(1)}x</td>
                      <td className="text-emerald-400">{stock.roe}%</td>
                      <td className="text-cyan-300">{stock.dividend}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredStocks.length === 0 && (
                <div className="py-14 text-center text-slate-500">
                  No companies match these filters. Try changing your criteria.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
