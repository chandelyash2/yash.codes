import { SOCIALS } from "@/data/portfolio";
import { ArrowUpRight, Github } from "lucide-react";

export const GitHubStats = () => {
  // Generate a realistic activity grid (52 weeks x 7 days)
  const days = 52 * 7;
  const activityData = Array.from({ length: days }, (_, i) => {
    // Generate pattern with higher intensity on weekdays
    const isWeekend = i % 7 === 0 || i % 7 === 6;
    const rand = Math.random();
    if (isWeekend) {
      return rand > 0.6 ? Math.floor(rand * 4) : 0;
    }
    return rand > 0.25 ? Math.floor(rand * 5) + 1 : 0;
  });

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-emerald-950/60 border-emerald-900/40";
      case 2:
        return "bg-emerald-800/80 border-emerald-700/50";
      case 3:
        return "bg-emerald-600 border-emerald-500";
      case 4:
      case 5:
        return "bg-emerald-400 border-emerald-300";
      default:
        return "bg-slate-900 border-slate-800/60";
    }
  };

  return (
    <section className="bg-[#0B0F17] text-slate-100 border-t border-slate-800/80 py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <div className="rounded-3xl border border-slate-800 bg-[#0E1420]/80 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest font-bold">
                <Github className="h-4 w-4" />
                <span>Open Source & Activity</span>
              </div>
              <h3 className="mt-2 font-heading font-bold text-2xl sm:text-3xl text-slate-100">
                Continuous delivery, daily commits.
              </h3>
            </div>

            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-slate-200 transition-all hover:border-emerald-500 hover:text-emerald-300 w-fit"
            >
              <span>@chandelyash2</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Activity Grid Heatmap */}
          <div className="mt-8 overflow-x-auto pb-4">
            <div className="min-w-[720px]">
              <div className="grid grid-flow-col grid-rows-7 gap-1">
                {activityData.map((val, idx) => (
                  <div
                    key={idx}
                    className={`h-2.5 w-2.5 rounded-[2px] border ${getLevelColor(
                      val
                    )} transition-transform hover:scale-125`}
                    title={`Contributions: ${val}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Summary Metrics Bar */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-slate-800 text-center sm:text-left">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Annual Commits
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-emerald-400">1,840+</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                PRs Merged
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-100">320+</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Code Reviews
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-100">450+</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Primary Language
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-sky-400">TypeScript</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

