
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  Search,
  Star,
  TrendingUp,
  BarChart3,
  RefreshCw,
  Database,
  Clock,
  Filter
} from "lucide-react";

const stocks = [
  { symbol: "FFC", name: "Fauji Fertilizer Company", sector: "Fertilizer" },
  { symbol: "EFERT", name: "Engro Fertilizers", sector: "Fertilizer" },
  { symbol: "LUCK", name: "Lucky Cement", sector: "Cement" },
  { symbol: "SYS", name: "Systems Limited", sector: "Technology" },
  { symbol: "OGDC", name: "Oil & Gas Development Company", sector: "Energy" },
  { symbol: "UBL", name: "United Bank Limited", sector: "Banking" },
  { symbol: "HBL", name: "Habib Bank Limited", sector: "Banking" },
  { symbol: "MEBL", name: "Meezan Bank Limited", sector: "Banking" },
  { symbol: "PSO", name: "Pakistan State Oil", sector: "Energy" },
  { symbol: "ENGROH", name: "Engro Holdings", sector: "Conglomerate" }
];

const sectors = [
  "All Sectors",
  "Banking",
  "Cement",
  "Energy",
  "Fertilizer",
  "Technology",
  "Conglomerate"
];

export default function MarketPage() {
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All Sectors");
  const [selected, setSelected] = useState("FFC");
  const [watchlist, setWatchlist] = useState<string[]>(["FFC", "SYS", "LUCK"]);

  const filteredStocks = useMemo(() => {
    return stocks.filter((stock) => {
      const matchesSearch =
        stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
        stock.name.toLowerCase().includes(search.toLowerCase());

      const matchesSector =
        sector === "All Sectors" || stock.sector === sector;

      return matchesSearch && matchesSector;
    });
  }, [search, sector]);

  function toggleWatchlist(symbol: string) {
    setWatchlist((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol]
    );
  }

  return (
    <main className="min-h-screen p-5 md:p-9">
      <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm text-emerald-400"
          >
            <ArrowLeft size={16} /> Back to EQUITRA X
          </Link>
          <p className="text-xs font-bold tracking-[0.25em] text-emerald-400">
            EQUITRA X / MARKET TERMINAL
          </p>
          <h1 className="mt-3 text-3xl font-black md:text-4xl">
            Market Intelligence
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Pakistan Stock Exchange research workspace
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
          <Database size={16} />
          Data connection pending
        </div>
      </header>

      <section className="mb-7 grid gap-4 md:grid-cols-3">
        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Market</span>
            <Activity className="text-emerald-400" size={20} />
          </div>
          <h2 className="mt-4 text-2xl font-bold">PSX</h2>
          <p className="mt-1 text-xs text-slate-500">Pakistan Stock Exchange</p>
        </div>

        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Companies in directory</span>
            <BarChart3 className="text-emerald-400" size={20} />
          </div>
          <h2 className="mt-4 text-2xl font-bold">{stocks.length}</h2>
          <p className="mt-1 text-xs text-slate-500">Initial research universe</p>
        </div>

        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Your watchlist</span>
            <Star className="text-emerald-400" size={20} />
          </div>
          <h2 className="mt-4 text-2xl font-bold">{watchlist.length}</h2>
          <p className="mt-1 text-xs text-slate-500">Selected companies</p>
        </div>
      </section>

      <section className="panel mb-7 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Market Data Status</h2>
            <p className="mt-1 text-sm text-slate-400">
              Live prices will appear after an authorized market data source is connected.
            </p>
          </div>
          <span className="rounded-full bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
            Not connected
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-slate-900 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Clock size={16} /> Last data update
            </div>
            <p className="mt-2 text-sm text-slate-500">No market feed connected</p>
          </div>
          <div className="rounded-lg bg-slate-900 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <RefreshCw size={16} /> Data provider
            </div>
            <p className="mt-2 text-sm text-slate-500">Awaiting configuration</p>
          </div>
        </div>
      </section>

      <section className="panel p-5">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">PSX Company Directory</h2>
            <p className="mt-1 text-sm text-slate-400">
              Search and organize your equity research universe.
            </p>
          </div>
          <span className="text-xs text-slate-500">
            {filteredStocks.length} companies shown
          </span>
        </div>

        <div className="mb-5 grid gap-3 md:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-900 px-4">
            <Search size={18} className="text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search symbol or company..."
              className="w-full bg-transparent py-3 text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-900 px-4">
            <Filter size={18} className="text-slate-500" />
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full bg-transparent py-3 text-sm outline-none"
            >
              {sectors.map((item) => (
                <option key={item} value={item} className="bg-slate-900">
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="border-b border-slate-700 text-xs text-slate-500">
              <tr>
                <th className="px-3 py-4">SYMBOL</th>
                <th className="px-3 py-4">COMPANY</th>
                <th className="px-3 py-4">SECTOR</th>
                <th className="px-3 py-4">PRICE</th>
                <th className="px-3 py-4">WATCHLIST</th>
              </tr>
            </thead>
            <tbody>
              {filteredStocks.map((stock) => (
                <tr
                  key={stock.symbol}
                  onClick={() => setSelected(stock.symbol)}
                  className={`cursor-pointer border-b border-slate-800 transition hover:bg-slate-800/60 ${
                    selected === stock.symbol ? "bg-emerald-500/5" : ""
                  }`}
                >
                  <td className="px-3 py-4 font-bold text-emerald-400">
                    {stock.symbol}
                  </td>
                  <td className="px-3 py-4">{stock.name}</td>
                  <td className="px-3 py-4 text-slate-400">{stock.sector}</td>
                  <td className="px-3 py-4 text-slate-500">
                    Awaiting feed
                  </td>
                  <td className="px-3 py-4">
                    <button
                      aria-label={`Toggle ${stock.symbol} watchlist`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWatchlist(stock.symbol);
                      }}
                      className="rounded-lg p-2 hover:bg-slate-700"
                    >
                      <Star
                        size={18}
                        className={
                          watchlist.includes(stock.symbol)
                            ? "fill-emerald-400 text-emerald-400"
                            : "text-slate-500"
                        }
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStocks.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-500">
              No companies match your search.
            </p>
          )}
        </div>
      </section>

      <p className="mt-5 text-xs text-slate-500">
        Directory entries are an initial research list. Prices and market
        movements are intentionally not displayed until a verified data
        provider is connected.
      </p>
    </main>
  );
}
