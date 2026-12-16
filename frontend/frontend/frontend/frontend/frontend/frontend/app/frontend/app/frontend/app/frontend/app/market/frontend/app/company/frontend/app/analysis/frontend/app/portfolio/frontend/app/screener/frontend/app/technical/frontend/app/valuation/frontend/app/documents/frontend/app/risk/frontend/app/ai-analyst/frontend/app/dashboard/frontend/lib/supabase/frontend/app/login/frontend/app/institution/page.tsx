
"use client";

import { useState } from "react";
import {
  Building2,
  Users,
  Wallet,
  TrendingUp,
  ShieldCheck,
  ClipboardCheck,
  Plus,
  ArrowUpRight,
  BriefcaseBusiness,
  PieChart,
} from "lucide-react";

const initialFunds = [
  {
    name: "Growth Equity Fund",
    type: "Equity",
    manager: "Investment Team A",
    capital: 50000000,
    allocation: 62,
    status: "Active",
  },
  {
    name: "Income & Stability Fund",
    type: "Income",
    manager: "Investment Team B",
    capital: 30000000,
    allocation: 25,
    status: "Active",
  },
  {
    name: "Strategic Opportunities",
    type: "Balanced",
    manager: "Investment Team C",
    capital: 20000000,
    allocation: 13,
    status: "Under Review",
  },
];

const formatPKR = (amount: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function InstitutionPage() {
  const [funds, setFunds] = useState(initialFunds);
  const [showForm, setShowForm] = useState(false);
  const [fundName, setFundName] = useState("");
  const [fundType, setFundType] = useState("Equity");
  const [capital, setCapital] = useState("");

  const totalCapital = funds.reduce(
    (total, fund) => total + fund.capital,
    0
  );

  function addFund(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const amount = Number(capital);

    if (!fundName.trim() || !Number.isFinite(amount) || amount <= 0) {
      return;
    }

    setFunds([
      ...funds,
      {
        name: fundName.trim(),
        type: fundType,
        manager: "Unassigned",
        capital: amount,
        allocation: 0,
        status: "Under Review",
      },
    ]);

    setFundName("");
    setCapital("");
    setFundType("Equity");
    setShowForm(false);
  }

  const stats = [
    {
      title: "Total Fund Capital",
      value: formatPKR(totalCapital),
      icon: Wallet,
      note: "Illustrative demo capital",
    },
    {
      title: "Investment Funds",
      value: String(funds.length),
      icon: PieChart,
      note: "Funds in workspace",
    },
    {
      title: "Investment Teams",
      value: "03",
      icon: Users,
      note: "Illustrative team structure",
    },
    {
      title: "Pending Reviews",
      value: String(funds.filter(f => f.status === "Under Review").length),
      icon: ClipboardCheck,
      note: "Require human review",
    },
  ];

  return (
    <main className="min-h-screen bg-[#07111f] p-5 text-white md:p-9">
      <div className="mx-auto max-w-7xl space-y-8">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-cyan-400">
              <Building2 size={17} />
              EQUITRA X / INSTITUTIONAL
            </div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Institutional Workspace
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Centralized investment and fund management environment.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            <Plus size={18} />
            Create Investment Fund
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{item.title}</p>
                  <Icon className="text-cyan-400" size={21} />
                </div>
                <h2 className="mt-4 text-2xl font-bold">{item.value}</h2>
                <p className="mt-2 text-xs text-slate-500">{item.note}</p>
              </div>
            );
          })}
        </div>

        {showForm && (
          <form onSubmit={addFund} className="rounded-2xl border border-cyan-900 bg-[#101e30] p-6">
            <h2 className="mb-5 text-xl font-bold">Create New Fund</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <input
                required
                value={fundName}
                onChange={(e) => setFundName(e.target.value)}
                placeholder="Fund name"
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3 outline-none focus:border-cyan-400"
              />
              <select
                value={fundType}
                onChange={(e) => setFundType(e.target.value)}
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3"
              >
                <option>Equity</option>
                <option>Income</option>
                <option>Balanced</option>
                <option>Money Market</option>
              </select>
              <input
                required
                type="number"
                min="1"
                value={capital}
                onChange={(e) => setCapital(e.target.value)}
                placeholder="Initial capital (PKR)"
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3 outline-none focus:border-cyan-400"
              />
            </div>
            <button className="mt-5 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950">
              Save Fund
            </button>
          </form>
        )}

        <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">Investment Funds</h2>
              <p className="mt-1 text-sm text-slate-400">
                Fund-level capital and management overview.
              </p>
            </div>
            <span className="rounded-full bg-cyan-950 px-3 py-1 text-xs text-cyan-300">
              {funds.length} Funds
            </span>
          </div>

          <div className="space-y-3">
            {funds.map((fund, index) => (
              <div key={`${fund.name}-${index}`} className="rounded-xl border border-slate-800 bg-[#0b1727] p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{fund.name}</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {fund.type} · {fund.manager}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-bold">{formatPKR(fund.capital)}</p>
                    <span className={`mt-1 inline-block rounded-full px-3 py-1 text-xs ${
                      fund.status === "Active"
                        ? "bg-emerald-950 text-emerald-400"
                        : "bg-amber-950 text-amber-400"
                    }`}>
                      {fund.status}
                    </span>
                  </div>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-cyan-400"
                    style={{ width: `${Math.min(fund.allocation, 100)}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Illustrative allocation: {fund.allocation}%
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
            <BriefcaseBusiness className="mb-4 text-cyan-400" size={25} />
            <h3 className="font-semibold">Portfolio Oversight</h3>
            <p className="mt-2 text-sm text-slate-400">
              Monitor investment portfolios and capital allocation.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
            <ShieldCheck className="mb-4 text-cyan-400" size={25} />
            <h3 className="font-semibold">Governance & Controls</h3>
            <p className="mt-2 text-sm text-slate-400">
              Structure investment reviews and approval responsibilities.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
            <TrendingUp className="mb-4 text-cyan-400" size={25} />
            <h3 className="font-semibold">Performance Intelligence</h3>
            <p className="mt-2 text-sm text-slate-400">
              Prepare fund performance and allocation analysis.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-amber-900/60 bg-amber-950/20 p-4 text-sm text-amber-200">
          <div className="flex items-center gap-2 font-semibold">
            <ArrowUpRight size={17} />
            Demonstration environment
          </div>
          <p className="mt-2 text-amber-200/70">
            Initial funds and team figures are illustrative. New funds are
            currently stored in page state only. Database persistence,
            user permissions, audit logs and real investment approvals
            will be implemented in the backend phase. No trades are executed.
          </p>
        </div>

      </div>
    </main>
  );
}
