
"use client";

import { useState } from "react";
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  Clock3,
  Plus,
  ShieldCheck,
} from "lucide-react";

type Proposal = {
  id: number;
  company: string;
  symbol: string;
  action: string;
  amount: number;
  risk: "Low" | "Medium" | "High";
  submittedBy: string;
  status: "Pending" | "Approved" | "Rejected";
};

const initialProposals: Proposal[] = [
  {
    id: 1,
    company: "Fauji Fertilizer Company",
    symbol: "FFC",
    action: "Buy",
    amount: 5000000,
    risk: "Medium",
    submittedBy: "Portfolio Manager",
    status: "Pending",
  },
  {
    id: 2,
    company: "United Bank Limited",
    symbol: "UBL",
    action: "Increase Holding",
    amount: 3000000,
    risk: "Low",
    submittedBy: "Investment Analyst",
    status: "Pending",
  },
  {
    id: 3,
    company: "Systems Limited",
    symbol: "SYS",
    action: "Buy",
    amount: 2000000,
    risk: "High",
    submittedBy: "Portfolio Manager",
    status: "Approved",
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);

export default function ApprovalsPage() {
  const [proposals, setProposals] = useState(initialProposals);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [company, setCompany] = useState("");
  const [symbol, setSymbol] = useState("");
  const [action, setAction] = useState("Buy");
  const [amount, setAmount] = useState("");
  const [risk, setRisk] = useState<Proposal["risk"]>("Medium");

  const pending = proposals.filter(p => p.status === "Pending").length;
  const approved = proposals.filter(p => p.status === "Approved").length;
  const rejected = proposals.filter(p => p.status === "Rejected").length;

  const visible = proposals.filter(p =>
    filter === "All" ? true : p.status === filter
  );

  function updateStatus(id: number, status: "Approved" | "Rejected") {
    setProposals(current =>
      current.map(p => p.id === id ? { ...p, status } : p)
    );
  }

  function addProposal(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const value = Number(amount);

    if (!company.trim() || !symbol.trim() || !Number.isFinite(value) || value <= 0) {
      return;
    }

    setProposals(current => [
      {
        id: Date.now(),
        company: company.trim(),
        symbol: symbol.trim().toUpperCase(),
        action,
        amount: value,
        risk,
        submittedBy: "Current User",
        status: "Pending",
      },
      ...current,
    ]);

    setCompany("");
    setSymbol("");
    setAmount("");
    setAction("Buy");
    setRisk("Medium");
    setShowForm(false);
  }

  return (
    <main className="min-h-screen bg-[#07111f] p-5 text-white md:p-9">
      <div className="mx-auto max-w-7xl space-y-8">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-3 text-sm text-cyan-400">EQUITRA X / GOVERNANCE</p>
            <h1 className="text-3xl font-bold md:text-4xl">Investment Approvals</h1>
            <p className="mt-2 text-sm text-slate-400">
              Review and track institutional investment proposals.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
          >
            <Plus size={18} /> New Proposal
          </button>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Pending Reviews", value: pending, icon: Clock3 },
            { label: "Approved", value: approved, icon: CheckCircle2 },
            { label: "Rejected", value: rejected, icon: XCircle },
          ].map(item => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
                <Icon className="mb-3 text-cyan-400" size={23} />
                <p className="text-sm text-slate-400">{item.label}</p>
                <h2 className="mt-2 text-3xl font-bold">{item.value}</h2>
              </div>
            );
          })}
        </div>

        {showForm && (
          <form onSubmit={addProposal} className="space-y-4 rounded-2xl border border-cyan-900 bg-[#101e30] p-6">
            <h2 className="text-xl font-bold">Submit Investment Proposal</h2>

            <div className="grid gap-4 md:grid-cols-2">
              <input
                required
                value={company}
                onChange={e => setCompany(e.target.value)}
                placeholder="Company name"
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3"
              />
              <input
                required
                value={symbol}
                onChange={e => setSymbol(e.target.value)}
                placeholder="Stock symbol e.g. FFC"
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3"
              />
              <select value={action} onChange={e => setAction(e.target.value)} className="rounded-xl border border-slate-700 bg-[#07111f] p-3">
                <option>Buy</option>
                <option>Sell</option>
                <option>Increase Holding</option>
                <option>Reduce Holding</option>
              </select>
              <input
                required
                type="number"
                min="1"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Proposed amount (PKR)"
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3"
              />
              <select value={risk} onChange={e => setRisk(e.target.value as Proposal["risk"])} className="rounded-xl border border-slate-700 bg-[#07111f] p-3">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <button className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950">
              Submit for Review
            </button>
          </form>
        )}

        <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold">Proposal Register</h2>
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="rounded-xl border border-slate-700 bg-[#07111f] px-4 py-2 text-sm"
            >
              <option>All</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className="space-y-4">
            {visible.map(proposal => (
              <article key={proposal.id} className="rounded-xl border border-slate-800 bg-[#0b1727] p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{proposal.company}</h3>
                    <p className="mt-1 text-sm text-cyan-300">{proposal.symbol} · {proposal.action}</p>
                    <p className="mt-2 text-xs text-slate-400">Submitted by: {proposal.submittedBy}</p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-bold">{money(proposal.amount)}</p>
                    <p className="mt-1 text-xs text-slate-400">Risk: {proposal.risk}</p>
                    <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs ${
                      proposal.status === "Approved"
                        ? "bg-emerald-950 text-emerald-400"
                        : proposal.status === "Rejected"
                        ? "bg-red-950 text-red-400"
                        : "bg-amber-950 text-amber-400"
                    }`}>
                      {proposal.status}
                    </span>
                  </div>
                </div>

                {proposal.status === "Pending" && (
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-800 pt-4">
                    <button
                      onClick={() => updateStatus(proposal.id, "Approved")}
                      className="flex items-center gap-2 rounded-lg bg-emerald-900/50 px-4 py-2 text-sm text-emerald-300 hover:bg-emerald-900"
                    >
                      <CheckCircle2 size={16} /> Approve
                    </button>
                    <button
                      onClick={() => updateStatus(proposal.id, "Rejected")}
                      className="flex items-center gap-2 rounded-lg bg-red-900/50 px-4 py-2 text-sm text-red-300 hover:bg-red-900"
                    >
                      <XCircle size={16} /> Reject
                    </button>
                  </div>
                )}
              </article>
            ))}

            {visible.length === 0 && (
              <p className="py-8 text-center text-slate-400">No proposals in this category.</p>
            )}
          </div>
        </section>

        <div className="rounded-xl border border-amber-900/60 bg-amber-950/20 p-4 text-sm text-amber-200">
          <div className="flex items-center gap-2 font-semibold">
            <ShieldCheck size={17} /> Governance notice
          </div>
          <p className="mt-2 text-amber-200/70">
            Sample proposals are illustrative. Decisions currently update
            browser page state only. Secure approvals, authorized reviewer
            permissions, timestamps and audit history require backend integration.
            No actual stock trades are placed.
          </p>
        </div>

      </div>
    </main>
  );
}
