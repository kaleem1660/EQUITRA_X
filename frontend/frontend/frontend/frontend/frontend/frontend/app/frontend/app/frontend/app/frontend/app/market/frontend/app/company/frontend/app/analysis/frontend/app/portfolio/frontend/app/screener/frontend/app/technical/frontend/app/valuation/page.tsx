
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calculator,
  TrendingUp,
  Target,
  Info,
} from "lucide-react";

export default function ValuationPage() {
  const [price, setPrice] = useState("250");
  const [dividend, setDividend] = useState("15");
  const [growth, setGrowth] = useState("5");
  const [requiredReturn, setRequiredReturn] = useState("12");
  const [eps, setEps] = useState("30");
  const [fairPE, setFairPE] = useState("10");

  const results = useMemo(() => {
    const currentPrice = Number(price);
    const d0 = Number(dividend);
    const g = Number(growth);
    const r = Number(requiredReturn);
    const earnings = Number(eps);
    const pe = Number(fairPE);

    const validPrice = Number.isFinite(currentPrice) && currentPrice > 0;
    const validDDM =
      Number.isFinite(d0) &&
      d0 >= 0 &&
      Number.isFinite(g) &&
      Number.isFinite(r) &&
      r > g &&
      g >= 0;

    const ddm = validDDM
      ? (d0 * (1 + g / 100)) / ((r - g) / 100)
      : null;

    const peValue =
      Number.isFinite(earnings) &&
      earnings > 0 &&
      Number.isFinite(pe) &&
      pe > 0
        ? earnings * pe
        : null;

    const marginOfSafety = (fairValue: number | null) =>
      fairValue !== null && validPrice
        ? ((fairValue - currentPrice) / fairValue) * 100
        : null;

    return {
      ddm,
      peValue,
      ddmMOS: marginOfSafety(ddm),
      peMOS: marginOfSafety(peValue),
      currentPrice,
      validPrice,
    };
  }, [price, dividend, growth, requiredReturn, eps, fairPE]);

  const format = (value: number | null) =>
    value === null || !Number.isFinite(value)
      ? "Not available"
      : `Rs. ${value.toFixed(2)}`;

  const mosFormat = (value: number | null) =>
    value === null || !Number.isFinite(value)
      ? "Not available"
      : `${value.toFixed(2)}%`;

  const reset = () => {
    setPrice("250");
    setDividend("15");
    setGrowth("5");
    setRequiredReturn("12");
    setEps("30");
    setFairPE("10");
  };

  const fields = [
    { label: "Current Market Price (PKR)", value: price, change: setPrice },
    { label: "Annual Dividend per Share (D₀)", value: dividend, change: setDividend },
    { label: "Expected Dividend Growth (%)", value: growth, change: setGrowth },
    { label: "Required Rate of Return (%)", value: requiredReturn, change: setRequiredReturn },
    { label: "Earnings per Share (EPS)", value: eps, change: setEps },
    { label: "Estimated Fair P/E Multiple", value: fairPE, change: setFairPE },
  ];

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
            <Calculator size={18} /> EQUITRA X / VALUATION
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">
            Valuation Intelligence
          </h1>
          <p className="mt-3 text-slate-400">
            Estimate intrinsic value and compare it with the current market price.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">
          Demonstration calculator. The initial figures are illustrative, not
          verified data for any listed company. Valuation estimates depend on
          assumptions and are not guaranteed market prices.
        </div>

        <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
          <section className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Valuation Assumptions</h2>
              <button
                onClick={reset}
                className="text-xs text-slate-400 hover:text-white"
              >
                Reset
              </button>
            </div>

            <div className="space-y-4">
              {fields.map((field) => (
                <div key={field.label}>
                  <label className="mb-2 block text-sm text-slate-300">
                    {field.label}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={field.value}
                    onChange={(e) => field.change(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#07111f] px-4 py-3 text-sm outline-none focus:border-cyan-400"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#07111f] p-4">
              <div className="flex gap-2 text-sm text-cyan-300">
                <Info size={17} />
                Model assumptions
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                DDM assumes dividends grow at a constant rate indefinitely.
                P/E valuation assumes an estimated fair earnings multiple.
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
                <div className="mb-3 flex items-center gap-2 text-cyan-400">
                  <TrendingUp size={20} />
                  <span className="text-sm">DDM Fair Value</span>
                </div>
                <h2 className="text-3xl font-bold">
                  {format(results.ddm)}
                </h2>
                <p className="mt-3 text-xs text-slate-400">
                  Gordon Growth Dividend Discount Model
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
                <div className="mb-3 flex items-center gap-2 text-purple-400">
                  <Target size={20} />
                  <span className="text-sm">P/E Fair Value</span>
                </div>
                <h2 className="text-3xl font-bold">
                  {format(results.peValue)}
                </h2>
                <p className="mt-3 text-xs text-slate-400">
                  EPS × Estimated Fair P/E
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
              <h2 className="mb-2 text-xl font-bold">Investment Valuation Comparison</h2>
              <p className="mb-6 text-sm text-slate-400">
                Compare estimated fair values against your entered market price.
              </p>

              <div className="mb-5 rounded-xl bg-[#07111f] p-5">
                <p className="text-sm text-slate-400">Entered Market Price</p>
                <h3 className="mt-2 text-2xl font-bold">
                  {results.validPrice ? format(results.currentPrice) : "Invalid price"}
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  {
                    name: "DDM Model",
                    value: results.ddm,
                    mos: results.ddmMOS,
                  },
                  {
                    name: "P/E Model",
                    value: results.peValue,
                    mos: results.peMOS,
                  },
                ].map((model) => (
                  <div
                    key={model.name}
                    className="rounded-xl border border-white/10 bg-[#07111f] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-semibold">{model.name}</h3>
                      <span className="text-lg font-bold text-cyan-300">
                        {format(model.value)}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                      <span className="text-slate-400">Margin of Safety</span>
                      <span className="font-semibold">
                        {mosFormat(model.mos)}
                      </span>
                    </div>

                    {model.value !== null && results.validPrice && (
                      <p className="mt-3 text-xs text-slate-500">
                        {results.currentPrice < model.value
                          ? "Market price is below this estimated fair value."
                          : results.currentPrice > model.value
                          ? "Market price is above this estimated fair value."
                          : "Market price equals this estimated fair value."}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
              <h2 className="mb-4 text-lg font-bold">Valuation Formulas</h2>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-cyan-300">
                    Gordon Growth DDM
                  </p>
                  <p className="mt-2 text-slate-400">
                    P₀ = D₁ / (r − g)
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    D₁ = D₀ × (1 + g), and r must be greater than g.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-purple-300">
                    P/E Valuation
                  </p>
                  <p className="mt-2 text-slate-400">
                    Fair Value = EPS × Fair P/E
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-emerald-300">
                    Margin of Safety
                  </p>
                  <p className="mt-2 text-slate-400">
                    (Fair Value − Market Price) / Fair Value × 100
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
