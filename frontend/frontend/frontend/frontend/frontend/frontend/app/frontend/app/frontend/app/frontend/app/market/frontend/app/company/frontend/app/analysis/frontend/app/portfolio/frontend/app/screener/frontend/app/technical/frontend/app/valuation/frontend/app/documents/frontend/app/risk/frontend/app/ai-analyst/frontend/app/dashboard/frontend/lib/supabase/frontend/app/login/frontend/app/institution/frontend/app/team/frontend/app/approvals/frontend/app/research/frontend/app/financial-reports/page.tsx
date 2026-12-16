
"use client";

import { useMemo, useState } from "react";
import {
  FileSpreadsheet,
  TrendingUp,
  Wallet,
  Landmark,
  Download,
  BarChart3,
} from "lucide-react";

const statements = {
  "2024": {
    revenue: 125000000,
    cost: 76000000,
    operating: 22000000,
    netIncome: 14500000,
    assets: 180000000,
    liabilities: 95000000,
    equity: 85000000,
    operatingCash: 21000000,
    investingCash: -12000000,
    financingCash: -4000000,
  },
  "2025": {
    revenue: 148000000,
    cost: 87000000,
    operating: 28000000,
    netIncome: 19500000,
    assets: 210000000,
    liabilities: 105000000,
    equity: 105000000,
    operatingCash: 26000000,
    investingCash: -15000000,
    financingCash: -5000000,
  },
};

type StatementYear = keyof typeof statements;

const money = (value: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);

export default function FinancialReportsPage() {
  const [year, setYear] = useState<StatementYear>("2025");
  const [statement, setStatement] = useState("Income Statement");

  const data = statements[year];

  const previousYear = statements[
    year === "2025" ? "2024" : "2025"
  ];

  const change = useMemo(() => {
    return ((data.revenue - previousYear.revenue) /
      previousYear.revenue) * 100;
  }, [data.revenue, previousYear.revenue]);

  const rows = statement === "Income Statement"
    ? [
        ["Revenue", data.revenue],
        ["Cost of Sales", -data.cost],
        ["Gross Profit", data.revenue - data.cost],
        ["Operating Expenses", -data.operating],
        ["Net Income", data.netIncome],
      ]
    : statement === "Balance Sheet"
    ? [
        ["Total Assets", data.assets],
        ["Total Liabilities", data.liabilities],
        ["Shareholders' Equity", data.equity],
        ["Liabilities + Equity", data.liabilities + data.equity],
      ]
    : [
        ["Operating Cash Flow", data.operatingCash],
        ["Investing Cash Flow", data.investingCash],
        ["Financing Cash Flow", data.financingCash],
        ["Net Cash Flow", data.operatingCash + data.investingCash + data.financingCash],
      ];

  function exportCSV() {
    const csvRows = [
      ["Financial Statement", statement],
      ["Financial Year", year],
      ["Account", "Amount (PKR)"],
      ...rows.map(([label, value]) => [label, value]),
    ];

    const csv = csvRows.map(row =>
      row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `EQUITRA-${statement.replaceAll(" ", "-")}-${year}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#07111f] p-5 text-white md:p-9">
      <div className="mx-auto max-w-7xl space-y-8">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-3 text-sm text-cyan-400">EQUITRA X / FINANCIAL REPORTING</p>
            <h1 className="text-3xl font-bold md:text-4xl">Financial Reports Centre</h1>
            <p className="mt-2 text-sm text-slate-400">
              Explore and compare core financial statements.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
          >
            <Download size={18} /> Export CSV
          </button>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#101e30] p-5">
          <div>
            <p className="text-sm text-slate-400">Reporting Period</p>
            <h2 className="mt-1 text-lg font-bold">Annual Financial Statements</h2>
          </div>

          <select
            value={year}
            onChange={e => setYear(e.target.value as StatementYear)}
            className="rounded-xl border border-slate-700 bg-[#07111f] px-5 py-3"
          >
            <option value="2025">FY 2025</option>
            <option value="2024">FY 2024</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Revenue", value: money(data.revenue), icon: TrendingUp },
            { title: "Net Income", value: money(data.netIncome), icon: Wallet },
            { title: "Total Assets", value: money(data.assets), icon: Landmark },
            { title: "Total Equity", value: money(data.equity), icon: BarChart3 },
          ].map(item => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
                <Icon className="mb-3 text-cyan-400" size={23} />
                <p className="text-sm text-slate-400">{item.title}</p>
                <h2 className="mt-2 text-xl font-bold">{item.value}</h2>
              </div>
            );
          })}
        </div>

        <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">Statement Explorer</h2>
              <p className="mt-1 text-sm text-slate-400">
                Select a financial statement to explore.
              </p>
            </div>

            <select
              value={statement}
              onChange={e => setStatement(e.target.value)}
              className="rounded-xl border border-slate-700 bg-[#07111f] px-4 py-3"
            >
              <option>Income Statement</option>
              <option>Balance Sheet</option>
              <option>Cash Flow Statement</option>
            </select>
          </div>

          <div className="mb-4 flex items-center gap-2 text-cyan-300">
            <FileSpreadsheet size={20} />
            <h3 className="font-semibold">{statement} · FY {year}</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400">
                  <th className="px-3 py-4">Account Head</th>
                  <th className="px-3 py-4 text-right">Amount (PKR)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, value]) => (
                  <tr key={String(label)} className="border-b border-slate-800">
                    <td className="px-3 py-4">{label}</td>
                    <td className="px-3 py-4 text-right font-semibold">
                      {money(Number(value))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
          <h2 className="text-xl font-bold">Year-on-Year Revenue Comparison</h2>

          <div className="mt-5 grid grid-cols-2 gap-4">
            {(["2024", "2025"] as const).map(item => (
              <div key={item} className="rounded-xl bg-[#0b1727] p-5">
                <p className="text-sm text-slate-400">FY {item}</p>
                <h3 className="mt-2 text-xl font-bold">
                  {money(statements[item].revenue)}
                </h3>
                <div className="mt-4 h-2 rounded-full bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-cyan-400"
                    style={{
                      width: `${(statements[item].revenue /
                        Math.max(...Object.values(statements).map(x => x.revenue))) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-slate-300">
            Revenue change between selected and comparison year:{" "}
            <span className={change >= 0 ? "text-emerald-400" : "text-red-400"}>
              {change.toFixed(2)}%
            </span>
          </p>
        </section>

        <div className="rounded-xl border border-amber-900/60 bg-amber-950/20 p-4 text-sm text-amber-200">
          Demo notice: Financial figures are illustrative, not actual company
          financial statements. Real statement extraction, uploaded-document
          integration and database storage will be connected in the backend phase.
        </div>

      </div>
    </main>
  );
}
