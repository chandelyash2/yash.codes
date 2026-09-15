import { SKILL_GROUPS } from "@/data/portfolio";
import { Check, Layers } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export const SkillsMatrix = () => {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", ...SKILL_GROUPS.map((g) => g.title)];

  const displayedGroups =
    activeTab === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === activeTab);

  return (
    <section id="skills" className="bg-[#070A10] text-slate-100 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-28 sm:py-36">
        {/* Section Pill Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400"
        >
          Technical Repertoire
        </motion.p>

        {/* Section Heading */}
        <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-black tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-2xl text-slate-100 leading-tight"
          >
            Engineering depth across the modern stack.
          </motion.h2>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-200 ${activeTab === cat
                    ? "bg-emerald-500 text-emerald-950 font-bold shadow-lg shadow-emerald-500/20"
                    : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedGroups.map((group, groupIdx) => (
              <motion.div
                key={group.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: groupIdx * 0.05 }}
                className="rounded-3xl border border-slate-800 bg-[#0E1420]/70 p-8 shadow-xl backdrop-blur-md flex flex-col justify-between group hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/80">
                    <h3 className="font-heading font-bold text-xl text-slate-100 flex items-center gap-2">
                      <Layers className="h-4 w-4 text-emerald-400" />
                      <span>{group.title}</span>
                    </h3>
                    <span className="font-mono text-xs text-slate-500">
                      {group.skills.length} skills
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 font-mono text-xs text-slate-300 transition-all duration-200 hover:border-emerald-500/40 hover:text-emerald-300 hover:bg-emerald-500/5"
                      >
                        <Check className="h-3 w-3 text-emerald-400/80" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

