
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calculator,
  TrendingUp,
  Wallet,
  Activity,
  RefreshCw,
} from "lucide-react";

export default function AnalysisPage() {
  const [data, setData] = useState({
    revenue: "10000000",
    cost: "6000000",
    netIncome: "1500000",
    currentAssets: "5000000",
    currentLiabilities: "2500000",
    totalAssets: "12000000",
    totalLiabilities: "5000000",
    equity: "7000000",
    inventory: "1000000",
  });

  const update = (key: string, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const number = (key: keyof typeof data) =>
    Math.max(0, Number(data[key]) || 0);

  const revenue = number("revenue");
  const cost = number("cost");
  const income = number("netIncome");
  const currentAssets = number("currentAssets");
  const currentLiabilities = number("currentLiabilities");
  const assets = number("totalAssets");
  const liabilities = number("totalLiabilities");
  const equity = number("equity");
  const inventory = number("inventory");

  const ratios = [
    {
      name: "Gross Profit Margin",
      value: revenue ? ((revenue - cost) / revenue) * 100 : null,
      unit: "%",
      formula: "(Revenue − Cost of Sales) / Revenue × 100",
      description: "Measures profit earned after covering cost of sales.",
    },
    {
      name: "Net Profit Margin",
      value: revenue ? (income / revenue) * 100 : null,
      unit: "%",
      formula: "Net Income / Revenue × 100",
      description: "Shows how much net profit is earned from sales.",
    },
    {
      name: "Current Ratio",
      value: currentLiabilities ? currentAssets / currentLiabilities : null,
      unit: "x",
      formula: "Current Assets / Current Liabilities",
      description: "Measures the ability to pay short-term obligations.",
    },
    {
      name: "Quick Ratio",
      value: currentLiabilities
        ? (currentAssets - inventory) / currentLiabilities
        : null,
      unit: "x",
      formula: "(Current Assets − Inventory) / Current Liabilities",
      description: "Measures short-term liquidity without inventory.",
    },
    {
      name: "Debt to Asset Ratio",
      value: assets ? (liabilities / assets) * 100 : null,
      unit: "%",
      formula: "Total Liabilities / Total Assets × 100",
      description: "Shows the proportion of assets financed by liabilities.",
    },
    {
      name: "Return on Assets",
      value: assets ? (income / assets) * 100 : null,
      unit: "%",
      formula: "Net Income / Total Assets × 100",
      description: "Measures profit generated from total assets.",
    },
    {
      name: "Return on Equity",
      value: equity ? (income / equity) * 100 : null,
      unit: "%",
      formula: "Net Income / Shareholders' Equity × 100",
      description: "Measures returns generated on shareholders' funds.",
    },
  ];

  const moneyFields = [
    { key: "revenue", label: "Revenue" },
    { key: "cost", label: "Cost of Sales" },
    { key: "netIncome", label: "Net Income" },
    { key: "currentAssets", label: "Current Assets" },
    { key: "currentLiabilities", label: "Current Liabilities" },
    { key: "totalAssets", label: "Total Assets" },
    { key: "totalLiabilities", label: "Total Liabilities" },
    { key: "equity", label: "Shareholders' Equity" },
    { key: "inventory", label: "Inventory" },
  ] as const;

  const format = (value: number | null, unit: string) =>
    value === null || !Number.isFinite(value)
      ? "N/A"
      : `${value.toFixed(2)}${unit}`;

  const reset = () => {
    setData({
      revenue: "0",
      cost: "0",
      netIncome: "0",
      currentAssets: "0",
      currentLiabilities: "0",
      totalAssets: "0",
      totalLiabilities: "0",
      equity: "0",
      inventory: "0",
    });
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
            <Calculator size={18} /> EQUITRA X / ANALYTICS
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">
            Financial Analysis Engine
          </h1>
          <p className="mt-3 text-slate-400">
            Calculate financial ratios and evaluate company performance using
            financial statement figures.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">
          These are illustrative starting figures, not verified financial
          information for any PSX-listed company. Replace them with actual
          statement data before making an investment assessment.
        </div>

        <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
          <section className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Financial Inputs</h2>
              <button
                onClick={reset}
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-white"
              >
                <RefreshCw size={14} /> Reset
              </button>
            </div>

            <p className="mb-5 text-xs text-slate-500">
              Enter values in PKR. All calculations update automatically.
            </p>

            <div className="space-y-4">
              {moneyFields.map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm text-slate-300">
                    {field.label}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={data[field.key]}
                    onChange={(e) => update(field.key, e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#07111f] px-4 py-3 text-sm outline-none focus:border-cyan-400"
                  />
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#101d30] p-5">
                <Wallet className="mb-3 text-cyan-400" size={22} />
                <p className="text-sm text-slate-400">Revenue</p>
                <h3 className="mt-2 text-xl font-bold">
                  {revenue.toLocaleString("en-PK")}
                </h3>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#101d30] p-5">
                <TrendingUp className="mb-3 text-emerald-400" size={22} />
                <p className="text-sm text-slate-400">Net Income</p>
                <h3 className="mt-2 text-xl font-bold">
                  {income.toLocaleString("en-PK")}
                </h3>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#101d30] p-5">
                <Activity className="mb-3 text-purple-400" size={22} />
                <p className="text-sm text-slate-400">Total Assets</p>
                <h3 className="mt-2 text-xl font-bold">
                  {assets.toLocaleString("en-PK")}
                </h3>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold">Calculated Ratios</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Live calculations based on your entered figures.
                </p>
              </div>

              <div className="space-y-3">
                {ratios.map((ratio) => (
                  <div
                    key={ratio.name}
                    className="rounded-xl border border-white/10 bg-[#07111f] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{ratio.name}</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {ratio.description}
                        </p>
                      </div>
                      <span className="text-xl font-bold text-cyan-300">
                        {format(ratio.value, ratio.unit)}
                      </span>
                    </div>
                    <p className="mt-3 border-t border-white/5 pt-3 text-xs text-slate-500">
                      Formula: {ratio.formula}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
