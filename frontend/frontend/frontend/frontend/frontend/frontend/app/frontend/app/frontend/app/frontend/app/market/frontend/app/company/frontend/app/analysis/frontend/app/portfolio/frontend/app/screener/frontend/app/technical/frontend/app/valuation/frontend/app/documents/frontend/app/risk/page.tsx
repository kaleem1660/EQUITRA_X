
"use client";

import { useMemo, useState } from "react";
import {
  ShieldAlert,
  Activity,
  AlertTriangle,
  Target,
  TrendingDown,
  PieChart,
} from "lucide-react";

type Holding = {
  id: number;
  symbol: string;
  value: number;
  beta: number;
  stopLoss: number;
};

const initialHoldings: Holding[] = [
  { id: 1, symbol: "FFC", value: 35000, beta: 0.85, stopLoss: 8 },
  { id: 2, symbol: "UBL", value: 30000, beta: 1.10, stopLoss: 10 },
  { id: 3, symbol: "SYS", value: 20000, beta: 1.35, stopLoss: 12 },
];

export default function RiskPage() {
  const [holdings, setHoldings] = useState(initialHoldings);
  const [capital, setCapital] = useState(100000);
  const [symbol, setSymbol] = useState("");
  const [value, setValue] = useState("10000");
  const [beta, setBeta] = useState("1.00");
  const [stopLoss, setStopLoss] = useState("10");

  const totalInvested = holdings.reduce((sum, h) => sum + h.value, 0);

  const weightedBeta = useMemo(() => {
    if (!totalInvested) return 0;
    return holdings.reduce(
      (sum, h) => sum + h.value * h.beta,
      0
    ) / totalInvested;
  }, [holdings, totalInvested]);

  const largestPosition = holdings.length
    ? Math.max(...holdings.map((h) => h.value))
    : 0;

  const concentration = totalInvested
    ? (largestPosition / totalInvested) * 100
    : 0;

  const estimatedLoss = holdings.reduce(
    (sum, h) => sum + h.value * (h.stopLoss / 100),
    0
  );

  const exposure = capital > 0 ? (totalInvested / capital) * 100 : 0;

  const riskScore = Math.min(
    100,
    Math.round(
      concentration * 0.35 +
      weightedBeta * 25 +
      exposure * 0.2
    )
  );

  const riskLevel =
    riskScore < 35 ? "Low" : riskScore < 65 ? "Moderate" : "High";

  function addHolding() {
    if (!symbol.trim() || Number(value) <= 0 || Number(beta) < 0) return;

    setHoldings((current) => [
      ...current,
      {
        id: Date.now(),
        symbol: symbol.trim().toUpperCase(),
        value: Number(value),
        beta: Number(beta),
        stopLoss: Math.min(100, Math.max(0, Number(stopLoss))),
      },
    ]);

    setSymbol("");
    setValue("10000");
    setBeta("1.00");
    setStopLoss("10");
  }

  function removeHolding(id: number) {
    setHoldings((current) => current.filter((h) => h.id !== id));
  }

  const money = (amount: number) =>
    `PKR ${amount.toLocaleString("en-PK", {
      maximumFractionDigits: 0,
    })}`;

  return (
    <main className="min-h-screen bg-[#07111f] p-5 text-white md:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <div>
          <div className="mb-2 flex items-center gap-2 text-cyan-400">
            <ShieldAlert size={19} />
            <span className="text-sm font-semibold tracking-widest">
              EQUITRA X / RISK ENGINE
            </span>
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">
            Risk Intelligence
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Monitor portfolio exposure, concentration and estimated downside risk.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Invested",
              value: money(totalInvested),
              icon: PieChart,
            },
            {
              label: "Portfolio Beta",
              value: weightedBeta.toFixed(2),
              icon: Activity,
            },
            {
              label: "Largest Position",
              value: `${concentration.toFixed(1)}%`,
              icon: Target,
            },
            {
              label: "Estimated Stop-Loss",
              value: money(estimatedLoss),
              icon: TrendingDown,
            },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">{item.label}</p>
                <item.icon className="text-cyan-400" size={20} />
              </div>
              <p className="mt-4 text-2xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6 lg:col-span-2">
            <h2 className="text-xl font-bold">Portfolio Risk Assessment</h2>
            <p className="mt-1 text-sm text-slate-400">
              An illustrative score based on the entered portfolio data.
            </p>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-full border-8 border-cyan-500/60">
                <span className="text-4xl font-bold">{riskScore}</span>
                <span className="text-xs text-slate-400">Risk Score / 100</span>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    size={20}
                    className={
                      riskLevel === "High"
                        ? "text-red-400"
                        : riskLevel === "Moderate"
                        ? "text-yellow-400"
                        : "text-emerald-400"
                    }
                  />
                  <span className="text-lg font-semibold">
                    {riskLevel} Risk
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {riskLevel === "High"
                    ? "Your portfolio shows relatively high concentration or exposure. Review position sizes and risk limits."
                    : riskLevel === "Moderate"
                    ? "Your portfolio has a moderate level of estimated risk. Monitor concentration and individual holdings."
                    : "Your portfolio currently shows relatively lower estimated risk under this simplified model."}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">Capital Utilization</span>
                  <span>{exposure.toFixed(1)}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-cyan-400"
                    style={{ width: `${Math.min(exposure, 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">Position Concentration</span>
                  <span>{concentration.toFixed(1)}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-purple-400"
                    style={{ width: `${Math.min(concentration, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
            <h2 className="text-xl font-bold">Risk Parameters</h2>
            <p className="mt-1 text-sm text-slate-400">
              Update your investment capital.
            </p>
            <label className="mt-6 block text-sm text-slate-300">
              Total Investment Capital (PKR)
            </label>
            <input
              type="number"
              min="1"
              value={capital}
              onChange={(e) => setCapital(Math.max(0, Number(e.target.value)))}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-[#07111f] p-3 outline-none focus:border-cyan-400"
            />
            <div className="mt-5 rounded-xl bg-[#07111f] p-4">
              <p className="text-sm text-slate-400">Estimated downside</p>
              <p className="mt-2 text-2xl font-bold text-red-400">
                {money(estimatedLoss)}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Based on the stop-loss percentages entered for each holding.
              </p>
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
          <h2 className="text-xl font-bold">Add Portfolio Position</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="text-sm text-slate-400">Stock Symbol</label>
              <input
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                placeholder="e.g. MEBL"
                className="mt-2 w-full rounded-xl border border-slate-700 bg-[#07111f] p-3 outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400">Position Value (PKR)</label>
              <input
                type="number"
                min="1"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-[#07111f] p-3 outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400">Beta</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={beta}
                onChange={(e) => setBeta(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-[#07111f] p-3 outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400">Stop-Loss (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-[#07111f] p-3 outline-none focus:border-cyan-400"
              />
            </div>
          </div>
          <button
            onClick={addHolding}
            className="mt-5 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            + Add Position
          </button>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#101e30]">
          <div className="border-b border-slate-800 p-6">
            <h2 className="text-xl font-bold">Position Risk Breakdown</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#07111f] text-slate-400">
                <tr>
                  <th className="p-4">Symbol</th>
                  <th className="p-4">Value</th>
                  <th className="p-4">Portfolio Weight</th>
                  <th className="p-4">Beta</th>
                  <th className="p-4">Stop-Loss</th>
                  <th className="p-4">Estimated Loss</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {holdings.map((h) => (
                  <tr key={h.id} className="border-t border-slate-800">
                    <td className="p-4 font-bold">{h.symbol}</td>
                    <td className="p-4">{money(h.value)}</td>
                    <td className="p-4">
                      {totalInvested
                        ? ((h.value / totalInvested) * 100).toFixed(1)
                        : "0.0"}%
                    </td>
                    <td className="p-4">{h.beta.toFixed(2)}</td>
                    <td className="p-4">{h.stopLoss}%</td>
                    <td className="p-4 text-red-400">
                      {money(h.value * h.stopLoss / 100)}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => removeHolding(h.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
                {holdings.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-slate-500">
                      No positions added yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <p className="text-xs leading-5 text-slate-500">
          Demo notice: Initial holdings and beta values are illustrative, not live PSX data.
          The risk score is a simplified educational indicator, not a validated risk model.
          Actual beta and volatility require verified historical market data.
        </p>
      </div>
    </main>
  );
}
