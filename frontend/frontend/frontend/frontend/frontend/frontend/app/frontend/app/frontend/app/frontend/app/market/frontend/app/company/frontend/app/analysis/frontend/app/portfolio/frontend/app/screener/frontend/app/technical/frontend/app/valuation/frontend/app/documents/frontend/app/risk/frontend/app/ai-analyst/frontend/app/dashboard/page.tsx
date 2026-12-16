
import Link from "next/link";
import {
  LayoutDashboard,
  Activity,
  Building2,
  Calculator,
  BriefcaseBusiness,
  Search,
  ChartNoAxesCombined,
  FileText,
  ShieldAlert,
  Bot,
  ArrowUpRight,
  Users,
  LockKeyhole,
} from "lucide-react";

const modules = [
  {
    title: "Market Intelligence",
    description: "Explore PSX stocks and market sectors.",
    href: "/market",
    icon: Activity,
    category: "MARKET",
  },
  {
    title: "Company Intelligence",
    description: "Explore company profiles and business information.",
    href: "/company",
    icon: Building2,
    category: "RESEARCH",
  },
  {
    title: "Financial Analysis",
    description: "Calculate profitability, liquidity and solvency ratios.",
    href: "/analysis",
    icon: Calculator,
    category: "ANALYTICS",
  },
  {
    title: "Portfolio Intelligence",
    description: "Monitor holdings, investment value and returns.",
    href: "/portfolio",
    icon: BriefcaseBusiness,
    category: "PORTFOLIO",
  },
  {
    title: "Stock Screener",
    description: "Filter stocks using financial indicators.",
    href: "/screener",
    icon: Search,
    category: "DISCOVERY",
  },
  {
    title: "Technical Intelligence",
    description: "Explore charts and technical indicators.",
    href: "/technical",
    icon: ChartNoAxesCombined,
    category: "MARKET",
  },
  {
    title: "Valuation Intelligence",
    description: "Estimate fair value using valuation models.",
    href: "/valuation",
    icon: Calculator,
    category: "VALUATION",
  },
  {
    title: "Document Centre",
    description: "Select financial reports for analysis.",
    href: "/documents",
    icon: FileText,
    category: "DOCUMENTS",
  },
  {
    title: "Risk Intelligence",
    description: "Review portfolio exposure and estimated risk.",
    href: "/risk",
    icon: ShieldAlert,
    category: "RISK",
  },
  {
    title: "AI Financial Analyst",
    description: "Financial research assistant interface.",
    href: "/ai-analyst",
    icon: Bot,
    category: "AI",
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#07111f] p-5 text-white md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-cyan-400">
              <LayoutDashboard size={19} />
              <span className="text-xs font-bold tracking-[0.2em]">
                EQUITRA X / WORKSPACE
              </span>
            </div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Investment Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Your central workspace for investment intelligence.
            </p>
          </div>

          <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-xs text-yellow-400">
            Demonstration Environment
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Available Modules", value: "10", note: "Development workspace" },
            { label: "User Type", value: "Multi-User", note: "Individual + Institution" },
            { label: "Market Feed", value: "Pending", note: "Provider integration required" },
            { label: "AI Engine", value: "Pending", note: "API integration required" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-800 bg-[#101e30] p-5"
            >
              <p className="text-sm text-slate-400">{item.label}</p>
              <p className="mt-3 text-2xl font-bold">{item.value}</p>
              <p className="mt-2 text-xs text-slate-500">{item.note}</p>
            </div>
          ))}
        </section>

        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Intelligence Modules</h2>
              <p className="mt-1 text-sm text-slate-400">
                Select a module to open its workspace.
              </p>
            </div>
            <span className="text-sm text-cyan-400">10 Modules</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <Link
                href={module.href}
                key={module.href}
                className="group rounded-2xl border border-slate-800 bg-[#101e30] p-5 transition hover:-translate-y-1 hover:border-cyan-500/60 hover:bg-[#14263b]"
              >
                <div className="flex items-start justify-between">
                  <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
                    <module.icon size={23} />
                  </div>
                  <ArrowUpRight
                    size={19}
                    className="text-slate-500 transition group-hover:text-cyan-400"
                  />
                </div>

                <p className="mt-5 text-[10px] font-bold tracking-widest text-cyan-400">
                  {module.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold">
                  {module.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {module.description}
                </p>
                <p className="mt-5 text-xs font-semibold text-cyan-400">
                  Open Module →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
            <Users className="mb-4 text-cyan-400" size={25} />
            <h2 className="text-lg font-bold">Institutional Workspace</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Designed for investment teams, portfolio managers,
              research analysts and institutional administrators.
            </p>
            <p className="mt-4 text-xs text-yellow-400">
              Team roles and approval workflow: upcoming integration.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
            <LockKeyhole className="mb-4 text-cyan-400" size={25} />
            <h2 className="text-lg font-bold">Security & Access</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Account authentication, password recovery, role-based
              permissions and audit logs are planned for the next phase.
            </p>
            <p className="mt-4 text-xs text-yellow-400">
              Secure authentication: not connected yet.
            </p>
          </div>
        </section>

        <footer className="border-t border-slate-800 pt-5 text-xs text-slate-500">
          EQUITRA X · Investment Intelligence Platform · Demo environment.
          Figures and market data are not verified live information.
        </footer>
      </div>
    </main>
  );
}
