
"use client";

import { useState } from "react";
import {
  Bot,
  Send,
  Sparkles,
  User,
  BrainCircuit,
  FileText,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

type Message = {
  role: "assistant" | "user";
  content: string;
};

const suggestions = [
  "Explain the difference between P/E and P/B ratio.",
  "How do I evaluate a company's profitability?",
  "What is the purpose of DCF valuation?",
  "How can I identify portfolio concentration risk?",
];

export default function AIAnalystPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to EQUITRA X AI Analyst. I can help you understand financial concepts, ratios, valuation methods and investment risk. Ask me a question to get started.",
    },
  ]);

  function sendMessage(text = question) {
    const cleaned = text.trim();
    if (!cleaned) return;

    setMessages((current) => [
      ...current,
      { role: "user", content: cleaned },
      {
        role: "assistant",
        content:
          "Your question has been received. The AI analysis service is not connected yet, so I cannot generate a verified answer at this stage. In the next integration phase, this assistant will connect to the financial analysis engine and an AI API to provide data-grounded responses.",
      },
    ]);

    setQuestion("");
  }

  return (
    <main className="min-h-screen bg-[#07111f] p-5 text-white md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7">
          <div className="mb-2 flex items-center gap-2 text-cyan-400">
            <BrainCircuit size={19} />
            <span className="text-sm font-semibold tracking-widest">
              EQUITRA X / INTELLIGENCE
            </span>
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">
            AI Financial Analyst
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Your central workspace for financial research and investment questions.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          <aside className="space-y-4 lg:col-span-1">
            <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-cyan-500/15 p-3 text-cyan-400">
                  <Bot size={25} />
                </div>
                <div>
                  <h2 className="font-semibold">Equitra Analyst</h2>
                  <p className="text-xs text-yellow-400">Integration pending</p>
                </div>
              </div>
              <div className="mt-5 border-t border-slate-800 pt-4">
                <p className="text-sm leading-6 text-slate-400">
                  AI-powered financial research assistant designed for individual
                  investors and institutional investment teams.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
              <h3 className="mb-4 font-semibold">Capabilities planned</h3>
              {[
                { icon: TrendingUp, label: "Fundamental analysis" },
                { icon: FileText, label: "Financial report analysis" },
                { icon: Sparkles, label: "Valuation explanations" },
                { icon: ShieldCheck, label: "Risk assessment" },
              ].map((item) => (
                <div key={item.label} className="mb-4 flex items-center gap-3 text-sm text-slate-300 last:mb-0">
                  <item.icon size={17} className="text-cyan-400" />
                  {item.label}
                </div>
              ))}
            </div>
          </aside>

          <section className="flex min-h-[650px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#101e30] lg:col-span-3">
            <div className="flex items-center justify-between border-b border-slate-800 p-5">
              <div>
                <h2 className="font-bold">Financial Research Assistant</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Ask questions about finance and investment.
                </p>
              </div>
              <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs text-yellow-400">
                Demo mode
              </span>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className={`h-9 w-9 shrink-0 rounded-xl p-2 ${
                    message.role === "user"
                      ? "bg-purple-500/15 text-purple-400"
                      : "bg-cyan-500/15 text-cyan-400"
                  }`}>
                    {message.role === "user" ? (
                      <User size={20} />
                    ) : (
                      <Bot size={20} />
                    )}
                  </div>
                  <div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-purple-500/15 text-slate-100"
                      : "bg-[#07111f] text-slate-300"
                  }`}>
                    {message.content}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-800 p-5">
              <p className="mb-3 text-xs text-slate-500">Suggested questions</p>
              <div className="mb-4 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-xl border border-slate-700 px-3 py-2 text-left text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex gap-3"
              >
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask a financial question..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#07111f] px-4 py-3 text-sm outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  disabled={!question.trim()}
                  className="rounded-xl bg-cyan-500 px-5 text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={19} />
                </button>
              </form>
              <p className="mt-3 text-center text-xs text-slate-500">
                Demo interface only. AI responses are not connected yet.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
