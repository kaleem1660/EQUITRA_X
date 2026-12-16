
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Search,
  TrendingUp,
  FileText,
  BarChart3,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

const companies = [
  { symbol: "FFC", name: "Fauji Fertilizer Company", sector: "Fertilizer", description: "Fertilizer manufacturing and agricultural inputs." },
  { symbol: "EFERT", name: "Engro Fertilizers", sector: "Fertilizer", description: "Fertilizer production and agricultural solutions." },
  { symbol: "LUCK", name: "Lucky Cement", sector: "Cement", description: "Cement manufacturing and related businesses." },
  { symbol: "SYS", name: "Systems Limited", sector: "Technology", description: "IT services, software and technology solutions." },
  { symbol: "OGDC", name: "Oil & Gas Development Company", sector: "Energy", description: "Oil and gas exploration and production." },
  { symbol: "UBL", name: "United Bank Limited", sector: "Banking", description: "Commercial banking and financial services." },
  { symbol: "MEBL", name: "Meezan Bank", sector: "Banking", description: "Islamic banking and financial services." },
  { symbol: "PSO", name: "Pakistan State Oil", sector: "Energy", description: "Oil marketing and petroleum products." },
];

export default function CompanyPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(companies[0]);

  const filtered = useMemo(
    () =>
      companies.filter(
        (company) =>
          company.symbol.toLowerCase().includes(search.toLowerCase()) ||
          company.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-cyan-400">
            <Building2 size={17} /> EQUITRA X / COMPANY INTELLIGENCE
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">Company Intelligence</h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Explore listed companies, understand their business profiles and prepare for deeper financial analysis.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
          <section className="rounded-2xl border border-white/10 bg-[#101d30] p-5">
            <h2 className="mb-4 font-semibold">Company Directory</h2>

            <div className="mb-4 flex items-center gap-2 rounded-xl border border-white/10 bg-[#07111f] px-3">
              <Search size={17} className="text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company or symbol..."
                className="w-full bg-transparent py-3 text-sm outline-none"
              />
            </div>

            <div className="space-y-2">
              {filtered.map((company) => (
                <button
                  key={company.symbol}
                  onClick={() => setSelected(company)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                    selected.symbol === company.symbol
                      ? "border-cyan-400/50 bg-cyan-400/10"
                      : "border-white/5 bg-white/[0.02] hover:bg-white/[0.06]"
                  }`}
                >
                  <div>
                    <p className="font-semibold">{company.symbol}</p>
                    <p className="mt-1 text-xs text-slate-400">{company.name}</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-500" />
                </button>
              ))}

              {filtered.length === 0 && (
                <p className="py-6 text-center text-sm text-slate-500">No matching company found.</p>
              )}
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="rounded-lg bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                    {selected.symbol}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold">{selected.name}</h2>
                  <p className="mt-2 text-sm text-slate-400">{selected.sector} Sector</p>
                </div>
                <Building2 size={34} className="text-cyan-400" />
              </div>

              <p className="mt-6 leading-7 text-slate-300">{selected.description}</p>

              <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                  <ShieldCheck size={17} /> Data connection pending
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  Company profile is currently a development reference. Verified financial statements and market data have not yet been connected.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: BarChart3, title: "Financial Analysis", detail: "Revenue, profit, assets and liabilities." },
                { icon: TrendingUp, title: "Valuation", detail: "Fundamental valuation models and estimates." },
                { icon: FileText, title: "Financial Documents", detail: "Annual reports and statement uploads." },
                { icon: ShieldCheck, title: "Company Risk", detail: "Business, financial and governance risks." },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-[#101d30] p-5">
                  <item.icon size={22} className="text-cyan-400" />
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
                  <p className="mt-4 text-xs text-slate-500">Module connection: upcoming</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
