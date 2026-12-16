
import Link from "next/link";
import {
  Activity,
  BrainCircuit,
  ChartNoAxesCombined,
  ShieldCheck,
  Building2,
  FileSearch,
  Wallet,
  ArrowUpRight
} from "lucide-react";

const modules = [
  {
    title: "Market Intelligence",
    description: "Monitor PSX market activity, indices and stock movements.",
    icon: Activity
  },
  {
    title: "Fundamental Research",
    description: "Analyze financial statements, ratios and company performance.",
    icon: ChartNoAxesCombined
  },
  {
    title: "AI Financial Analyst",
    description: "Generate research insights grounded in financial information.",
    icon: BrainCircuit
  },
  {
    title: "Portfolio Intelligence",
    description: "Track holdings, returns and investment allocations.",
    icon: Wallet
  },
  {
    title: "Document Intelligence",
    description: "Extract and review information from financial reports.",
    icon: FileSearch
  },
  {
    title: "Institutional Workspace",
    description: "Manage investment teams, permissions and approvals.",
    icon: Building2
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-6 py-5 lg:px-12">
        <Link href="/" className="text-2xl font-black tracking-wider">
          EQUITRA <span className="text-accent">X</span>
        </Link>

        <div className="flex items-center gap-5 text-sm text-slate-300">
          <a href="#platform" className="hidden sm:block hover:text-accent">
            Platform
          </a>
          <a href="#about" className="hidden sm:block hover:text-accent">
            About
          </a>
          <Link
            href="/login"
            className="rounded-lg border border-slate-600 px-4 py-2 hover:border-accent"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-accent px-4 py-2 font-bold text-slate-950"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-12">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs text-accent">
            <Activity size={15} />
            NEXT-GENERATION FINANCIAL INTELLIGENCE
          </div>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Invest with
            <span className="block text-accent">Intelligence.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            One integrated platform for equity research, market intelligence,
            financial analysis and portfolio decision support.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-slate-950 hover:bg-emerald-300"
            >
              Explore Platform <ArrowUpRight size={18} />
            </Link>

            <a
              href="#platform"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold hover:border-accent"
            >
              Discover Features
            </a>
          </div>

          <p className="mt-8 text-xs text-slate-500">
            Built for individual investors and institutional investment teams.
          </p>
        </div>

        <div className="panel relative overflow-hidden p-7 md:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-300">
                INTELLIGENCE TERMINAL
              </span>
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-accent">
                PLATFORM PREVIEW
              </span>
            </div>

            <div className="mt-10">
              <p className="text-sm text-slate-400">Research ecosystem</p>
              <h2 className="mt-2 text-4xl font-bold">One Platform.</h2>
              <h2 className="text-4xl font-bold text-accent">
                Multiple Engines.
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {[
                "Market data intelligence",
                "Fundamental and technical research",
                "AI-assisted financial analysis",
                "Portfolio and risk management"
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-900/60 p-4"
                >
                  <ShieldCheck className="text-accent" size={20} />
                  <span className="text-sm text-slate-300">{item}</span>
                  <span className="ml-auto text-xs text-slate-500">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="mb-10">
          <p className="text-sm font-bold tracking-widest text-accent">
            THE ECOSYSTEM
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            An integrated intelligence platform
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            Specialized analytical engines working together in one financial
            research environment.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <div key={module.title} className="panel p-6 transition hover:border-emerald-400">
                <Icon size={30} className="text-accent" />
                <h3 className="mt-5 text-lg font-bold">{module.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {module.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="about" className="border-t border-slate-800 px-6 py-10 text-center">
        <p className="text-sm text-slate-500">
          EQUITRA X © 2026 · Investment intelligence and decision support.
        </p>
        <p className="mt-2 text-xs text-slate-600">
          Analytical insights are decision support, not guaranteed investment returns.
        </p>
      </section>
    </main>
  );
}
