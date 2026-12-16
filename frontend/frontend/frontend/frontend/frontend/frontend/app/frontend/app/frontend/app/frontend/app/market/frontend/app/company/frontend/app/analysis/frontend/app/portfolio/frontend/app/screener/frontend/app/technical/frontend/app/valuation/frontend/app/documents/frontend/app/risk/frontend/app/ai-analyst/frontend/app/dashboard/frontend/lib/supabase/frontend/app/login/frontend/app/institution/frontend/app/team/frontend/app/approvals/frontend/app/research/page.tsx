
"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  FileText,
  TrendingUp,
  TrendingDown,
  Minus,
  Trash2,
  X,
  BookOpen,
} from "lucide-react";

type Report = {
  id: number;
  company: string;
  symbol: string;
  sector: string;
  outlook: "Bullish" | "Bearish" | "Neutral";
  targetPrice: number;
  horizon: string;
  thesis: string;
  analyst: string;
};

const initialReports: Report[] = [
  {
    id: 1,
    company: "Fauji Fertilizer Company",
    symbol: "FFC",
    sector: "Fertilizer",
    outlook: "Bullish",
    targetPrice: 450,
    horizon: "12 Months",
    thesis: "Illustrative research thesis: review earnings quality, dividend sustainability and fertilizer demand.",
    analyst: "Research Team",
  },
  {
    id: 2,
    company: "Systems Limited",
    symbol: "SYS",
    sector: "Technology",
    outlook: "Neutral",
    targetPrice: 0,
    horizon: "6 Months",
    thesis: "Illustrative thesis: evaluate export growth, margins, foreign exchange exposure and valuation.",
    analyst: "Research Team",
  },
  {
    id: 3,
    company: "United Bank Limited",
    symbol: "UBL",
    sector: "Banking",
    outlook: "Bearish",
    targetPrice: 0,
    horizon: "3 Months",
    thesis: "Illustrative thesis: monitor asset quality, policy rates, deposit costs and credit growth.",
    analyst: "Research Team",
  },
];

export default function ResearchPage() {
  const [reports, setReports] = useState(initialReports);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [company, setCompany] = useState("");
  const [symbol, setSymbol] = useState("");
  const [sector, setSector] = useState("");
  const [outlook, setOutlook] = useState<Report["outlook"]>("Neutral");
  const [targetPrice, setTargetPrice] = useState("");
  const [horizon, setHorizon] = useState("12 Months");
  const [thesis, setThesis] = useState("");

  const filteredReports = reports.filter(report => {
    const matchesSearch = `${report.company} ${report.symbol} ${report.sector}`
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesSearch &&
      (filter === "All" || report.outlook === filter);
  });

  function addReport(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const target = Number(targetPrice);

    if (!company.trim() || !symbol.trim() || !sector.trim() ||
        !thesis.trim() || !Number.isFinite(target) || target < 0) {
      return;
    }

    setReports(current => [
      {
        id: Date.now(),
        company: company.trim(),
        symbol: symbol.trim().toUpperCase(),
        sector: sector.trim(),
        outlook,
        targetPrice: target,
        horizon,
        thesis: thesis.trim(),
        analyst: "Current User",
      },
      ...current,
    ]);

    setCompany("");
    setSymbol("");
    setSector("");
    setOutlook("Neutral");
    setTargetPrice("");
    setHorizon("12 Months");
    setThesis("");
    setShowForm(false);
  }

  function deleteReport(id: number) {
    if (window.confirm("Delete this research report?")) {
      setReports(current => current.filter(report => report.id !== id));
    }
  }

  function OutlookIcon({ value }: { value: Report["outlook"] }) {
    if (value === "Bullish") return <TrendingUp size={18} />;
    if (value === "Bearish") return <TrendingDown size={18} />;
    return <Minus size={18} />;
  }

  const outlookStyle = (value: Report["outlook"]) => {
    if (value === "Bullish") return "bg-emerald-950 text-emerald-400";
    if (value === "Bearish") return "bg-red-950 text-red-400";
    return "bg-slate-800 text-slate-300";
  };

  return (
    <main className="min-h-screen bg-[#07111f] p-5 text-white md:p-9">
      <div className="mx-auto max-w-7xl space-y-8">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-3 text-sm text-cyan-400">EQUITRA X / RESEARCH</p>
            <h1 className="text-3xl font-bold md:text-4xl">Equity Research Centre</h1>
            <p className="mt-2 text-sm text-slate-400">
              Organize company research and investment theses in one workspace.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
          >
            <Plus size={18} /> Create Research Report
          </button>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total Reports", value: reports.length },
            { label: "Bullish Outlook", value: reports.filter(r => r.outlook === "Bullish").length },
            { label: "Bearish Outlook", value: reports.filter(r => r.outlook === "Bearish").length },
          ].map(item => (
            <div key={item.label} className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
              <FileText className="mb-3 text-cyan-400" size={22} />
              <p className="text-sm text-slate-400">{item.label}</p>
              <h2 className="mt-2 text-3xl font-bold">{item.value}</h2>
            </div>
          ))}
        </div>

        {showForm && (
          <form onSubmit={addReport} className="space-y-4 rounded-2xl border border-cyan-900 bg-[#101e30] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">New Research Report</h2>
              <button type="button" onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <input required value={company} onChange={e => setCompany(e.target.value)} placeholder="Company name" className="rounded-xl border border-slate-700 bg-[#07111f] p-3" />
              <input required value={symbol} onChange={e => setSymbol(e.target.value)} placeholder="Stock symbol" className="rounded-xl border border-slate-700 bg-[#07111f] p-3" />
              <input required value={sector} onChange={e => setSector(e.target.value)} placeholder="Industry / Sector" className="rounded-xl border border-slate-700 bg-[#07111f] p-3" />
              <select value={outlook} onChange={e => setOutlook(e.target.value as Report["outlook"])} className="rounded-xl border border-slate-700 bg-[#07111f] p-3">
                <option>Bullish</option>
                <option>Bearish</option>
                <option>Neutral</option>
              </select>
              <input type="number" min="0" step="any" required value={targetPrice} onChange={e => setTargetPrice(e.target.value)} placeholder="Target price (PKR per share)" className="rounded-xl border border-slate-700 bg-[#07111f] p-3" />
              <select value={horizon} onChange={e => setHorizon(e.target.value)} className="rounded-xl border border-slate-700 bg-[#07111f] p-3">
                <option>3 Months</option>
                <option>6 Months</option>
                <option>12 Months</option>
                <option>24 Months</option>
              </select>
            </div>

            <textarea required rows={4} value={thesis} onChange={e => setThesis(e.target.value)} placeholder="Write your investment thesis, supporting evidence, risks and assumptions..." className="w-full rounded-xl border border-slate-700 bg-[#07111f] p-3" />

            <button className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950">
              Save Research Report
            </button>
          </form>
        )}

        <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-700 bg-[#07111f] px-3">
              <Search size={17} className="text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search companies or symbols..." className="w-full bg-transparent py-3 text-sm outline-none" />
            </div>
            <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-xl border border-slate-700 bg-[#07111f] px-4 py-3 text-sm">
              <option>All</option>
              <option>Bullish</option>
              <option>Bearish</option>
              <option>Neutral</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredReports.map(report => (
              <article key={report.id} className="rounded-xl border border-slate-800 bg-[#0b1727] p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{report.company}</h3>
                      <span className="rounded-md bg-slate-800 px-2 py-1 text-xs text-cyan-300">{report.symbol}</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-400">{report.sector} · {report.horizon}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs ${outlookStyle(report.outlook)}`}>
                      <OutlookIcon value={report.outlook} />
                      {report.outlook}
                    </span>
                    <button onClick={() => deleteReport(report.id)} aria-label="Delete report" className="rounded-lg p-2 text-red-400 hover:bg-red-950">
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-[#101e30] p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-cyan-300">
                    <BookOpen size={16} /> Investment Thesis
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{report.thesis}</p>
                </div>

                <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-slate-400">
                  <span>Analyst: {report.analyst}</span>
                  <span>
                    {report.targetPrice > 0
                      ? `Illustrative target: PKR ${report.targetPrice.toLocaleString("en-PK")}`
                      : "Target price not provided"}
                  </span>
                </div>
              </article>
            ))}

            {filteredReports.length === 0 && (
              <p className="py-8 text-center text-slate-400">No research reports found.</p>
            )}
          </div>
        </section>

        <div className="rounded-xl border border-amber-900/60 bg-amber-950/20 p-4 text-sm text-amber-200">
          Demo notice: Example reports are illustrative, not verified investment
          research. New reports currently remain in page state only.
          Persistent storage, analyst attribution and report approvals will
          be connected through the backend.
        </div>

      </div>
    </main>
  );
}
