
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Plus,
  Trash2,
  TrendingUp,
  Wallet,
  PieChart,
} from "lucide-react";

type Holding = {
  id: number;
  symbol: string;
  company: string;
  quantity: number;
  buyPrice: number;
  currentPrice: number;
};

export default function PortfolioPage() {
  const [holdings, setHoldings] = useState<Holding[]>([
    { id: 1, symbol: "FFC", company: "Fauji Fertilizer", quantity: 100, buyPrice: 250, currentPrice: 260 },
    { id: 2, symbol: "UBL", company: "United Bank Limited", quantity: 50, buyPrice: 300, currentPrice: 290 },
    { id: 3, symbol: "SYS", company: "Systems Limited", quantity: 30, buyPrice: 150, currentPrice: 165 },
  ]);

  const [form, setForm] = useState({
    symbol: "",
    company: "",
    quantity: "",
    buyPrice: "",
    currentPrice: "",
  });

  const [message, setMessage] = useState("");

  const totals = useMemo(() => {
    const cost = holdings.reduce(
      (sum, item) => sum + item.quantity * item.buyPrice,
      0
    );

    const value = holdings.reduce(
      (sum, item) => sum + item.quantity * item.currentPrice,
      0
    );

    const profit = value - cost;

    return {
      cost,
      value,
      profit,
      returnPercent: cost ? (profit / cost) * 100 : 0,
    };
  }, [holdings]);

  const addHolding = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const quantity = Number(form.quantity);
    const buyPrice = Number(form.buyPrice);
    const currentPrice = Number(form.currentPrice);

    if (
      !form.symbol.trim() ||
      !form.company.trim() ||
      !Number.isFinite(quantity) ||
      !Number.isFinite(buyPrice) ||
      !Number.isFinite(currentPrice) ||
      quantity <= 0 ||
      buyPrice <= 0 ||
      currentPrice <= 0
    ) {
      setMessage("Please enter valid values in all fields.");
      return;
    }

    const newHolding: Holding = {
      id: Date.now(),
      symbol: form.symbol.trim().toUpperCase(),
      company: form.company.trim(),
      quantity,
      buyPrice,
      currentPrice,
    };

    setHoldings((previous) => [...previous, newHolding]);

    setForm({
      symbol: "",
      company: "",
      quantity: "",
      buyPrice: "",
      currentPrice: "",
    });

    setMessage("Investment added successfully.");
  };

  const removeHolding = (id: number) => {
    setHoldings((previous) => previous.filter((item) => item.id !== id));
  };

  const money = (amount: number) =>
    `Rs. ${amount.toLocaleString("en-PK", {
      maximumFractionDigits: 2,
    })}`;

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
            <BriefcaseBusiness size={18} /> EQUITRA X / PORTFOLIO
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">
            Portfolio Intelligence
          </h1>
          <p className="mt-3 text-slate-400">
            Track your investments, portfolio value and investment performance.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">
          Demonstration portfolio: the initial holdings and prices are sample
          figures, not live PSX market data. Enter verified prices for accurate
          calculations.
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Investment",
              value: money(totals.cost),
              icon: Wallet,
            },
            {
              title: "Portfolio Value",
              value: money(totals.value),
              icon: PieChart,
            },
            {
              title: "Total Profit / Loss",
              value: money(totals.profit),
              icon: TrendingUp,
            },
            {
              title: "Portfolio Return",
              value: `${totals.returnPercent.toFixed(2)}%`,
              icon: BriefcaseBusiness,
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-white/10 bg-[#101d30] p-5"
            >
              <card.icon className="mb-4 text-cyan-400" size={23} />
              <p className="text-sm text-slate-400">{card.title}</p>
              <h2
                className={`mt-2 break-words text-xl font-bold ${
                  card.title === "Total Profit / Loss"
                    ? totals.profit >= 0
                      ? "text-emerald-400"
                      : "text-red-400"
                    : "text-white"
                }`}
              >
                {card.value}
              </h2>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
          <section className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
            <div className="mb-5 flex items-center gap-2">
              <Plus className="text-cyan-400" size={21} />
              <h2 className="text-lg font-semibold">Add Investment</h2>
            </div>

            <form onSubmit={addHolding} className="space-y-4">
              {[
                { key: "symbol", label: "Stock Symbol", placeholder: "e.g. FFC", type: "text" },
                { key: "company", label: "Company Name", placeholder: "Company name", type: "text" },
                { key: "quantity", label: "Number of Shares", placeholder: "e.g. 100", type: "number" },
                { key: "buyPrice", label: "Purchase Price (PKR)", placeholder: "e.g. 250", type: "number" },
                { key: "currentPrice", label: "Current Price (PKR)", placeholder: "e.g. 260", type: "number" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm text-slate-300">
                    {field.label}
                  </label>
                  <input
                    required
                    min={field.type === "number" ? "0.01" : undefined}
                    step={field.type === "number" ? "any" : undefined}
                    type={field.type}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) =>
                      setForm((previous) => ({
                        ...previous,
                        [field.key]: e.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-white/10 bg-[#07111f] px-4 py-3 text-sm outline-none focus:border-cyan-400"
                  />
                </div>
              ))}

              {message && (
                <p className="text-sm text-cyan-300">{message}</p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-400"
              >
                <Plus size={18} /> Add to Portfolio
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">My Holdings</h2>
                <p className="mt-1 text-sm text-slate-400">
                  {holdings.length} investments in your portfolio
                </p>
              </div>
              <span className="rounded-lg bg-cyan-400/10 px-3 py-2 text-xs text-cyan-300">
                Manual price entry
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs text-slate-500">
                    <th className="pb-4">Company</th>
                    <th className="pb-4">Shares</th>
                    <th className="pb-4">Buy Price</th>
                    <th className="pb-4">Current</th>
                    <th className="pb-4">Profit / Loss</th>
                    <th className="pb-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((item) => {
                    const cost = item.quantity * item.buyPrice;
                    const value = item.quantity * item.currentPrice;
                    const profit = value - cost;

                    return (
                      <tr
                        key={item.id}
                        className="border-b border-white/5"
                      >
                        <td className="py-5">
                          <p className="font-semibold">{item.symbol}</p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.company}
                          </p>
                        </td>
                        <td>{item.quantity}</td>
                        <td>{money(item.buyPrice)}</td>
                        <td>{money(item.currentPrice)}</td>
                        <td
                          className={
                            profit >= 0 ? "text-emerald-400" : "text-red-400"
                          }
                        >
                          {money(profit)}
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => removeHolding(item.id)}
                            aria-label={`Remove ${item.symbol}`}
                            className="rounded-lg p-2 text-red-400 hover:bg-red-400/10"
                          >
                            <Trash2 size={17} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {holdings.length === 0 && (
                <p className="py-12 text-center text-sm text-slate-500">
                  No investments yet. Add your first investment.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
